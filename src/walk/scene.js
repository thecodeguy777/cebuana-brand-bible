// The forest walk scene. Plain three.js, driven by window scroll.
// createWalk(canvas, zones, callbacks) returns { goTo(i), dispose() }.
import * as THREE from 'three'

const L = 32 // length of one zone along the path
const BOARD_GAP = 3.5
const NEAR = 12.5 // boards pop up when Maru is this close

const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1)
  return t * t * (3 - 2 * t)
}
const backOut = (t) => {
  const c1 = 1.70158
  const c3 = c1 + 1
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2)
}

export function createWalk(canvas, ZONES, { onZone, onOpen, onAnchor, scrollStart, tools = [], view = 'side' } = {}) {
  // view: 'side' watches her from beside the path; 'pov' walks the path behind her like an exhibit
  const pov = view === 'pov'
  const POV_LANE = 5 // how far boards stand from the centre of the path in pov
  const POV_BACK = 7.4 // how far behind her the pov camera follows

  // In pov the road winds: one soft bend per zone, alternating left and right. Nothing is re-laid.
  // The whole world is shifted sideways at draw time by bendAt(x) (see bendMaterial below), and the
  // camera follows the same curve. It stays straight up to the end of the first client zone, so the
  // walk-up to the storefront and its aisle are head-on, and straightens again for the last zone.
  const BEND = pov ? 3 : 0 // how far the road swings to each side; 0 makes it straight again
  const BEND_FROM = 2 * L
  const BEND_TO = (ZONES.length - 1) * L
  const BEND_EASE = 8
  const bendAt = (wx) => {
    if (!BEND || wx <= BEND_FROM || wx >= BEND_TO) return 0
    const ease = smooth(BEND_FROM, BEND_FROM + BEND_EASE, wx) * (1 - smooth(BEND_TO - BEND_EASE, BEND_TO, wx))
    return BEND * Math.sin(((wx - BEND_FROM) * Math.PI) / L) * ease
  }
  const bendUniform = { value: new THREE.Vector4(BEND, L, BEND_FROM, BEND_TO) }
  // Adds the same sideways shift to a material's vertex shader. Safe to call on any material, once.
  const bendMaterial = (m) => {
    if (!m || m.userData.bent) return
    m.userData.bent = true
    m.onBeforeCompile = (shader) => {
      shader.uniforms.uBend = bendUniform
      shader.vertexShader = shader.vertexShader
        .replace(
          '#include <common>',
          `#include <common>
uniform vec4 uBend; // swing, zone length, where the bends start, where they end
float bendZ(float wx) {
  float ease = smoothstep(uBend.z, uBend.z + ${BEND_EASE.toFixed(1)}, wx) * (1.0 - smoothstep(uBend.w - ${BEND_EASE.toFixed(1)}, uBend.w, wx));
  return uBend.x * sin((wx - uBend.z) * 3.14159265 / uBend.y) * ease;
}`,
        )
        .replace(
          '#include <project_vertex>',
          `vec4 bentWorld = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
  bentWorld = instanceMatrix * bentWorld;
#endif
bentWorld = modelMatrix * bentWorld;
bentWorld.z += bendZ(bentWorld.x);
vec4 mvPosition = viewMatrix * bentWorld;
gl_Position = projectionMatrix * mvPosition;`,
        )
    }
    m.customProgramCacheKey = () => 'bend'
    m.needsUpdate = true
  }
  // Bends everything currently in the scene. Run again now and then so late additions are caught.
  const bendScene = () => {
    if (!BEND) return
    scene.traverse((o) => {
      if (!o.material) return
      o.frustumCulled = false // culling tests the unbent position, which is wrong once the world is shifted
      if (Array.isArray(o.material)) o.material.forEach(bendMaterial)
      else bendMaterial(o.material)
    })
  }
  // scrollStart: optional function returning how many pixels of scroll come before the walk begins
  const startAt = () => (scrollStart ? scrollStart() : 0)
  const APPROACH = 18 // how far back she starts while the lead-in scroll plays
  const N = ZONES.length
  const TOTAL = N * L
  const pal = ZONES.map((z) => ({
    sky: new THREE.Color(z.sky),
    ground: new THREE.Color(z.ground),
    leaf: new THREE.Color(z.leaf),
    accent: new THREE.Color(z.accent),
  }))
  // world colour at position x, blending only near zone borders
  const palAt = (x, key, out) => {
    const b = x / L - 0.5
    const i = Math.floor(b)
    const w = 3 / L
    const a = pal[clamp(i, 0, N - 1)]
    const c = pal[clamp(i + 1, 0, N - 1)]
    return out.copy(a[key]).lerp(c[key], smooth(0.5 - w, 0.5 + w, b - i))
  }
  let seed = 7
  const rnd = () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  const scene = new THREE.Scene()
  scene.background = pal[0].sky.clone()
  scene.fog = pov ? new THREE.Fog(pal[0].sky.clone(), 12, 62) : new THREE.Fog(pal[0].sky.clone(), 16, 52)
  const camera = new THREE.PerspectiveCamera(pov ? 52 : 38, 1, 0.1, 200)

  const hemi = new THREE.HemisphereLight(0xffffff, 0x8899aa, 1.9)
  const sun = new THREE.DirectionalLight(0xffffff, 2)
  sun.position.set(-6, 12, 8)
  scene.add(hemi, sun)

  const tmp = new THREE.Color()
  const tmp2 = new THREE.Color()
  const white = new THREE.Color('#ffffff')

  // ---- ground and path, coloured per zone through vertex colours ----
  const strip = (width, y, lighten) => {
    const g = new THREE.PlaneGeometry(TOTAL + 100, width, 280, 1)
    g.rotateX(-Math.PI / 2)
    const pos = g.attributes.position
    const col = new Float32Array(pos.count * 3)
    for (let i = 0; i < pos.count; i++) {
      palAt(pos.getX(i) + TOTAL / 2, 'ground', tmp).lerp(white, lighten)
      col[i * 3] = tmp.r
      col[i * 3 + 1] = tmp.g
      col[i * 3 + 2] = tmp.b
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3))
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1 }))
    m.position.set(TOTAL / 2, y, 0)
    scene.add(m)
  }
  strip(120, 0, 0)
  strip(2.8, 0.01, 0.38)

  // ---- forest: instanced trunks, cone trees, blob trees, bushes ----
  const trees = []
  for (let x = -24; x < TOTAL + 24; x += 0.42) {
    trees.push({
      x: x + rnd() * 0.8,
      z: -5.9 - Math.pow(rnd(), 1.4) * 25,
      h: 2.4 + rnd() * 3.4,
      r: 0.9 + rnd() * 0.9,
      cone: rnd() > 0.45,
    })
  }
  const bushes = []
  for (let x = -20; x < TOTAL + 20; x += 2.6) {
    bushes.push({ x: x + rnd() * 2, z: rnd() > 0.3 ? 3.2 + rnd() * 3.2 : -1.9 - rnd() * 0.5, r: 0.3 + rnd() * 0.4 })
  }
  if (pov) {
    // the walker is on the path, so the forest stands on both sides and bushes hug the path edges
    trees.forEach((t, i) => (t.z = (i % 2 ? 1 : -1) * (Math.abs(t.z) + 1.8)))
    bushes.forEach((b, i) => (b.z = (i % 2 ? 1 : -1) * (2 + (Math.abs(b.z) % 1.1))))
  }
  const flat = () => new THREE.MeshStandardMaterial({ roughness: 1, flatShading: true })
  // keep trees out of the spots where zone scenery stands
  const STORE_X = 3.4 // store centre, measured from the start of its zone
  const STORE_Z = -6.2
  ZONES.forEach((zone, zi) => {
    if (zone.scenery !== 'store') return
    if (pov) {
      // in pov the whole zone is the inside of the store, so no forest or bushes stand in it
      const inAisle = (o) => o.x > zi * L - 0.5 && o.x < (zi + 1) * L + 0.5
      for (let i = trees.length - 1; i >= 0; i--) if (inAisle(trees[i])) trees.splice(i, 1)
      for (let i = bushes.length - 1; i >= 0; i--) if (inAisle(bushes[i])) bushes.splice(i, 1)
      return
    }
    const x0 = zi * L + STORE_X - 6.4
    const x1 = zi * L + STORE_X + 3.2
    for (let i = trees.length - 1; i >= 0; i--) {
      const t = trees[i]
      if (t.x > x0 && t.x < x1 && t.z < 0 && t.z > STORE_Z - 5.5) trees.splice(i, 1)
    }
  })
  // bacsilog: the zone's trees become emmental wedges, and a clearing is kept for the giant cup
  const CUP_X = L - 3.8 // cup centre, measured from the start of its zone
  const CUP_Z = -7
  ZONES.forEach((zone, zi) => {
    if (zone.scenery !== 'bacsilog') return
    const x0 = zi * L + 1.5
    const x1 = (zi + 1) * L - 1.5
    const cupX = zi * L + CUP_X
    for (let i = trees.length - 1; i >= 0; i--) {
      const t = trees[i]
      if (t.x < x0 || t.x > x1) continue
      const nearCup = Math.abs(t.x - cupX) < 2.9 && t.z < 0 && t.z > CUP_Z - 4.5
      if (nearCup || rnd() < 0.3) trees.splice(i, 1)
      else t.cheese = true
    }
  })
  // harvest: trees become tall oat stalks, with a clearing for the cereal bowl
  const BOWL_X = 3.3 // bowl centre, measured from the start of its zone
  const BOWL_Z = -6
  // coins: the front rows of trees become stacks of gold coins, with a clearing for the piggy bank
  const PIG_X = L - 3.1
  const PIG_Z = -5.8
  const coinStacks = []
  ZONES.forEach((zone, zi) => {
    if (zone.scenery !== 'harvest' && zone.scenery !== 'coins') return
    const x0 = zi * L + 1.5
    const x1 = (zi + 1) * L - 1.5
    const harvest = zone.scenery === 'harvest'
    const clearX = zi * L + (harvest ? BOWL_X : PIG_X)
    const clearZ = harvest ? BOWL_Z : PIG_Z
    for (let i = trees.length - 1; i >= 0; i--) {
      const t = trees[i]
      if (t.x < x0 || t.x > x1) continue
      if (Math.abs(t.x - clearX) < 3.4 && t.z < 0 && t.z > clearZ - 4.5) {
        trees.splice(i, 1)
      } else if (harvest) {
        if (rnd() < 0.2) trees.splice(i, 1)
        else {
          t.oat = true
          t.cone = false
          t.h = 4.6 + rnd() * 3.2
        }
      } else if (Math.abs(t.z) < (pov ? 15.3 : 13.5)) {
        trees.splice(i, 1)
        if (rnd() < 0.62) coinStacks.push({ x: t.x, z: t.z, n: 3 + Math.floor(rnd() * 7) })
      }
    }
  })
  // skincare, bakery, pasta: the front rows of trees make way for themed props (no trunks)
  const VOLCANO_X = L - 3.15 // volcano cake centre, measured from the start of its zone
  const VOLCANO_Z = -6.4
  // studio: no forest at all in this zone, so the desk and pinboard stand alone on the backdrop
  ZONES.forEach((zone, zi) => {
    if (zone.scenery !== 'studio') return
    const x0 = zi * L - 0.5
    const x1 = (zi + 1) * L + 0.5
    for (let i = trees.length - 1; i >= 0; i--) {
      if (trees[i].x > x0 && trees[i].x < x1) trees.splice(i, 1)
    }
    for (let i = bushes.length - 1; i >= 0; i--) {
      if (bushes[i].x > x0 && bushes[i].x < x1) bushes.splice(i, 1)
    }
  })
  const propSpots = {}
  ZONES.forEach((zone, zi) => {
    if (!['skincare', 'bakery', 'pasta'].includes(zone.scenery)) return
    const x0 = zi * L + 1.5
    const x1 = (zi + 1) * L - 1.5
    const spots = (propSpots[zi] = [])
    for (let i = trees.length - 1; i >= 0; i--) {
      const t = trees[i]
      if (t.x < x0 || t.x > x1 || Math.abs(t.z) > (pov ? 16.3 : 14.5)) continue
      trees.splice(i, 1)
      const cleared = zone.scenery === 'bakery' && Math.abs(t.x - (zi * L + VOLCANO_X)) < 3.3 && t.z < 0 && t.z > VOLCANO_Z - 4
      if (!cleared && rnd() < 0.58) spots.push({ x: t.x, z: t.z, s: t.r })
    }
  })
  const oatTrees = []
  const nOat = trees.filter((t) => t.oat).length
  const cheeseTrees = []
  const nCheese = trees.filter((t) => t.cheese).length
  const nCone = trees.filter((t) => t.cone && !t.cheese).length
  const trunkMesh = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.1, 0.17, 1, 6), flat(), trees.length)
  const coneMesh = new THREE.InstancedMesh(new THREE.ConeGeometry(1, 1, 7), flat(), nCone)
  const blobMesh = new THREE.InstancedMesh(
    new THREE.IcosahedronGeometry(1, 1),
    flat(),
    trees.length - nCone - nCheese - nOat + bushes.length,
  )
  const dummy = new THREE.Object3D()
  const dark = new THREE.Color('#2a2030')
  let ci = 0
  let bi = 0
  trees.forEach((t, i) => {
    const trunkH = t.cone ? t.h * 0.3 : t.h * 0.55
    dummy.position.set(t.x, trunkH / 2, t.z)
    dummy.scale.set(1, trunkH, 1)
    dummy.rotation.set(0, 0, 0)
    dummy.updateMatrix()
    trunkMesh.setMatrixAt(i, dummy.matrix)
    trunkMesh.setColorAt(i, palAt(t.x, 'leaf', tmp).lerp(dark, 0.62))
    palAt(t.x, 'leaf', tmp).offsetHSL(0, 0, (rnd() - 0.5) * 0.14)
    dummy.rotation.y = rnd() * 6
    if (t.oat) {
      oatTrees.push({ x: t.x, z: t.z, h: trunkH })
      return
    }
    if (t.cheese) {
      cheeseTrees.push({ x: t.x, y: trunkH * 0.8, z: t.z, s: t.r * 0.85 })
      return
    }
    if (t.cone) {
      dummy.position.set(t.x, trunkH + t.h * 0.42, t.z)
      dummy.scale.set(t.r, t.h * 0.95, t.r)
      dummy.updateMatrix()
      coneMesh.setMatrixAt(ci, dummy.matrix)
      coneMesh.setColorAt(ci++, tmp)
    } else {
      dummy.position.set(t.x, trunkH + t.r * 0.7, t.z)
      dummy.scale.set(t.r * 1.05, t.r, t.r * 1.05)
      dummy.updateMatrix()
      blobMesh.setMatrixAt(bi, dummy.matrix)
      blobMesh.setColorAt(bi++, tmp)
    }
  })
  bushes.forEach((b) => {
    dummy.position.set(b.x, b.r * 0.55, b.z)
    dummy.scale.set(b.r * 1.3, b.r, b.r * 1.3)
    dummy.rotation.y = rnd() * 6
    dummy.updateMatrix()
    blobMesh.setMatrixAt(bi, dummy.matrix)
    blobMesh.setColorAt(bi++, palAt(b.x, 'accent', tmp).lerp(palAt(b.x, 'leaf', tmp2), 0.5))
  })
  scene.add(trunkMesh, coneMesh, blobMesh)

  // ---- drifting specks ----
  const SPECKS = 480
  const pp = new Float32Array(SPECKS * 3)
  for (let p = 0; p < SPECKS; p++) {
    pp[p * 3] = rnd() * (TOTAL + 30) - 15
    pp[p * 3 + 1] = 0.6 + rnd() * 5
    pp[p * 3 + 2] = -14 + rnd() * 20
  }
  const speckGeo = new THREE.BufferGeometry()
  speckGeo.setAttribute('position', new THREE.BufferAttribute(pp, 3))
  const specks = new THREE.Points(
    speckGeo,
    new THREE.PointsMaterial({ color: 0xffffff, size: 0.09, transparent: true, opacity: 0.75 }),
  )
  scene.add(specks)

  // ---- work boards ----
  const unit = new THREE.PlaneGeometry(1, 1)
  const whiteMat = new THREE.MeshBasicMaterial({ color: 0xffffff })
  const bakeryMat = new THREE.MeshBasicMaterial({ color: 0xfff5dd })
  const shadowGeo = new THREE.CircleGeometry(1, 24)
  const boardShadowMat = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.14, depthWrite: false })
  const loader = new THREE.TextureLoader()
  const maxAniso = renderer.capabilities.getMaxAnisotropy()
  const boards = []
  const clickable = []

  const statTexture = (zone, big, small) => {
    const c = document.createElement('canvas')
    c.width = 384
    c.height = 480
    const g = c.getContext('2d')
    g.fillStyle = '#ffffff'
    g.fillRect(0, 0, 384, 480)
    g.textAlign = 'center'
    g.fillStyle = zone.accent
    g.font = '700 150px Fredoka, system-ui, sans-serif'
    g.fillText(big, 192, 270)
    g.fillStyle = '#22263a'
    g.font = '600 44px Fredoka, system-ui, sans-serif'
    g.fillText(small, 192, 350)
    const t = new THREE.CanvasTexture(c)
    t.colorSpace = THREE.SRGBColorSpace
    return t
  }

  const layout = (b, w, h) => {
    const m = 0.12
    b.frame.scale.set(w + m * 2, h + m * 2, 1)
    b.back.scale.copy(b.frame.scale)
    b.img.scale.set(w, h, 1)
    b.baseY = 0.95 + h / 2 + m
    b.panel.position.y = b.baseY
    b.shadow.scale.set(w * 0.5, 0.26, 1)
  }

  ZONES.forEach((zone, zi) => {
    // the studio pins its stats to a board instead of floating them
    const stats = zone.scenery === 'studio' ? [] : zone.stats || []
    const items = zone.works.length ? zone.works : stats.map((s) => ({ stat: s }))
    const n = items.length
    items.forEach((item, k) => {
      const grp = new THREE.Group()
      const panel = new THREE.Group()
      panel.rotation.x = -0.1
      const back = new THREE.Mesh(unit, new THREE.MeshBasicMaterial({ color: zone.deep || zone.leaf }))
      back.position.set(0.09, -0.08, -0.05)
      const frame = new THREE.Mesh(unit, zone.scenery === 'bakery' ? bakeryMat : whiteMat)
      const img = new THREE.Mesh(unit, new THREE.MeshBasicMaterial({ color: zone.sky }))
      img.position.z = 0.012
      panel.add(back, frame, img)
      const shadow = new THREE.Mesh(shadowGeo, boardShadowMat)
      shadow.rotation.x = -Math.PI / 2
      shadow.position.y = 0.025
      grp.add(panel, shadow)
      // side view: one row behind the path. pov: both sides of the path, angled toward the walker
      const lane = k % 2 ? 1 : -1
      if (pov) grp.position.set(zi * L + 4.5 + (n > 1 ? k / (n - 1) : 0.5) * (L - 9.5), 0, lane * POV_LANE)
      else grp.position.set(zi * L + L / 2 + (k - (n - 1) / 2) * BOARD_GAP, 0, -2.9 - (k % 2) * 0.7)
      const aisle = pov && zone.scenery === 'store' // work hangs on the shelves, so it sits flatter and swings less
      const tilt = aisle ? 0.55 : 0.95
      const base = pov ? (lane < 0 ? -tilt : -Math.PI + tilt) : 0
      grp.scale.setScalar(0.001)
      scene.add(grp)
      const b = { g: grp, panel, back, frame, img, shadow, a: 0, delay: (k % 3) * 0.1, item, zone: zi, index: k, loaded: false, baseY: 0, phase: rnd() * 6.28, turn: base, base, size: pov ? 1.25 : 1, swing: aisle ? 0.28 : 0.55 }
      layout(b, 2.3, 2.75)
      if (item.stat) {
        img.material = new THREE.MeshBasicMaterial({ map: statTexture(zone, item.stat[0], item.stat[1]) })
        b.loaded = true
      } else {
        img.userData.board = b
        clickable.push(img)
      }
      boards.push(b)
    })
  })

  // stat boards are drawn before the web font is ready, so redraw them once it is
  if (document.fonts && document.fonts.load) {
    document.fonts.load('700 150px Fredoka').then(() => {
      boards.forEach((b) => {
        if (!b.item.stat) return
        b.img.material.map.dispose()
        b.img.material.map = statTexture(ZONES[b.zone], b.item.stat[0], b.item.stat[1])
      })
    })
  }

  // Boards show a small thumbnail (public/projects/thumbs). If one is missing, the full image is used.
  const loadBoard = (b) => {
    b.loaded = true
    const apply = (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace
      tex.anisotropy = Math.min(8, maxAniso)
      const aspect = tex.image.width / tex.image.height
      const h = Math.min(2.9, 2.9 / aspect)
      layout(b, h * aspect, h)
      b.img.material.color.set(0xffffff)
      b.img.material.map = tex
      b.img.material.needsUpdate = true
    }
    if (b.item.thumb) loader.load(b.item.thumb, apply, undefined, () => loader.load(b.item.src, apply))
    else loader.load(b.item.src, apply)
  }

  // ---- zone scenery: themed props switched on by `scenery` in zones.js ----
  const sceneryTick = [] // each entry is (dt, maruX, now) => void
  const box = (w, h, d, color, basic) =>
    new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      basic ? new THREE.MeshBasicMaterial({ color }) : new THREE.MeshStandardMaterial({ color, roughness: 0.9 }),
    )
  const flatPanel = (w, h, color) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color }))

  const signTexture = (zone) => {
    const c = document.createElement('canvas')
    c.width = 640
    c.height = 448
    const g = c.getContext('2d')
    g.fillStyle = zone.leaf
    g.fillRect(0, 0, 640, 448)
    g.fillStyle = '#ffffff'
    g.beginPath()
    g.roundRect(36, 36, 568, 376, 44)
    g.fill()
    g.fillStyle = zone.leaf
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    const words = (zone.signText || zone.name).split(' ')
    const big = words[0]
    const rest = words.slice(1).join(' ')
    let size = 150
    g.font = `700 ${size}px Fredoka, system-ui, sans-serif`
    while (g.measureText(big).width > 500 && size > 40) {
      size -= 6
      g.font = `700 ${size}px Fredoka, system-ui, sans-serif`
    }
    g.fillText(big, 320, rest ? 190 : 224)
    if (rest) {
      g.font = '600 76px Fredoka, system-ui, sans-serif'
      g.fillText(rest, 320, 318)
    }
    const t = new THREE.CanvasTexture(c)
    t.colorSpace = THREE.SRGBColorSpace
    return t
  }

  // pov only: the Lawson zone becomes a convenience store aisle. You walk down the middle
  // between two giant shelving units, and her work hangs in front of the shelves.
  const buildAisle = (zone, zi) => {
    const z0 = zi * L
    const blue = zone.leaf
    const group = new THREE.Group()
    const X0 = z0 + 2.2 // where the shelving starts and ends
    const X1 = z0 + L - 1.6
    const LEN = X1 - X0
    const MID = (X0 + X1) / 2
    const FRONT = 6.3 // distance from the path to the front edge of the shelves
    const DEPTH = 1.15
    const TOP = 6.4
    const LEVELS = [0.35, 1.5, 2.65, 3.8, 4.95]

    // tiled floor
    const tiles = document.createElement('canvas')
    tiles.width = tiles.height = 256
    const tg = tiles.getContext('2d')
    tg.fillStyle = '#eef3f8'
    tg.fillRect(0, 0, 256, 256)
    tg.fillStyle = '#dfe8f1'
    tg.fillRect(0, 0, 128, 128)
    tg.fillRect(128, 128, 128, 128)
    tg.strokeStyle = '#cfd9e4'
    tg.lineWidth = 3
    tg.strokeRect(0, 0, 128, 128)
    tg.strokeRect(128, 128, 128, 128)
    tg.strokeRect(128, 0, 128, 128)
    tg.strokeRect(0, 128, 128, 128)
    const tileTex = new THREE.CanvasTexture(tiles)
    tileTex.colorSpace = THREE.SRGBColorSpace
    tileTex.wrapS = tileTex.wrapT = THREE.RepeatWrapping
    tileTex.repeat.set((L - 1) / 2.4, (FRONT + DEPTH) / 1.2)
    tileTex.anisotropy = Math.min(8, maxAniso)
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(L - 1, (FRONT + DEPTH) * 2),
      new THREE.MeshStandardMaterial({ map: tileTex, roughness: 0.35 }),
    )
    floor.rotation.x = -Math.PI / 2
    floor.position.set(z0 + L / 2, 0.015, 0)
    group.add(floor)
    // a blue guide stripe along each side of the aisle floor
    ;[-1, 1].forEach((side) => {
      const stripe = new THREE.Mesh(new THREE.PlaneGeometry(LEN, 0.22), new THREE.MeshBasicMaterial({ color: blue }))
      stripe.rotation.x = -Math.PI / 2
      stripe.position.set(MID, 0.02, side * (FRONT - 0.5))
      group.add(stripe)
    })

    // the two shelving units
    const white = stdMat('#f4f7fb', 0.6)
    const steel = stdMat('#d5dde7', 0.4)
    const blueMat = stdMat(blue, 0.5)
    ;[-1, 1].forEach((side) => {
      const zMid = side * (FRONT + DEPTH / 2)
      const backPanel = new THREE.Mesh(new THREE.BoxGeometry(LEN, TOP, 0.16), white)
      backPanel.position.set(MID, TOP / 2, side * (FRONT + DEPTH))
      group.add(backPanel)
      LEVELS.forEach((y) => {
        const board = new THREE.Mesh(new THREE.BoxGeometry(LEN, 0.09, DEPTH), white)
        board.position.set(MID, y, zMid)
        const rail = new THREE.Mesh(new THREE.BoxGeometry(LEN, 0.13, 0.04), y === LEVELS[0] ? blueMat : steel)
        rail.position.set(MID, y + 0.02, side * (FRONT - 0.01))
        group.add(board, rail)
      })
      for (let ux = X0; ux <= X1 + 0.01; ux += LEN / 6) {
        const upright = new THREE.Mesh(new THREE.BoxGeometry(0.14, TOP, DEPTH), steel)
        upright.position.set(ux, TOP / 2, zMid)
        group.add(upright)
      }
      // blue header along the top with a white stripe, like the store fascia
      const header = new THREE.Mesh(new THREE.BoxGeometry(LEN + 0.3, 0.8, DEPTH + 0.2), blueMat)
      header.position.set(MID, TOP + 0.4, zMid)
      const band = new THREE.Mesh(new THREE.PlaneGeometry(LEN + 0.3, 0.14), new THREE.MeshBasicMaterial({ color: '#ffffff', side: THREE.DoubleSide }))
      band.position.set(MID, TOP + 0.22, side * (FRONT - 0.11))
      group.add(header, band)
    })

    // products: rows of little boxes on every shelf
    const packs = ['#ff8a2a', '#9bcf4a', '#ffd84a', '#e2473b', '#4cb7e8', '#ffffff', '#f6a8c0', '#7c5cd6', '#2f9e77', '#f4f1e8']
    const perRow = Math.floor(LEN / 0.56)
    const products = instanced(new THREE.BoxGeometry(1, 1, 1), stdMat('#ffffff', 0.7), perRow * LEVELS.length * 2, group)
    let pi = 0
    ;[-1, 1].forEach((side) => {
      LEVELS.forEach((y) => {
        let run = oneOf(packs) // products come in runs of the same item, like a real shelf
        let left = 0
        for (let k = 0; k < perRow; k++) {
          if (left-- <= 0) {
            run = oneOf(packs)
            left = 2 + Math.floor(rnd() * 5)
          }
          const w = 0.4 + rnd() * 0.08
          const h = 0.55 + ((k * 7 + Math.round(y * 10)) % 5) * 0.07
          put(products, pi++, X0 + 0.35 + k * 0.56, y + 0.045 + h / 2, side * (FRONT + 0.38), w, h, 0.5, run)
        }
      })
    })

    // ceiling light panels down the middle of the aisle
    const glow = new THREE.MeshBasicMaterial({ color: '#ffffff', fog: false })
    for (let lx = X0 + 2; lx < X1; lx += 4.6) {
      const panel = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.12, 0.9), glow)
      panel.position.set(lx, TOP + 2.3, 0)
      const rod = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.05, 0.05), steel)
      rod.position.set(lx, TOP + 2.42, 0)
      group.add(panel, rod)
    }

    // the entrance: a storefront facade with the sign over the doorway and glass doors that slide open.
    // It is only a wall, tall and wide enough to hide the aisle and its ceiling lights from outside.
    const DOOR_X = z0 + 1.1
    const GAP = 3.1 // half the width of the doorway
    const WALL_H = TOP + 3.9
    const HALF_W = FRONT + DEPTH + 3.4 // half the width of the whole facade
    const doorH = TOP - 1.5
    const BAND_H = 2.3 // the blue fascia band that carries the sign
    const bandY = doorH + BAND_H / 2
    const wallMat = stdMat('#f3f6fa', 0.7)
    const trim = stdMat('#d9e1ea', 0.6)
    const facade = new THREE.Group()
    facade.position.x = DOOR_X
    const slab = (h, w, y, z, mat, thick = 0.36) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(thick, h, w), mat)
      m.position.set(0, y, z)
      facade.add(m)
      return m
    }
    const sideW = HALF_W - GAP
    ;[-1, 1].forEach((side) => {
      const zc = side * (GAP + sideW / 2)
      slab(WALL_H, sideW, WALL_H / 2, zc, wallMat) // wall beside the door
      slab(0.7, sideW + 0.1, 0.35, zc, trim, 0.5) // plinth along the ground
      slab(doorH, 0.5, doorH / 2, side * (GAP + 0.25), blueMat, 0.5) // door frame
      // shop window: glass, mullions, and a few posters in her Lawson colours
      const winW = sideW - 2.4
      const winZ = side * (GAP + 0.9 + winW / 2)
      const pane = new THREE.Mesh(new THREE.PlaneGeometry(winW, 3.1), new THREE.MeshBasicMaterial({ color: '#c6e6fb' }))
      pane.rotation.y = -Math.PI / 2
      pane.position.set(-0.19, 2.45, winZ)
      facade.add(pane)
      slab(3.3, 0.12, 2.45, winZ - winW / 2, trim, 0.44)
      slab(3.3, 0.12, 2.45, winZ + winW / 2, trim, 0.44)
      slab(3.3, 0.1, 2.45, winZ, trim, 0.44)
      slab(0.12, winW + 0.12, 0.84, winZ, trim, 0.44)
      slab(0.12, winW + 0.12, 4.06, winZ, trim, 0.44)
      ;[['#ff8a2a', -0.62], ['#9bcf4a', -0.22], ['#ffd84a', 0.22], ['#e2473b', 0.62]].forEach(([col, at]) => {
        const poster = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.9), new THREE.MeshBasicMaterial({ color: col }))
        poster.rotation.y = -Math.PI / 2
        poster.position.set(-0.2, 2.7, winZ + at * (winW / 2 - 0.3))
        facade.add(poster)
      })
      // wall lamp
      const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.34, 0.5), new THREE.MeshBasicMaterial({ color: '#fff6d8', fog: false }))
      lamp.position.set(-0.3, WALL_H - 1.5, side * (HALF_W - 1.3))
      facade.add(lamp)
    })
    slab(WALL_H - doorH, GAP * 2, doorH + (WALL_H - doorH) / 2, 0, wallMat) // wall over the door
    slab(BAND_H, HALF_W * 2 + 0.2, bandY, 0, blueMat, 0.52) // fascia band across the whole front
    ;[bandY - BAND_H / 2 + 0.24, bandY + BAND_H / 2 - 0.24].forEach((sy) => {
      const stripe = new THREE.Mesh(new THREE.PlaneGeometry(HALF_W * 2 + 0.2, 0.12), new THREE.MeshBasicMaterial({ color: '#ffffff' }))
      stripe.rotation.y = -Math.PI / 2
      stripe.position.set(-0.27, sy, 0)
      facade.add(stripe)
    })
    slab(0.3, HALF_W * 2 + 0.5, WALL_H + 0.15, 0, blueMat, 0.6) // cap along the roofline
    const signMat = new THREE.MeshBasicMaterial({ map: signTexture(zone) })
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.74, 1.92), signMat)
    sign.position.set(-0.28, bandY, 0)
    sign.rotation.y = -Math.PI / 2 // faces the visitor walking up to the door
    facade.add(sign)
    group.add(facade)

    // the pylon out front: a tall pole with the store sign, turned toward the path
    const pylon = new THREE.Group()
    const pole = new THREE.Mesh(new THREE.BoxGeometry(0.4, 6, 0.4), stdMat('#eef3f9', 0.5))
    pole.position.y = 3
    const foot = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.35, 1.1), trim)
    foot.position.y = 0.175
    const head = new THREE.Mesh(new THREE.BoxGeometry(3.5, 2.5, 0.55), blueMat)
    head.position.y = 6.9
    const pylonFace = new THREE.Mesh(new THREE.PlaneGeometry(3.26, 2.28), signMat)
    pylonFace.position.set(0, 6.9, 0.281)
    pylon.add(pole, foot, head, pylonFace)
    pylon.position.set(DOOR_X - 6.5, 0, -7.6)
    pylon.rotation.y = -Math.PI / 2 + 0.5
    group.add(pylon)

    if (zone.signImage) {
      loader.load(zone.signImage, (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace
        signMat.map = tex
        signMat.needsUpdate = true
      })
    } else if (document.fonts && document.fonts.load) {
      document.fonts.load('700 150px Fredoka').then(() => {
        signMat.map.dispose()
        signMat.map = signTexture(zone)
      })
    }
    const glass = new THREE.MeshBasicMaterial({ color: '#cfeaff', transparent: true, opacity: 0.45, side: THREE.DoubleSide, depthWrite: false })
    const doors = [-1, 1].map((side) => {
      const d = new THREE.Group()
      const pane = new THREE.Mesh(new THREE.PlaneGeometry(GAP, doorH), glass)
      const edge = new THREE.Mesh(new THREE.BoxGeometry(0.08, doorH, 0.1), blueMat)
      edge.position.x = -GAP / 2 + 0.04
      d.add(pane, edge)
      d.rotation.y = side < 0 ? -Math.PI / 2 : Math.PI / 2 // panes span the doorway; the blue edge meets in the middle
      d.position.set(DOOR_X, doorH / 2, side * (GAP / 2))
      group.add(d)
      return { d, side }
    })

    scene.add(group)
    let open = 0
    sceneryTick.push((dt, mx) => {
      group.visible = Math.abs(mx - (z0 + L / 2)) < L * 1.7
      if (!group.visible) return
      // open as she walks up, and stay open until the camera behind her is through
      const want = mx > DOOR_X - 7 && mx < DOOR_X + POV_BACK + 6 ? 1 : 0
      open += (want - open) * (1 - Math.exp(-dt * (still ? 60 : 4)))
      doors.forEach(({ d, side }) => (d.position.z = side * (GAP / 2 + open * (GAP - 0.1))))
    })
  }

  const buildStore = (zone, zi) => {
    if (pov) return buildAisle(zone, zi)
    const blue = zone.leaf
    const store = new THREE.Group()
    const wall = box(4.4, 2.4, 3, '#f5f8fc')
    wall.position.y = 1.2
    const roof = box(4.75, 0.2, 3.35, '#dde7f2')
    roof.position.y = 2.5
    const fascia = box(4.56, 0.62, 0.16, blue)
    fascia.position.set(0, 2.03, 1.53)
    const stripe = flatPanel(4.56, 0.09, '#ffffff')
    stripe.position.set(0, 1.86, 1.615)
    const glass = flatPanel(3.7, 1.42, '#c9e8ff')
    glass.position.set(0, 0.86, 1.505)
    const doorway = flatPanel(1.36, 1.42, '#1f4266')
    doorway.position.set(0, 0.86, 1.51)
    const step = box(4.7, 0.12, 0.7, '#dde7f2')
    step.position.set(0, 0.06, 1.8)
    store.add(wall, roof, fascia, stripe, glass, doorway, step)
    // little posters in the window, in the colours of her Lawson work
    ;[['#ff8a2a', -1.45], ['#9bcf4a', -1.0], ['#ffd84a', 1.0], ['#e2473b', 1.45]].forEach(([col, px]) => {
      const poster = flatPanel(0.34, 0.5, col)
      poster.position.set(px, 1.0, 1.512)
      store.add(poster)
    })
    const doors = [-1, 1].map((dir) => {
      const d = new THREE.Group()
      const pane = flatPanel(0.66, 1.38, '#e9f6ff')
      const bar = flatPanel(0.05, 0.5, blue)
      bar.position.set(-dir * 0.22, 0, 0.002)
      d.add(pane, bar)
      d.position.set(dir * 0.34, 0.86, 1.52)
      store.add(d)
      return { d, dir }
    })
    store.position.set(zi * L + STORE_X, 0, STORE_Z)
    store.rotation.y = pov ? -0.45 : 0.16

    // the pylon: a tall pole with a big two-sided sign box on top
    const pylon = new THREE.Group()
    const pole = box(0.34, 4.6, 0.34, '#eef3f9')
    pole.position.y = 2.3
    const foot = box(0.9, 0.3, 0.9, '#dde7f2')
    foot.position.y = 0.15
    const head = box(3.1, 2.2, 0.5, blue)
    head.position.y = 5.5
    const faceMat = new THREE.MeshBasicMaterial({ map: signTexture(zone) })
    const face = new THREE.Mesh(new THREE.PlaneGeometry(2.9, 2.03), faceMat)
    face.position.set(0, 5.5, 0.256)
    pylon.add(pole, foot, head, face)
    pylon.position.set(zi * L + STORE_X - 4.5, 0, STORE_Z + 0.6)
    pylon.rotation.y = pov ? -1.05 : 0.16 // in pov the sign faces whoever is walking up the path
    scene.add(store, pylon)

    if (zone.signImage) {
      loader.load(zone.signImage, (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace
        faceMat.map = tex
        faceMat.needsUpdate = true
      })
    } else if (document.fonts && document.fonts.load) {
      document.fonts.load('700 150px Fredoka').then(() => {
        faceMat.map.dispose()
        faceMat.map = signTexture(zone)
      })
    }

    // sliding doors open when she walks by
    let open = 0
    sceneryTick.push((dt, mx) => {
      const want = Math.abs(mx - store.position.x) < 5 ? 1 : 0
      open += (want - open) * (1 - Math.exp(-dt * 5))
      doors.forEach(({ d, dir }) => (d.position.x = dir * (0.34 + open * 0.62)))
    })
  }

  const buildMatrix = (zone, zi) => {
    const GLYPHS = 'アイウエオカキクケコサシスセソタチツテトナニヌネノ0123456789<>/{}[]=+*#$'
    const rainTexture = () => {
      const c = document.createElement('canvas')
      c.width = 256
      c.height = 1024
      const g = c.getContext('2d')
      g.fillStyle = '#000000'
      g.fillRect(0, 0, 256, 1024)
      g.font = '26px ui-monospace, Menlo, Consolas, monospace'
      g.textAlign = 'center'
      g.textBaseline = 'middle'
      const ROWS = 32
      for (let col = 0; col < 8; col++) {
        for (let drop = 0; drop < 2; drop++) {
          const head = Math.floor(rnd() * ROWS)
          const len = 7 + Math.floor(rnd() * 9)
          for (let k = 0; k < len; k++) {
            const row = (head - k + ROWS) % ROWS
            const fade = 1 - k / len
            g.fillStyle = k === 0 ? '#d8ffe6' : `rgba(57, 255, 136, ${0.15 + fade * 0.75})`
            g.fillText(GLYPHS[Math.floor(rnd() * GLYPHS.length)], col * 32 + 16, row * 32 + 16)
          }
        }
      }
      const t = new THREE.CanvasTexture(c)
      t.colorSpace = THREE.SRGBColorSpace
      t.wrapS = t.wrapT = THREE.RepeatWrapping
      return t
    }
    const group = new THREE.Group()
    const speeds = [0.1, 0.16, 0.24]
    const mats = speeds.map(
      () =>
        new THREE.MeshBasicMaterial({
          map: rainTexture(),
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          side: THREE.DoubleSide,
        }),
    )
    const stripGeo = new THREE.PlaneGeometry(2.4, 13)
    const uv = stripGeo.attributes.uv
    for (let i = 0; i < uv.count; i++) uv.setY(i, uv.getY(i) * (13 / 9.6))
    for (let i = 0; i < 54; i++) {
      const strip = new THREE.Mesh(stripGeo, mats[i % 3])
      strip.position.set(zi * L + 1.5 + rnd() * (L - 3), 6.2 + rnd() * 1.5, -4.9 - Math.pow(rnd(), 1.3) * 26)
      strip.rotation.y = pov ? rnd() * Math.PI : (rnd() - 0.5) * 0.5
      if (pov) strip.position.z = (i % 2 ? 1 : -1) * (Math.abs(strip.position.z) + 3)
      group.add(strip)
    }
    // glowing floor grid
    const grid = new THREE.GridHelper(L, 32, 0x39ff88, 0x1c9c56)
    grid.material.transparent = true
    grid.material.opacity = 0.45
    grid.position.set(zi * L + L / 2, 0.03, -L / 2 + 6.5)
    group.add(grid)
    scene.add(group)

    const centre = zi * L + L / 2
    sceneryTick.push((dt, mx) => {
      group.visible = Math.abs(mx - centre) < L * 1.6
      if (!group.visible || still) return
      mats.forEach((m, i) => (m.map.offset.y += dt * speeds[i]))
    })
  }

  // Surfaces Maru can walk over. Each entry returns a height for her x; the tallest wins.
  const surfaces = []

  const buildBacsilog = (zone, zi) => {
    const z0 = zi * L
    const group = new THREE.Group()

    // emmental wedge trees: a holey triangle on every trunk in the zone
    const tri = new THREE.Shape()
    tri.moveTo(-1, 0)
    tri.lineTo(1, 0)
    tri.lineTo(0.12, 2.3)
    tri.closePath()
    ;[[-0.4, 0.42, 0.21], [0.33, 0.4, 0.16], [0.02, 1.02, 0.2], [0.42, 0.95, 0.09], [0.06, 1.62, 0.11], [-0.2, 0.78, 0.07]].forEach(
      ([hx, hy, hr]) => {
        const hole = new THREE.Path()
        hole.absarc(hx, hy, hr, 0, Math.PI * 2, true)
        tri.holes.push(hole)
      },
    )
    const wedgeGeo = new THREE.ExtrudeGeometry(tri, { depth: 0.8, bevelEnabled: false, curveSegments: 10 })
    wedgeGeo.translate(0, 0, -0.4)
    const wedges = new THREE.InstancedMesh(
      wedgeGeo,
      new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.85, flatShading: true }),
      cheeseTrees.length,
    )
    const cheese = new THREE.Color('#f7c644')
    cheeseTrees.forEach((t, i) => {
      dummy.position.set(t.x, t.y, t.z)
      dummy.rotation.set(0, (pov ? -1.05 : 0) + (rnd() - 0.5) * 1.1, (rnd() - 0.5) * 0.12)
      dummy.scale.set(t.s * 1.15, t.s * (1 + rnd() * 0.5), t.s * 1.15)
      dummy.updateMatrix()
      wedges.setMatrixAt(i, dummy.matrix)
      wedges.setColorAt(i, tmp.copy(cheese).offsetHSL(0, 0, (rnd() - 0.5) * 0.08))
    })
    dummy.rotation.set(0, 0, 0)
    group.add(wedges)

    // bacon road: a wavy strip with fat stripes laid over the path
    const baconTexture = () => {
      const c = document.createElement('canvas')
      c.width = 512
      c.height = 160
      const g = c.getContext('2d')
      g.fillStyle = '#b63a2d'
      g.fillRect(0, 0, 512, 160)
      const band = (y0, amp, waves, width, color) => {
        g.strokeStyle = color
        g.lineWidth = width
        g.lineCap = 'round'
        g.beginPath()
        for (let px = -8; px <= 520; px += 8) {
          const py = y0 + Math.sin((px / 512) * Math.PI * 2 * waves) * amp
          if (px === -8) g.moveTo(px, py)
          else g.lineTo(px, py)
        }
        g.stroke()
      }
      band(20, 5, 2, 30, '#8f2a23')
      band(142, 5, 3, 28, '#8f2a23')
      band(82, 6, 2, 16, '#962d25')
      band(52, 7, 3, 20, '#f4dcc2')
      band(112, 6, 2, 17, '#f4dcc2')
      band(134, 4, 3, 5, '#f8e8d6')
      // crisp ripples across the strip
      for (let px = 0; px < 512; px += 64) {
        const grad = g.createLinearGradient(px, 0, px + 64, 0)
        grad.addColorStop(0, 'rgba(60, 10, 8, 0.2)')
        grad.addColorStop(0.5, 'rgba(255, 220, 190, 0.1)')
        grad.addColorStop(1, 'rgba(60, 10, 8, 0.2)')
        g.fillStyle = grad
        g.fillRect(px, 0, 64, 160)
      }
      const t = new THREE.CanvasTexture(c)
      t.colorSpace = THREE.SRGBColorSpace
      t.wrapS = THREE.RepeatWrapping
      t.anisotropy = Math.min(8, maxAniso)
      return t
    }
    const baconLen = L - 2.4
    const baconGeo = new THREE.PlaneGeometry(baconLen, 3.1, 180, 4)
    baconGeo.rotateX(-Math.PI / 2)
    const bp = baconGeo.attributes.position
    for (let i = 0; i < bp.count; i++) {
      const bx = bp.getX(i)
      const u = bx / baconLen + 0.5
      const taper = smooth(0, 0.035, u) * smooth(1, 0.965, u)
      bp.setZ(i, bp.getZ(i) * (0.35 + 0.65 * taper) * (1 + 0.07 * Math.sin(bx * 1.9)) + Math.sin(bx * 1.25) * 0.12)
    }
    const baconTex = baconTexture()
    baconTex.repeat.set(baconLen / 7, 1)
    const bacon = new THREE.Mesh(baconGeo, new THREE.MeshStandardMaterial({ map: baconTex, roughness: 0.75 }))
    bacon.position.set(z0 + L / 2, 0.02, 0)
    group.add(bacon)

    // rice grains scattered beside the road
    const GRAINS = 220
    const rice = new THREE.InstancedMesh(
      new THREE.SphereGeometry(1, 6, 5),
      new THREE.MeshStandardMaterial({ color: '#fffaf0', roughness: 0.6 }),
      GRAINS,
    )
    for (let i = 0; i < GRAINS; i++) {
      const front = rnd() > 0.35
      dummy.position.set(z0 + 2 + rnd() * (L - 4), 0.04, front ? 1.9 + Math.pow(rnd(), 1.6) * 3.4 : -1.85 - rnd() * 0.7)
      dummy.rotation.set(0, rnd() * 6.28, 0)
      dummy.scale.set(0.1, 0.035, 0.042)
      dummy.updateMatrix()
      rice.setMatrixAt(i, dummy.matrix)
    }
    dummy.rotation.set(0, 0, 0)
    group.add(rice)

    // sunny side up at the zone entrance: the white lies across the road, the yolk is a squishy hill
    const EGG_X = z0 + 4.3
    const R = 2.35
    const YOLK_R = 0.95
    const eggR = (a) => R * (1 + 0.12 * Math.sin(3 * a + 1) + 0.08 * Math.sin(5 * a))
    const whiteShape = new THREE.Shape()
    for (let k = 0; k <= 64; k++) {
      const a = (k / 64) * Math.PI * 2
      const px = Math.cos(a) * eggR(a)
      const py = Math.sin(a) * eggR(a) * 0.82
      if (k === 0) whiteShape.moveTo(px, py)
      else whiteShape.lineTo(px, py)
    }
    const whiteGeo = new THREE.ExtrudeGeometry(whiteShape, {
      depth: 0.04,
      bevelEnabled: true,
      bevelSize: 0.07,
      bevelThickness: 0.035,
      bevelSegments: 3,
    })
    whiteGeo.rotateX(-Math.PI / 2)
    const eggWhite = new THREE.Mesh(whiteGeo, new THREE.MeshStandardMaterial({ color: '#fffdf7', roughness: 0.45 }))
    eggWhite.position.set(EGG_X, 0.06, 0)
    const WHITE_TOP = 0.06 + 0.075
    const yolk = new THREE.Mesh(
      new THREE.SphereGeometry(YOLK_R, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2),
      new THREE.MeshStandardMaterial({ color: '#ffb31a', roughness: 0.28, emissive: '#ff9d00', emissiveIntensity: 0.18 }),
    )
    yolk.position.set(EGG_X, WHITE_TOP - 0.01, 0)
    group.add(eggWhite, yolk)

    const YOLK_H = 0.5
    let squish = 1
    let squishV = 0
    surfaces.push((mx) => {
      const d = Math.abs(mx - EGG_X)
      const onWhite = WHITE_TOP * smooth(R * 0.9, R * 0.9 - 0.35, d)
      if (d >= YOLK_R) return onWhite
      return onWhite + YOLK_R * YOLK_H * squish * Math.sqrt(1 - (d / YOLK_R) ** 2)
    })
    sceneryTick.push((dt, mx) => {
      group.visible = Math.abs(mx - (z0 + L / 2)) < L * 1.6
      if (!group.visible) return
      // a damped spring: the yolk squashes under her and wobbles back when she steps off
      const target = !still && Math.abs(mx - EGG_X) < YOLK_R ? 0.6 : 1
      squishV += ((target - squish) * 140 - squishV * 9) * dt
      squish = clamp(squish + squishV * dt, 0.4, 1.3)
      const bulge = 1 + (1 - squish) * 0.3
      yolk.scale.set(bulge, YOLK_H * squish, bulge)
    })

    // The short red takeaway bowl keeps the rice and toppings visible above its rim.
    const cup = new THREE.Group()
    const std = (color, roughness = 0.8) => new THREE.MeshStandardMaterial({ color, roughness })
    const bowlHeight = 1.72
    const bowlTop = 1.36
    const bowlBase = 1.05
    const cupBody = new THREE.Mesh(new THREE.CylinderGeometry(bowlTop, bowlBase, bowlHeight, 48), std(zone.leaf, 0.6))
    cupBody.position.y = bowlHeight / 2

    const logoHeight = 1.06
    const logoY = 0.83
    const wallRadius = (y) => bowlBase + (bowlTop - bowlBase) * y / bowlHeight + 0.012
    const logoArc = logoHeight / wallRadius(logoY)
    const cupLogo = new THREE.Mesh(
      new THREE.CylinderGeometry(
        wallRadius(logoY + logoHeight / 2), wallRadius(logoY - logoHeight / 2),
        logoHeight, 32, 1, true, -logoArc / 2, logoArc,
      ),
      new THREE.MeshBasicMaterial({ transparent: true, alphaTest: 0.5, visible: false }),
    )
    cupLogo.position.y = logoY
    if (zone.cupLogo) {
      loader.load(zone.cupLogo, (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace
        tex.anisotropy = Math.min(8, maxAniso)
        cupLogo.material.map = tex
        cupLogo.material.visible = true
        cupLogo.material.needsUpdate = true
      })
    }
    const rim = new THREE.Mesh(new THREE.TorusGeometry(bowlTop, 0.045, 8, 48), std('#f5dfbf'))
    rim.rotation.x = Math.PI / 2
    rim.position.y = bowlHeight

    const riceRadius = bowlTop - 0.07
    const riceHeight = 0.24
    const bowlRice = new THREE.Mesh(
      new THREE.SphereGeometry(1, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2),
      std('#f3e3c8'),
    )
    bowlRice.scale.set(riceRadius, riceHeight, riceRadius)
    bowlRice.position.y = bowlHeight
    const grainCount = 250
    const grains = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 7, 5), std('#ffefd7'), grainCount)
    const grain = new THREE.Object3D()
    for (let i = 0; i < grainCount; i++) {
      const fraction = Math.sqrt((i + 0.5) / grainCount)
      const angle = i * Math.PI * (3 - Math.sqrt(5))
      const radius = (riceRadius - 0.075) * fraction
      const height = riceHeight * Math.sqrt(1 - (radius / riceRadius) ** 2)
      grain.position.set(radius * Math.cos(angle), bowlHeight + height - 0.004, radius * Math.sin(angle))
      grain.rotation.y = i * 1.91
      grain.scale.set(0.095, 0.035, 0.049)
      grain.updateMatrix()
      grains.setMatrixAt(i, grain.matrix)
    }

    const egg = new THREE.Group()
    const bowlEggWhite = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 12), std('#fffdf1', 0.55))
    bowlEggWhite.scale.set(0.72, 0.085, 0.56)
    const bowlEggYolk = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 12), std('#ffb31a', 0.32))
    bowlEggYolk.scale.set(0.27, 0.14, 0.25)
    bowlEggYolk.position.set(0.1, 0.08, 0.02)
    egg.add(bowlEggWhite, bowlEggYolk)
    egg.position.set(0.5, bowlHeight + 0.23, 0.26)
    egg.scale.setScalar(0.92)
    egg.rotation.set(0.08, -0.35, -0.10)

    const biteGeo = new THREE.DodecahedronGeometry(1, 0)
    const baconMat = std('#9d3f29', 0.67)
    const fatMat = std('#e6ab7c', 0.72)
    const baconBites = [
      [-0.91, 0.25, 0.3], [-0.63, 0.38, -0.4], [-0.82, -0.18, 0.7],
      [-0.49, -0.04, -0.55], [-0.52, -0.45, 0.22], [-0.95, -0.48, -0.25],
      [-0.33, -0.62, 0.9],
    ]
    for (const [x, z, angle] of baconBites) {
      const bite = new THREE.Group()
      const meat = new THREE.Mesh(biteGeo, baconMat)
      meat.scale.set(0.27, 0.14, 0.16)
      const fat = new THREE.Mesh(biteGeo, fatMat)
      fat.position.set(0.13, 0.065, 0.015)
      fat.scale.set(0.11, 0.075, 0.12)
      bite.add(meat, fat)
      bite.position.set(x * 0.86, bowlHeight + 0.23, z * 0.86)
      bite.rotation.y = angle
      cup.add(bite)
    }
    cup.add(cupBody, cupLogo, rim, bowlRice, grains, egg)
    cup.position.set(z0 + CUP_X, 0, CUP_Z + 1.2)
    cup.scale.setScalar(0.75)
    group.add(cup)

    scene.add(group)
  }

  const buildHarvest = (zone, zi) => {
    const z0 = zi * L
    const group = new THREE.Group()
    const std = (color, roughness = 0.8) => new THREE.MeshStandardMaterial({ color, roughness })

    // oat stalks: every trunk in the zone carries a drooping head of grains
    const PER = 9
    const grains = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 7, 5), std('#ffffff', 0.85), oatTrees.length * PER)
    const gold = new THREE.Color('#e6bd6a')
    let gi = 0
    oatTrees.forEach((t) => {
      const lean = (rnd() - 0.5) * 0.5
      const tint = tmp.copy(gold).offsetHSL(0, 0, (rnd() - 0.5) * 0.1).clone()
      for (let k = 0; k < PER; k++) {
        const up = k / (PER - 1)
        const side = k % 2 ? 1 : -1
        dummy.position.set(t.x + lean * up * 0.9 + side * 0.17 * (1 - up * 0.5), t.h * 0.86 + up * 1.25 - up * up * 0.25, t.z)
        dummy.rotation.set(0, 0, -lean * up - side * 0.55)
        const sz = 0.15 * (1.15 - up * 0.45)
        dummy.scale.set(sz, sz * 1.9, sz * 0.8)
        dummy.updateMatrix()
        grains.setMatrixAt(gi, dummy.matrix)
        grains.setColorAt(gi++, tint)
      }
    })
    dummy.rotation.set(0, 0, 0)
    group.add(grains)

    // rolled oat flakes scattered along the path
    const FLAKES = 300
    const flakes = new THREE.InstancedMesh(new THREE.CylinderGeometry(1, 1, 1, 9), std('#ffffff', 0.9), FLAKES)
    const oat = new THREE.Color('#efdcb6')
    for (let i = 0; i < FLAKES; i++) {
      const onPath = rnd() > 0.3
      dummy.position.set(z0 + 1.5 + rnd() * (L - 3), 0.03, onPath ? (rnd() - 0.5) * 2.6 : 1.6 + rnd() * 3.2)
      dummy.rotation.set((rnd() - 0.5) * 0.25, rnd() * 6.28, (rnd() - 0.5) * 0.25)
      const fs = 0.1 + rnd() * 0.07
      dummy.scale.set(fs * 1.35, 0.02, fs)
      dummy.updateMatrix()
      flakes.setMatrixAt(i, dummy.matrix)
      flakes.setColorAt(i, tmp.copy(oat).offsetHSL(0, 0, (rnd() - 0.5) * 0.08))
    }
    dummy.rotation.set(0, 0, 0)
    group.add(flakes)

    // the breakfast bowl: milk, oats, fruit, and a spoon that stirs when she walks by
    const bowl = new THREE.Group()
    const shell = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 1.35, 0.95, 40), std('#fffdf8', 0.45))
    shell.position.y = 0.475
    const lip = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.07, 8, 40), std('#fffdf8', 0.45))
    lip.rotation.x = Math.PI / 2
    lip.position.y = 0.95
    const stripe = new THREE.Mesh(new THREE.CylinderGeometry(1.93, 1.75, 0.16, 40, 1, true), std(zone.accent, 0.6))
    stripe.position.y = 0.62
    const milk = new THREE.Mesh(new THREE.CircleGeometry(2.0, 40), std('#fff4dc', 0.35))
    milk.rotation.x = -Math.PI / 2
    milk.position.y = 0.9
    bowl.add(shell, lip, stripe, milk)
    const floatGeo = new THREE.CylinderGeometry(1, 1, 1, 9)
    const floatMat = std('#e9cf9f', 0.9)
    for (let i = 0; i < 46; i++) {
      const a = rnd() * 6.28
      const r = Math.sqrt(rnd()) * 1.75
      const f = new THREE.Mesh(floatGeo, floatMat)
      f.position.set(Math.cos(a) * r, 0.915, Math.sin(a) * r)
      f.rotation.y = rnd() * 6.28
      f.scale.set(0.2, 0.025, 0.14)
      bowl.add(f)
    }
    ;[[0.7, 0.5], [0.15, 0.95], [1.05, -0.1]].forEach(([bx, bz]) => {
      const berry = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.4, 10), std('#e0303b', 0.5))
      berry.rotation.set(Math.PI + 0.5, 0, 0.4)
      berry.position.set(bx, 1.02, bz)
      const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.08, 5), std('#4c9a3f', 0.8))
      leaf.position.set(bx - 0.06, 1.16, bz - 0.11)
      bowl.add(berry, leaf)
    })
    const spoon = new THREE.Group()
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.6, 0.06), std('#cfd6dd', 0.3))
    handle.position.y = 1.35
    const scoop = new THREE.Mesh(new THREE.SphereGeometry(0.3, 14, 10), std('#cfd6dd', 0.3))
    scoop.scale.set(1, 1.35, 0.35)
    spoon.add(handle, scoop)
    spoon.rotation.z = -0.55
    const stir = new THREE.Group() // spins around the bowl's centre
    spoon.position.set(-0.75, 0.9, 0)
    stir.add(spoon)
    bowl.add(stir)
    bowl.position.set(z0 + BOWL_X, 0, BOWL_Z + 2.1)
    group.add(bowl)

    // gym gear standing in for rocks
    const iron = std('#3a3f4b', 0.55)
    const grip = std(zone.accent, 0.6)
    const dumbbell = (x, z, rot, s) => {
      const d = new THREE.Group()
      ;[-1, 1].forEach((side) => {
        const head = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.3, 6), iron)
        head.rotation.z = Math.PI / 2
        head.position.x = side * 0.48
        d.add(head)
      })
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.8, 8), grip)
      bar.rotation.z = Math.PI / 2
      d.add(bar)
      d.position.set(x, 0.31 * s, z)
      d.rotation.y = rot
      d.scale.setScalar(s)
      group.add(d)
    }
    const kettlebell = (x, z, s) => {
      const kb = new THREE.Group()
      const ball = new THREE.Mesh(new THREE.SphereGeometry(0.42, 16, 12), iron)
      ball.scale.y = 0.9
      ball.position.y = 0.38
      const loop = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.055, 8, 16), grip)
      loop.position.y = 0.84
      kb.add(ball, loop)
      kb.position.set(x, 0, z)
      kb.scale.setScalar(s)
      group.add(kb)
    }
    dumbbell(z0 + 9.5, -2.1, 0.4, 0.8)
    dumbbell(z0 + L - 6.5, 3.6, -0.5, 1.15)
    dumbbell(z0 + L - 3, -4.6, 0.9, 1.5)
    kettlebell(z0 + 13.5, 3.3, 1.1)
    kettlebell(z0 + 21, -2.2, 0.75)
    kettlebell(z0 + L - 9.5, -4.4, 1.5)

    scene.add(group)
    let spin = 0
    let speed = 0
    sceneryTick.push((dt, mx) => {
      group.visible = Math.abs(mx - (z0 + L / 2)) < L * 1.6
      if (!group.visible || still) return
      const want = Math.abs(mx - bowl.position.x) < 5.5 ? 2.4 : 0
      speed += (want - speed) * (1 - Math.exp(-dt * 2.5))
      spin += speed * dt
      stir.rotation.y = spin
    })
  }

  const buildCoins = (zone, zi) => {
    const z0 = zi * L
    const group = new THREE.Group()
    const goldMat = () => new THREE.MeshStandardMaterial({ color: '#f6c21c', roughness: 0.35, metalness: 0.25, emissive: '#7a4a00', emissiveIntensity: 0.25 })
    const coinGeo = new THREE.CylinderGeometry(1, 1, 1, 22)

    // coin stack trees
    const total = coinStacks.reduce((sum, c) => sum + c.n, 0)
    const stacks = new THREE.InstancedMesh(coinGeo, goldMat(), total)
    const gold = new THREE.Color('#ffffff')
    let si = 0
    coinStacks.forEach((c) => {
      const r = 0.55 + rnd() * 0.35
      for (let k = 0; k < c.n; k++) {
        dummy.position.set(c.x + (rnd() - 0.5) * 0.14, 0.11 + k * 0.215, c.z + (rnd() - 0.5) * 0.14)
        dummy.rotation.set(0, rnd() * 6.28, 0)
        dummy.scale.set(r, 0.2, r)
        dummy.updateMatrix()
        stacks.setMatrixAt(si, dummy.matrix)
        stacks.setColorAt(si++, tmp.copy(gold).offsetHSL(0, 0, -rnd() * 0.12))
      }
    })
    dummy.rotation.set(0, 0, 0)
    group.add(stacks)

    // stepping coins on the path: each one flips into the air after she steps off it
    const stepMat = goldMat()
    const faceMat = new THREE.MeshStandardMaterial({ color: '#ffd84a', roughness: 0.3, metalness: 0.25, emissive: '#7a4a00', emissiveIntensity: 0.3 })
    const steps = []
    for (let sx = z0 + 2.2; sx < z0 + L - 1.5; sx += 1.75) {
      const coin = new THREE.Group()
      const disc = new THREE.Mesh(coinGeo, stepMat)
      disc.scale.set(0.58, 0.08, 0.58)
      const inner = new THREE.Mesh(coinGeo, faceMat)
      inner.scale.set(0.44, 0.1, 0.44)
      coin.add(disc, inner)
      coin.position.set(sx, 0.06, 0)
      group.add(coin)
      steps.push({ coin, x: sx, on: false, t: -1 })
    }

    // The pig and its hovering coin share a pivot so the slot stays under the coin.
    const pig = new THREE.Group()
    const pink = new THREE.MeshStandardMaterial({ color: '#f7a8b8', roughness: 0.55 })
    const darkPink = new THREE.MeshStandardMaterial({ color: '#e77f97', roughness: 0.58 })
    const noseDetail = new THREE.MeshBasicMaterial({ color: '#ab4963' })
    const eyeMat = new THREE.MeshBasicMaterial({ color: '#22263a' })
    const bodyMesh = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 24), pink)
    bodyMesh.scale.set(1.24, 1, 1)
    bodyMesh.position.y = 1.27

    const snoutProfile = [
      [0, -0.24], [0.31, -0.24], [0.37, -0.11], [0.385, 0.04],
      [0.37, 0.15], [0.33, 0.205], [0.27, 0.22], [0, 0.22],
    ].map(([radius, height]) => new THREE.Vector2(radius, height))
    const snout = new THREE.Mesh(new THREE.LatheGeometry(snoutProfile, 32), darkPink)
    snout.rotation.z = Math.PI / 2
    snout.position.set(-1.21, 1.2, 0)
    pig.add(bodyMesh, snout)

    const earShape = new THREE.Shape()
    earShape.moveTo(-0.22, -0.16)
    earShape.quadraticCurveTo(-0.23, 0.04, -0.095, 0.34)
    earShape.quadraticCurveTo(-0.035, 0.46, 0.055, 0.38)
    earShape.quadraticCurveTo(0.24, 0.23, 0.245, -0.13)
    earShape.quadraticCurveTo(0.04, -0.24, -0.22, -0.16)
    const earGeo = new THREE.ExtrudeGeometry(earShape, {
      depth: 0.085, bevelThickness: 0.04, bevelSize: 0.035, bevelSegments: 3, curveSegments: 12,
    })
    const eyeGeo = new THREE.SphereGeometry(0.078, 12, 8)
    const nostrilGeo = new THREE.SphereGeometry(1, 12, 8)
    for (const side of [-1, 1]) {
      const nostril = new THREE.Mesh(nostrilGeo, noseDetail)
      nostril.scale.set(0.012, 0.067, 0.042)
      nostril.position.set(-1.43, 1.22, side * 0.125)
      const eye = new THREE.Mesh(eyeGeo, eyeMat)
      eye.position.set(-0.91, 1.62, side * 0.6)
      const ear = new THREE.Mesh(earGeo, darkPink)
      ear.position.set(-0.54, 2.03, side * 0.51)
      ear.rotation.set(0, -Math.PI / 2, -0.2)
      ear.rotateZ(-side * 0.29)
      pig.add(nostril, eye, ear)
    }

    const hoofProfile = [[0, 0], [0.15, 0], [0.2, 0.04], [0.215, 0.13], [0.2, 0.68], [0, 0.68]]
      .map(([radius, height]) => new THREE.Vector2(radius, height))
    const hoofGeo = new THREE.LatheGeometry(hoofProfile, 20)
    for (const x of [-0.64, 0.64]) {
      for (const z of [-0.47, 0.47]) {
        const hoof = new THREE.Mesh(hoofGeo, darkPink)
        hoof.position.set(x, 0, z)
        pig.add(hoof)
      }
    }

    const slot = new THREE.Mesh(new THREE.PlaneGeometry(0.57, 0.105, 12), noseDetail)
    slot.geometry.rotateX(-Math.PI / 2)
    const slotVertices = slot.geometry.attributes.position
    for (let i = 0; i < slotVertices.count; i++) {
      const x = (slotVertices.getX(i) + 0.06) / 1.24
      const z = slotVertices.getZ(i)
      slotVertices.setY(i, 1.28 + Math.sqrt(1 - x * x - z * z))
    }
    slot.position.x = 0.06

    const tailCurve = new THREE.CatmullRomCurve3([
      [1.16, 1.44, 0], [1.37, 1.48, 0], [1.51, 1.67, 0.02],
      [1.65, 1.63, 0.03], [1.67, 1.45, 0.05], [1.52, 1.39, 0.08],
      [1.46, 1.50, 0.12], [1.55, 1.55, 0.15],
    ].map(([x, y, z]) => new THREE.Vector3(x, y, z)))
    const tail = new THREE.Mesh(new THREE.TubeGeometry(tailCurve, 36, 0.052, 8), darkPink)
    const dropCoin = new THREE.Mesh(coinGeo, goldMat())
    dropCoin.scale.set(0.3, 0.06, 0.3)
    dropCoin.rotation.set(Math.PI / 2, 0, 0, 'YXZ')
    dropCoin.position.set(0.06, 2.95, 0)
    pig.add(slot, tail, dropCoin)
    pig.position.set(z0 + PIG_X, 0, PIG_Z + 1.2)
    pig.rotation.y = 0.74
    pig.scale.setScalar(1.25)
    group.add(pig)

    // gold sparkles in the air
    const SPARKS = 140
    const sp = new Float32Array(SPARKS * 3)
    for (let i = 0; i < SPARKS; i++) {
      sp[i * 3] = z0 + rnd() * L
      sp[i * 3 + 1] = 0.8 + rnd() * 5.5
      sp[i * 3 + 2] = -13 + rnd() * 17
    }
    const sparkGeo = new THREE.BufferGeometry()
    sparkGeo.setAttribute('position', new THREE.BufferAttribute(sp, 3))
    const sparks = new THREE.Points(sparkGeo, new THREE.PointsMaterial({ color: '#ffd84a', size: 0.14, transparent: true, opacity: 0.9 }))
    group.add(sparks)

    scene.add(group)
    sceneryTick.push((dt, mx, now) => {
      group.visible = Math.abs(mx - (z0 + L / 2)) < L * 1.6
      if (!group.visible) return
      sparks.material.opacity = still ? 0.8 : 0.55 + Math.sin(now / 260) * 0.35
      if (!still) pig.rotation.y = (pig.rotation.y + dt * Math.PI / 5) % (2 * Math.PI)
      dropCoin.position.y = 2.95 + (still ? 0 : Math.sin(now / 420) * 0.22)
      dropCoin.rotation.y = still ? 0 : now / 500
      for (let i = 0; i < steps.length; i++) {
        const s = steps[i]
        const near = Math.abs(mx - s.x) < 0.62
        if (s.on && !near && s.t < 0 && !still) s.t = 0
        s.on = near
        if (s.t >= 0) {
          s.t += dt / 0.75
          const p = Math.min(s.t, 1)
          s.coin.position.y = 0.06 + Math.sin(p * Math.PI) * 1.5
          s.coin.rotation.x = p * Math.PI * 4
          if (s.t >= 1) {
            s.t = -1
            s.coin.rotation.x = 0
            s.coin.position.y = 0.06
          }
        }
      }
    })
  }

  // shared helpers for the prop builders below
  const stdMat = (color, roughness = 0.8, flatShading = false) => new THREE.MeshStandardMaterial({ color, roughness, flatShading })
  const instanced = (geo, mat, count, parent) => {
    const m = new THREE.InstancedMesh(geo, mat, Math.max(count, 1))
    m.count = count
    parent.add(m)
    return m
  }
  const put = (mesh, i, px, py, pz, sx, sy, sz, color, ry = 0, rx = 0, rz = 0) => {
    dummy.position.set(px, py, pz)
    dummy.rotation.set(rx, ry, rz)
    dummy.scale.set(sx, sy, sz)
    dummy.updateMatrix()
    mesh.setMatrixAt(i, dummy.matrix)
    if (color) mesh.setColorAt(i, tmp.set(color))
    dummy.rotation.set(0, 0, 0)
  }
  const oneOf = (list) => list[Math.floor(rnd() * list.length)]

  const buildSkincare = (zone, zi) => {
    const z0 = zi * L
    const group = new THREE.Group()
    const spots = propSpots[zi] || []

    // pump bottles where the front trees were
    const cyl = new THREE.CylinderGeometry(1, 1, 1, 18)
    const bodies = instanced(cyl, stdMat('#ffffff', 0.3), spots.length, group)
    const bands = instanced(cyl, stdMat('#ffffff', 0.55), spots.length, group)
    const necks = instanced(cyl, stdMat('#ffffff', 0.4), spots.length, group)
    const heads = instanced(new THREE.BoxGeometry(1, 1, 1), stdMat('#ffffff', 0.4), spots.length, group)
    spots.forEach((p, i) => {
      const r = 0.42 + p.s * 0.2
      const h = 2 + rnd() * 2.6
      const dark = i % 4 === 3
      const band = oneOf(['#4a9a7c', '#f29c38', '#7bc4a8', '#2d5f4a'])
      const turn = (rnd() - 0.5) * 1.6
      put(bodies, i, p.x, h / 2, p.z, r, h, r, dark ? '#2d5f4a' : '#fbfdfb')
      put(bands, i, p.x, h * 0.44, p.z, r * 1.025, h * 0.34, r * 1.025, dark ? '#f4f8f5' : band)
      put(necks, i, p.x, h + 0.16, p.z, r * 0.3, 0.32, r * 0.3, '#eef2ef')
      put(heads, i, p.x + Math.cos(turn) * r * 0.25, h + 0.4, p.z - Math.sin(turn) * r * 0.25, r * 1.2, 0.17, r * 0.42, dark ? '#f29c38' : '#ffffff', turn)
    })

    // a smear of cream down the middle of the path
    const smearLen = L - 4
    const smearGeo = new THREE.PlaneGeometry(smearLen, 1.05, 140, 2)
    smearGeo.rotateX(-Math.PI / 2)
    const sp = smearGeo.attributes.position
    for (let i = 0; i < sp.count; i++) {
      const sx = sp.getX(i)
      const u = sx / smearLen + 0.5
      const taper = smooth(0, 0.08, u) * smooth(1, 0.9, u)
      sp.setZ(i, sp.getZ(i) * taper * (0.75 + 0.35 * Math.sin(sx * 1.4)) + Math.sin(sx * 0.9) * 0.35)
    }
    const smear = new THREE.Mesh(smearGeo, stdMat('#fffaf0', 0.15))
    smear.position.set(z0 + L / 2, 0.022, 0)
    group.add(smear)

    // water droplets hanging in the air
    const DROPS = 120
    const drops = instanced(
      new THREE.SphereGeometry(1, 8, 6),
      new THREE.MeshStandardMaterial({ color: '#c9efff', roughness: 0.1, transparent: true, opacity: 0.8 }),
      DROPS,
      group,
    )
    for (let i = 0; i < DROPS; i++) {
      const ds = 0.05 + rnd() * 0.05
      put(drops, i, z0 + rnd() * L, 0.7 + rnd() * 4.6, -12 + rnd() * 15, ds, ds * 1.5, ds)
    }

    // the sun overhead, and the SPF shield it calls for
    const sunMat = new THREE.MeshBasicMaterial({ color: '#ffe27a', fog: false })
    const sun = new THREE.Mesh(new THREE.SphereGeometry(1.15, 24, 16), sunMat)
    const halo = new THREE.Mesh(
      new THREE.CircleGeometry(2.1, 32),
      new THREE.MeshBasicMaterial({ color: '#fff3b0', transparent: true, opacity: 0.35, fog: false, depthWrite: false }),
    )
    halo.position.z = -0.4
    const sunGroup = new THREE.Group()
    sunGroup.add(halo, sun)
    sunGroup.position.set(z0 + L / 2 + 4, 6.1, -15)
    if (pov) sunGroup.rotation.y = -Math.PI / 2 + 0.6
    group.add(sunGroup)

    const shield = new THREE.Group()
    const inner = new THREE.Mesh(
      new THREE.SphereGeometry(1.12, 28, 18),
      new THREE.MeshBasicMaterial({ color: '#d4f8ff', transparent: true, opacity: 0, depthWrite: false }),
    )
    const rim = new THREE.Mesh(
      new THREE.SphereGeometry(1.16, 28, 18),
      new THREE.MeshBasicMaterial({ color: '#8fe3f5', transparent: true, opacity: 0, depthWrite: false, side: THREE.BackSide }),
    )
    shield.add(rim, inner)
    shield.position.y = 0.72
    shield.visible = false

    scene.add(group)
    let on = 0
    sceneryTick.push((dt, mx, now) => {
      group.visible = Math.abs(mx - (z0 + L / 2)) < L * 1.6
      if (!shield.parent) maru.add(shield)
      const inside = mx > z0 + 1.2 && mx < z0 + L - 1.2 ? 1 : 0
      on += (inside - on) * (1 - Math.exp(-dt * 5))
      shield.visible = on > 0.01
      if (shield.visible) {
        const pulse = still ? 0 : Math.sin(now / 500) * 0.03
        shield.scale.setScalar(0.6 + 0.4 * on + pulse)
        inner.material.opacity = 0.14 * on
        rim.material.opacity = 0.34 * on
      }
      if (group.visible && !still) drops.position.y = Math.sin(now / 1400) * 0.18
    })
  }

  const buildBakery = (zone, zi) => {
    const z0 = zi * L
    const group = new THREE.Group()
    const spots = propSpots[zi] || []

    // Pleated paper wrappers with piped frosting.
    const wrapperGeo = new THREE.CylinderGeometry(1, 0.72, 1, 48)
    const wrapperVertices = wrapperGeo.attributes.position
    for (let i = 0; i < wrapperVertices.count; i++) {
      const x = wrapperVertices.getX(i)
      const z = wrapperVertices.getZ(i)
      const pleat = 0.96 + 0.04 * Math.cos(16 * Math.atan2(x, z))
      wrapperVertices.setX(i, x * pleat)
      wrapperVertices.setZ(i, z * pleat)
    }
    wrapperGeo.computeVertexNormals()
    const wrappers = instanced(wrapperGeo, stdMat('#ffffff', 0.9, true), spots.length, group)
    const icingProfile = [
      [0, 0.03], [0.88, 0.03], [1.02, 0.16], [1.02, 0.28],
      [0.92, 0.46], [0.73, 0.68], [0.52, 0.89], [0.26, 1.08],
      [0.12, 1.18], [0, 1.22],
    ].map(([radius, height]) => new THREE.Vector2(radius, height))
    const frosting = instanced(new THREE.LatheGeometry(icingProfile, 24), stdMat('#ffffff', 0.68), spots.length, group)
    const swirlPoints = Array.from({ length: 49 }, (_, i) => {
      const t = i / 48
      const angle = 5 * Math.PI * t
      const radius = 1.02 - 0.95 * t ** 1.35
      return new THREE.Vector3(radius * Math.cos(angle), 0.27 + 0.94 * t, radius * Math.sin(angle))
    })
    const swirlGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(swirlPoints), 56, 0.077, 7)
    const swirls = instanced(swirlGeo, stdMat('#ffffff', 0.58), spots.length, group)
    const cherries = instanced(new THREE.SphereGeometry(1, 12, 10), stdMat('#bd3e3b', 0.35), spots.length, group)
    spots.forEach((p, i) => {
      const r = 0.72 + p.s * 0.34
      const h = r * (1 + rnd() * 0.5)
      const icing = oneOf(['#fff1d2', '#efacaa', '#bee2ec', '#94604b', '#f8d292', '#f7d3b6'])
      const paper = oneOf(['#e8bc89', '#c8655d', '#dcb073', '#82b9c5'])
      const turn = rnd() * 3
      put(wrappers, i, p.x, h / 2, p.z, r, h, r, paper, turn)
      put(frosting, i, p.x, h, p.z, r, r, r, icing)
      put(swirls, i, p.x, h, p.z, r, r, r, icing, turn)
      put(cherries, i, p.x, h + r * 1.27, p.z, r * 0.18, r * 0.18, r * 0.18)
    })

    // cookie stepping stones: she bobs up onto each one
    const STEP = 2
    const firstCookie = z0 + 2.6
    const cookieCount = Math.floor((L - 4.4) / STEP) + 1
    const cookieProfile = [
      [0, -0.5], [0.60, -0.5], [0.74, -0.40], [0.81, -0.17],
      [0.81, 0.09], [0.75, 0.31], [0.63, 0.43], [0.38, 0.49], [0, 0.5],
    ].map(([radius, height]) => new THREE.Vector2(radius, height))
    const cookieGeo = new THREE.LatheGeometry(cookieProfile, 36)
    const cookieVertices = cookieGeo.attributes.position
    for (let i = 0; i < cookieVertices.count; i++) {
      const x = cookieVertices.getX(i)
      const z = cookieVertices.getZ(i)
      const angle = Math.atan2(z, x)
      const edge = 1 + 0.025 * Math.cos(angle * 5) + 0.012 * Math.sin(angle * 9)
      cookieVertices.setX(i, x * edge)
      cookieVertices.setZ(i, z * edge)
    }
    cookieGeo.computeVertexNormals()
    const cookies = instanced(cookieGeo, stdMat('#ffffff', 0.9), cookieCount, group)
    const chips = instanced(new THREE.DodecahedronGeometry(1, 0), stdMat('#4a2c1c', 0.7, true), cookieCount * 6, group)
    const COOKIE_H = 0.15
    for (let c = 0; c < cookieCount; c++) {
      const cx = firstCookie + c * STEP
      put(cookies, c, cx, COOKIE_H / 2, 0, 1, COOKIE_H, 1, oneOf(['#d9a25f', '#cf9550', '#e0ad6c']), rnd() * 3)
      for (let k = 0; k < 6; k++) {
        const a = rnd() * 6.28
        const cr = Math.sqrt(rnd()) * 0.58
        put(chips, c * 6 + k, cx + Math.cos(a) * cr, COOKIE_H, Math.sin(a) * cr, 0.09, 0.05, 0.09, null, rnd() * 3)
      }
    }
    surfaces.push((mx) => {
      const c = Math.round((mx - firstCookie) / STEP)
      if (c < 0 || c >= cookieCount) return 0
      return COOKIE_H * smooth(0.84, 0.62, Math.abs(mx - (firstCookie + c * STEP)))
    })

    // sprinkles drifting in the air
    const SPRINKLES = 170
    const sprinkles = instanced(new THREE.CylinderGeometry(1, 1, 1, 6), stdMat('#ffffff', 0.5), SPRINKLES, group)
    const candy = ['#d45d51', '#ebb04e', '#82bfd0', '#fff4d8']
    for (let i = 0; i < SPRINKLES; i++) {
      put(sprinkles, i, z0 + rnd() * L, 0.5 + rnd() * 5, -12 + rnd() * 15.5, 0.035, 0.16, 0.035, oneOf(candy), rnd() * 6, rnd() * 3, rnd() * 3)
    }

    sprinkles.count = 72

    // The volcano cake from her poster, with chocolate crumb and caramel glaze.
    const volcano = new THREE.Group()
    const board = new THREE.Mesh(new THREE.CylinderGeometry(2.65, 2.52, 0.12, 40), stdMat('#96cbd4', 0.52))
    board.position.y = 0.06
    // An irregular sponge silhouette shared by the main peak and its smaller neighbor.
    const peakProfile = [
      [0, 0.12], [1.55, 0.12], [1.78, 0.27], [1.7, 0.49],
      [1.45, 0.96], [1.26, 1.49], [1.03, 2.04], [0.79, 2.61],
      [0.72, 2.93], [0.57, 3.04], [0.42, 2.91], [0, 2.83],
    ].map(([radius, height]) => new THREE.Vector2(radius, height))
    const peakGeo = new THREE.LatheGeometry(peakProfile, 28)
    const peakVertices = peakGeo.attributes.position
    for (let i = 0; i < peakVertices.count; i++) {
      const x = peakVertices.getX(i)
      const y = peakVertices.getY(i)
      const z = peakVertices.getZ(i)
      const angle = Math.atan2(z, x)
      const edge = 1 + 0.085 * Math.cos(3 * angle + y) + 0.035 * Math.sin(7 * angle - y)
      peakVertices.setX(i, x * edge - y * 0.09)
      peakVertices.setZ(i, z * edge + y * 0.035)
    }
    const cakeMat = stdMat('#6a3c2b', 0.93, true)
    const cake = new THREE.Mesh(peakGeo, cakeMat)
    cake.position.x = -0.28
    const smallPeak = new THREE.Mesh(peakGeo, cakeMat)
    smallPeak.scale.set(0.63, 0.66, 0.64)
    smallPeak.position.set(1.35, 0.04, 0.05)
    smallPeak.rotation.y = 1.25
    // A single glaze surface rolls over the rim and follows the cake down each drip.
    const glazeMat = stdMat('#cf782f', 0.38)
    const crater = new THREE.Vector3(-0.55, 3.09, 0.10)
    const dripLengths = Array.from({ length: 7 }, () => 0.28 + rnd() * 0.7)
    const glazePositions = []
    const glazeIndices = []
    const segments = 84
    const bands = 7
    for (let row = 0; row <= bands; row++) {
      for (let i = 0; i <= segments; i++) {
        const angle = i / segments * 2 * Math.PI
        const drip = i / segments * dripLengths.length
        const index = Math.floor(drip) % dripLengths.length
        const wave = Math.sin(Math.PI * (drip - Math.floor(drip))) ** 4
        const finish = 2.72 - wave * dripLengths[index]
        const height = row < 2 ? 3.05 + row * 0.025 : THREE.MathUtils.lerp(2.93, finish, (row - 2) / (bands - 2))
        const radius = row < 2 ? 0.36 + row * 0.23 : 0.74 + (2.93 - height) * (height > 2.61 ? 0.22 : 0.33)
        const edge = 1 + 0.085 * Math.cos(3 * angle + height) + 0.035 * Math.sin(7 * angle - height)
        glazePositions.push(
          Math.cos(angle) * radius * edge + cake.position.x - height * 0.09,
          height,
          Math.sin(angle) * radius * edge + height * 0.035,
        )
        if (row < bands && i < segments) {
          const a = row * (segments + 1) + i
          const b = a + segments + 1
          glazeIndices.push(a, a + 1, b, a + 1, b + 1, b)
        }
      }
    }
    const glazeGeo = new THREE.BufferGeometry()
    glazeGeo.setAttribute('position', new THREE.Float32BufferAttribute(glazePositions, 3))
    glazeGeo.setIndex(glazeIndices)
    glazeGeo.computeVertexNormals()
    const glaze = new THREE.Mesh(glazeGeo, glazeMat)
    const craterGlaze = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 12), glazeMat)
    craterGlaze.scale.set(0.41, 0.10, 0.41)
    craterGlaze.position.set(crater.x, 2.98, crater.z)
    volcano.add(board, smallPeak, cake, glaze, craterGlaze)
    volcano.position.set(z0 + VOLCANO_X, 0, VOLCANO_Z + 1.6)
    group.add(volcano)

    const PUFFS = 80
    const puffPos = new Float32Array(PUFFS * 3)
    const puffCol = new Float32Array(PUFFS * 3)
    const puffs = []
    for (let i = 0; i < PUFFS; i++) {
      const a = rnd() * 6.28
      const out = 0.5 + rnd() * 1.3
      puffs.push({ vx: Math.cos(a) * out, vz: Math.sin(a) * out, vy: 4.2 + rnd() * 2.4, t: rnd() * 1.6 })
      tmp.set(oneOf(candy))
      puffCol[i * 3] = tmp.r
      puffCol[i * 3 + 1] = tmp.g
      puffCol[i * 3 + 2] = tmp.b
      puffPos[i * 3 + 1] = -5
    }
    const puffGeo = new THREE.BufferGeometry()
    puffGeo.setAttribute('position', new THREE.BufferAttribute(puffPos, 3))
    puffGeo.setAttribute('color', new THREE.BufferAttribute(puffCol, 3))
    const puffPoints = new THREE.Points(puffGeo, new THREE.PointsMaterial({ size: 0.16, vertexColors: true }))
    puffPoints.position.copy(crater)
    puffPoints.frustumCulled = false
    volcano.add(puffPoints)

    scene.add(group)
    sceneryTick.push((dt, mx, now) => {
      group.visible = Math.abs(mx - (z0 + L / 2)) < L * 1.6
      if (!group.visible) return
      if (!still) sprinkles.position.y = Math.sin(now / 1600) * 0.2
      const erupting = !still && Math.abs(mx - volcano.position.x) < 7.5
      for (let i = 0; i < PUFFS; i++) {
        const q = puffs[i]
        if (q.t > 1.6) {
          if (!erupting) {
            puffPos[i * 3 + 1] = -5
            continue
          }
          q.t = 0
        }
        q.t += dt
        puffPos[i * 3] = q.vx * q.t
        puffPos[i * 3 + 1] = q.vy * q.t - 4.6 * q.t * q.t
        puffPos[i * 3 + 2] = q.vz * q.t
      }
      puffGeo.attributes.position.needsUpdate = true
    })
  }

  const buildPasta = (zone, zi) => {
    const z0 = zi * L
    const group = new THREE.Group()
    const spots = propSpots[zi] || []

    // fork trees: a tall fork with a nest of noodles twirled on top and a spoon of sauce
    const handles = instanced(new THREE.CylinderGeometry(1, 1, 1, 8), stdMat('#dfe4ea', 0.3), spots.length, group)
    const nests = instanced(new THREE.TorusGeometry(1, 0.34, 8, 20), stdMat('#ffffff', 0.6), spots.length * 3, group)
    const sauces = instanced(new THREE.SphereGeometry(1, 12, 8), stdMat('#d6362b', 0.45), spots.length, group)
    spots.forEach((p, i) => {
      const h = 2.2 + rnd() * 2.6
      const r = 0.62 + p.s * 0.28
      const noodle = oneOf(['#f6cf52', '#f3c744', '#f9d968'])
      put(handles, i, p.x, h / 2, p.z, 0.085, h, 0.085)
      put(nests, i * 3, p.x, h + r * 0.1, p.z, r, r, r * 0.9, noodle, 0, Math.PI / 2, 0)
      put(nests, i * 3 + 1, p.x, h + r * 0.42, p.z, r * 0.82, r * 0.82, r * 0.9, noodle, 0.7, Math.PI / 2.5, 0.3)
      put(nests, i * 3 + 2, p.x, h + r * 0.7, p.z, r * 0.58, r * 0.58, r * 0.9, noodle, -0.6, Math.PI / 2.2, -0.3)
      put(sauces, i, p.x, h + r * 0.98, p.z, r * 0.5, r * 0.28, r * 0.5)
    })

    // noodle road: strands of spaghetti weaving along the path
    const noodleMat = stdMat('#f7d45a', 0.5)
    for (let n = 0; n < 5; n++) {
      const off = -1.05 + n * 0.52
      const freq = 0.55 + rnd() * 0.5
      const phase = rnd() * 6.28
      const pts = []
      for (let px = z0 + 1.2; px <= z0 + L - 1.2; px += 0.8) {
        pts.push(new THREE.Vector3(px, 0.075 + (n % 2) * 0.05, off + Math.sin(px * freq + phase) * 0.42))
      }
      group.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 240, 0.075, 5), noodleMat))
    }

    // meatballs for boulders, and one in the road she has to hop over
    const ballGeo = new THREE.IcosahedronGeometry(1, 1)
    const ballMat = stdMat('#7b3a20', 0.9, true)
    const meatball = (mx, mz, r) => {
      const ball = new THREE.Mesh(ballGeo, ballMat)
      ball.scale.setScalar(r)
      ball.position.set(mx, r * 0.55, mz)
      ball.rotation.set(rnd() * 3, rnd() * 3, 0)
      const dab = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8), stdMat('#d6362b', 0.45))
      dab.scale.set(r * 0.62, r * 0.2, r * 0.62)
      dab.position.set(mx, r * 1.42, mz)
      group.add(ball, dab)
    }
    meatball(z0 + 6, -2.3, 0.55)
    meatball(z0 + 11.5, 3.4, 0.8)
    meatball(z0 + 17, -2.6, 0.7)
    meatball(z0 + L - 4, 3.1, 0.6)
    const HOP_X = z0 + L * 0.74
    const HOP_R = 0.62
    meatball(HOP_X, 0, HOP_R)
    surfaces.push((mx) => {
      const d = Math.abs(mx - HOP_X)
      if (d >= HOP_R * 1.05) return 0
      return HOP_R * 0.55 + Math.sqrt(Math.max(HOP_R * HOP_R * 1.1 - d * d, 0)) + 0.1
    })

    // a big friendly sun low behind the trees: its eyes follow her and its rays turn
    const lit = (color) => new THREE.MeshBasicMaterial({ color, fog: false })
    const sunFace = new THREE.Group()
    const disc = new THREE.Mesh(new THREE.CircleGeometry(2.7, 48), lit('#ffc531'))
    const rays = new THREE.Group()
    const rayShape = new THREE.Shape()
    rayShape.moveTo(-0.42, 0)
    rayShape.lineTo(0.42, 0)
    rayShape.lineTo(0, 1.25)
    rayShape.closePath()
    const rayGeo = new THREE.ShapeGeometry(rayShape)
    const rayMat = lit('#ffae1a')
    for (let k = 0; k < 14; k++) {
      const ray = new THREE.Mesh(rayGeo, rayMat)
      const a = (k / 14) * Math.PI * 2
      ray.position.set(Math.cos(a) * 3.0, Math.sin(a) * 3.0, -0.02)
      ray.rotation.z = a - Math.PI / 2
      rays.add(ray)
    }
    const eyes = [-0.85, 0.85].map((ex) => {
      const e = new THREE.Mesh(new THREE.CircleGeometry(0.24, 20), lit('#6b3200'))
      e.position.set(ex, 0.5, 0.02)
      const cheek = new THREE.Mesh(new THREE.CircleGeometry(0.3, 20), lit('#ff9a5c'))
      cheek.position.set(ex * 1.55, -0.25, 0.015)
      sunFace.add(e, cheek)
      return { e, ex }
    })
    const smile = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.09, 6, 24, Math.PI), lit('#6b3200'))
    smile.rotation.z = Math.PI
    smile.position.set(0, -0.15, 0.02)
    sunFace.add(rays, disc, smile)
    const SUN_X = z0 + L / 2 + 2
    sunFace.position.set(SUN_X, 4.4, -24)
    if (pov) {
      // beside the path and turned to greet whoever walks up
      sunFace.position.set(z0 + L * 0.82, 4.4, -15)
      sunFace.rotation.y = -Math.PI / 2 + 0.75
    }
    group.add(sunFace)

    scene.add(group)
    sceneryTick.push((dt, mx, now) => {
      group.visible = Math.abs(mx - (z0 + L / 2)) < L * 1.6
      if (!group.visible) return
      const look = clamp((mx - SUN_X) / 14, -1, 1)
      eyes.forEach(({ e, ex }) => (e.position.x = ex + look * 0.2))
      if (still) return
      rays.rotation.z = now / 4000
      sunFace.position.y = 4.4 + Math.sin(now / 1300) * 0.15
    })
  }

  const buildStudio = (zone, zi) => {
    const cx = zi * L + L / 2
    const group = new THREE.Group()
    group.position.x = cx
    if (pov) {
      // the studio stands beside the path, turned toward the visitor walking up to it
      group.position.set(cx + 6, 0, -7.4)
      group.rotation.y = -Math.PI / 2 + 0.62
    }
    const cream = '#f3e6cf'
    const wood = '#8a5a3c'
    const charcoal = '#2c2c2c'
    const part = (geo, color, x, y, z, roughness = 0.8) => {
      const m = new THREE.Mesh(geo, stdMat(color, roughness))
      m.position.set(x, y, z)
      group.add(m)
      return m
    }

    // a cream rug so the studio reads as a room in the forest
    const rug = part(new THREE.CircleGeometry(1, 48), '#e9dcc3', 0, 0.016, -3.9, 0.95)
    rug.rotation.x = -Math.PI / 2
    rug.scale.set(7.4, 3.9, 1)

    // pinboard behind the desk, with the three stats on clipped cream cards
    const BOARD_Z = -6.4
    const BOARD_Y = 4.2
    part(new THREE.BoxGeometry(10.1, 4.0, 0.14), wood, 0, BOARD_Y, BOARD_Z)
    part(new THREE.PlaneGeometry(9.7, 3.6), '#c89b6d', 0, BOARD_Y, BOARD_Z + 0.075, 0.95)
    ;[-4.3, 4.3].forEach((lx) => part(new THREE.BoxGeometry(0.18, 2.25, 0.18), wood, lx, 1.125, BOARD_Z))
    const cardTexture = (big, small) => {
      const c = document.createElement('canvas')
      c.width = 384
      c.height = 460
      const g = c.getContext('2d')
      g.fillStyle = '#fff5dd'
      g.fillRect(0, 0, 384, 460)
      g.textAlign = 'center'
      g.fillStyle = '#e07b39'
      g.font = '700 156px Fredoka, system-ui, sans-serif'
      g.fillText(big, 192, 262)
      g.fillStyle = charcoal
      g.font = '600 48px Fredoka, system-ui, sans-serif'
      g.fillText(small, 192, 346)
      const t = new THREE.CanvasTexture(c)
      t.colorSpace = THREE.SRGBColorSpace
      t.anisotropy = Math.min(8, maxAniso)
      return t
    }
    const cards = (zone.stats || []).map(([big, small], k, all) => {
      const mat = new THREE.MeshBasicMaterial({ map: cardTexture(big, small), color: '#f6ecdc' })
      const card = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 2.75), mat)
      card.position.set((k - (all.length - 1) / 2) * 3.0, BOARD_Y - 0.05, BOARD_Z + 0.1)
      card.rotation.z = [0.04, -0.03, 0.05][k % 3]
      const clip = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.24, 0.07), stdMat(charcoal, 0.4))
      clip.position.set(card.position.x, BOARD_Y + 1.33, BOARD_Z + 0.13)
      group.add(card, clip)
      return { mat, big, small }
    })
    if (document.fonts && document.fonts.load) {
      document.fonts.load('700 150px Fredoka').then(() => {
        cards.forEach((c) => {
          c.mat.map.dispose()
          c.mat.map = cardTexture(c.big, c.small)
        })
      })
    }
    // sticky notes in her client colours, tucked between the cards
    const brand = ZONES.filter((z) => z.works.length).map((z) => z.leaf)
    ;[[-1.5, 0.95], [1.5, -0.9], [-4.45, -1.1], [4.45, 1.0], [1.5, 1.05], [-1.5, -0.85]].forEach(([nx, ny], k) => {
      const note = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.5), new THREE.MeshBasicMaterial({ color: brand[k % brand.length] }))
      note.position.set(nx, BOARD_Y + ny, BOARD_Z + 0.09)
      note.rotation.z = (rnd() - 0.5) * 0.4
      group.add(note)
    })

    // the oversized worktable
    const DESK_Y = 1.3
    const DESK_Z = -3.9
    part(new THREE.BoxGeometry(9.4, 0.2, 2.7), cream, 0, DESK_Y - 0.1, DESK_Z, 0.6)
    ;[[-4.4, -1.1], [4.4, -1.1], [-4.4, 1.1], [4.4, 1.1]].forEach(([lx, lz]) =>
      part(new THREE.BoxGeometry(0.2, DESK_Y - 0.2, 0.2), wood, lx, (DESK_Y - 0.2) / 2, DESK_Z + lz),
    )
    part(new THREE.BoxGeometry(8.8, 0.14, 0.14), wood, 0, 0.45, DESK_Z - 1.1)

    // open sketchbook, propped toward the path
    const sketchTexture = () => {
      const c = document.createElement('canvas')
      c.width = 512
      c.height = 360
      const g = c.getContext('2d')
      g.fillStyle = '#fffaf0'
      g.fillRect(0, 0, 512, 360)
      g.strokeStyle = '#d9cdb8'
      g.lineWidth = 3
      g.beginPath()
      g.moveTo(256, 0)
      g.lineTo(256, 360)
      g.stroke()
      g.strokeStyle = '#3a3a3a'
      g.lineWidth = 5
      g.lineCap = 'round'
      g.beginPath()
      g.arc(128, 150, 70, 0, Math.PI * 2)
      g.moveTo(80, 270)
      g.lineTo(180, 270)
      g.moveTo(96, 300)
      g.lineTo(164, 300)
      g.stroke()
      g.fillStyle = '#f4a261'
      g.beginPath()
      g.arc(128, 150, 34, 0, Math.PI * 2)
      g.fill()
      g.strokeRect(310, 70, 150, 190)
      g.fillStyle = '#7ecec5'
      g.fillRect(330, 90, 110, 70)
      g.beginPath()
      g.moveTo(330, 200)
      g.lineTo(440, 200)
      g.moveTo(330, 230)
      g.lineTo(410, 230)
      g.stroke()
      const t = new THREE.CanvasTexture(c)
      t.colorSpace = THREE.SRGBColorSpace
      return t
    }
    const book = new THREE.Group()
    const cover = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.07, 1.75), stdMat(charcoal, 0.6))
    const pages = new THREE.Mesh(new THREE.PlaneGeometry(2.36, 1.62), new THREE.MeshStandardMaterial({ map: sketchTexture(), roughness: 0.9 }))
    pages.rotation.x = -Math.PI / 2
    pages.position.y = 0.045
    book.add(cover, pages)
    book.position.set(-2.1, DESK_Y + 0.42, DESK_Z + 0.1)
    book.rotation.set(0.6, 0.12, 0)
    const bookRest = part(new THREE.BoxGeometry(2.3, 0.5, 0.2), wood, -2.1, DESK_Y + 0.25, DESK_Z - 0.35)
    bookRest.rotation.y = 0.12
    group.add(book)

    // a fan of colour swatches that flips open as she approaches
    const fan = new THREE.Group()
    const swatchColors = brand.slice(0, 7)
    const swatches = swatchColors.map((col, k) => {
      const pivot = new THREE.Group()
      const chip = new THREE.Mesh(new THREE.BoxGeometry(0.42, 1.55, 0.02), stdMat('#fffaf0', 0.6))
      chip.position.y = 0.85
      const paint = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 1.05), new THREE.MeshBasicMaterial({ color: col }))
      paint.position.set(0, 1.05, 0.012)
      pivot.add(chip, paint)
      pivot.position.z = k * 0.012
      fan.add(pivot)
      return pivot
    })
    const rivet = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.14, 12), stdMat('#d8a23c', 0.3))
    rivet.rotation.x = Math.PI / 2
    rivet.position.set(0, 0.12, 0.05)
    fan.add(rivet)
    fan.position.set(0.75, DESK_Y + 0.02, DESK_Z + 0.2)
    fan.rotation.x = -0.5
    group.add(fan)

    // packaging mockups: a box, a pouch and a cup
    const box1 = part(new THREE.BoxGeometry(0.95, 1.25, 0.7), '#f4a261', 2.55, DESK_Y + 0.625, DESK_Z + 0.1, 0.6)
    box1.rotation.y = 0.35
    const label1 = part(new THREE.BoxGeometry(0.97, 0.4, 0.72), cream, 2.55, DESK_Y + 0.55, DESK_Z + 0.1, 0.6)
    label1.rotation.y = 0.35
    part(new THREE.CylinderGeometry(0.34, 0.34, 0.95, 20), '#7ecec5', 3.55, DESK_Y + 0.475, DESK_Z + 0.45, 0.4)
    part(new THREE.CylinderGeometry(0.345, 0.345, 0.34, 20), cream, 3.55, DESK_Y + 0.5, DESK_Z + 0.45, 0.5)
    part(new THREE.CylinderGeometry(0.34, 0.34, 0.06, 20), '#dfe4ea', 3.55, DESK_Y + 0.97, DESK_Z + 0.45, 0.3)
    const pouch = part(new THREE.BoxGeometry(0.8, 1.05, 0.22), '#e88fa0', 3.35, DESK_Y + 0.52, DESK_Z - 0.55, 0.5)
    pouch.rotation.set(-0.12, -0.3, 0)

    // pencil cup
    part(new THREE.CylinderGeometry(0.22, 0.2, 0.5, 14), charcoal, -0.55, DESK_Y + 0.25, DESK_Z - 0.6, 0.5)
    ;[['#f4a261', -0.1, 0.12], ['#7ecec5', 0.08, -0.1], ['#e88fa0', 0.02, 0.2]].forEach(([col, px, lean]) => {
      const pencil = part(new THREE.CylinderGeometry(0.035, 0.035, 0.9, 6), col, -0.55 + px, DESK_Y + 0.65, DESK_Z - 0.6, 0.6)
      pencil.rotation.z = lean
    })

    // desk lamp: it switches on when she arrives and lights the table
    const lampMat = stdMat('#f4a261', 0.45)
    const lamp = new THREE.Group()
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.46, 0.1, 20), lampMat)
    base.position.y = 0.05
    const arm1 = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.7, 8), lampMat)
    arm1.position.set(-0.22, 0.9, 0)
    arm1.rotation.z = 0.27
    const arm2 = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.5, 8), lampMat)
    arm2.position.set(0.12, 2.1, 0)
    arm2.rotation.z = -0.95
    const shade = new THREE.Mesh(new THREE.ConeGeometry(0.5, 0.62, 20, 1, true), new THREE.MeshStandardMaterial({ color: '#f4a261', roughness: 0.45, side: THREE.DoubleSide }))
    shade.position.set(0.85, 2.42, 0)
    shade.rotation.z = 0.55
    const bulbMat = new THREE.MeshBasicMaterial({ color: '#4a3a2c' })
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.2, 14, 10), bulbMat)
    bulb.position.set(0.99, 2.2, 0)
    const poolCanvas = document.createElement('canvas')
    poolCanvas.width = poolCanvas.height = 128
    const poolContext = poolCanvas.getContext('2d')
    const falloff = poolContext.createRadialGradient(64, 64, 0, 64, 64, 64)
    falloff.addColorStop(0, 'rgba(255, 219, 166, 0.72)')
    falloff.addColorStop(0.43, 'rgba(255, 193, 124, 0.30)')
    falloff.addColorStop(1, 'rgba(255, 193, 124, 0)')
    poolContext.fillStyle = falloff
    poolContext.fillRect(0, 0, 128, 128)
    const poolTexture = new THREE.CanvasTexture(poolCanvas)
    poolTexture.colorSpace = THREE.SRGBColorSpace
    const poolMat = new THREE.MeshBasicMaterial({
      map: poolTexture, transparent: true, opacity: 0, depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
    const pool = new THREE.Mesh(new THREE.PlaneGeometry(3.7, 2.1), poolMat)
    pool.rotation.x = -Math.PI / 2
    pool.position.set(-2.02, DESK_Y + 0.007, DESK_Z + 0.12)

    const light = new THREE.SpotLight('#ffd1a0', 0, 8, 0.61, 0.82, 2)
    light.position.copy(bulb.position)
    light.target.position.copy(pool.position)
    lamp.add(base, arm1, arm2, shade, bulb, light)
    lamp.position.set(-4.25, DESK_Y, DESK_Z + 0.25)
    lamp.scale.setScalar(0.8)
    const fill = new THREE.PointLight('#d8dcff', 0, 14, 2)
    fill.position.set(0.6, 5.1, -0.65)
    group.add(lamp, light.target, pool, fill)

    // Warm edge lights frame the board and help it read against the dusk background.
    const stripGeo = new THREE.PlaneGeometry(0.058, 2.7)
    const stripMat = new THREE.MeshBasicMaterial({ color: '#ffe2b9' })
    for (const side of [-1, 1]) {
      part(new THREE.BoxGeometry(0.13, 3.06, 0.1), '#a76c49', side * 4.93, BOARD_Y, BOARD_Z + 0.12)
      const strip = new THREE.Mesh(stripGeo, stripMat)
      strip.position.set(side * 4.93, BOARD_Y, BOARD_Z + 0.177)
      group.add(strip)
    }

    scene.add(group)
    let glow = 0
    let open = 0
    sceneryTick.push((dt, mx, now) => {
      group.visible = Math.abs(mx - cx) < L * 1.6
      const lit = 1 - smooth(L * 0.4, L * 0.67, Math.abs(mx - cx))
      glow += (lit - glow) * (1 - Math.exp(-dt * 4))
      light.intensity = group.visible ? glow * 23 : 0
      fill.intensity = group.visible ? glow * 20 : 0
      if (!group.visible) return
      poolMat.opacity = glow * 0.33
      bulbMat.color.set('#4a3a2c').lerp(tmp.set('#fff1cf'), glow)
      const near = Math.abs(mx - (cx + 0.75)) < 8.5 ? 1 : 0
      open += (near - open) * (1 - Math.exp(-dt * (still ? 50 : 3.2)))
      const mid = (swatches.length - 1) / 2
      swatches.forEach((pivot, k) => {
        // each chip trails the one before it, so the fan ripples open
        const lag = clamp(open * 1.6 - (k / swatches.length) * 0.6, 0, 1)
        const eased = lag * lag * (3 - 2 * lag)
        pivot.rotation.z = -(k - mid) * 0.27 * eased
      })
    })
  }

  ZONES.forEach((zone, zi) => {
    if (zone.scenery === 'studio') buildStudio(zone, zi)
    if (zone.scenery === 'skincare') buildSkincare(zone, zi)
    if (zone.scenery === 'bakery') buildBakery(zone, zi)
    if (zone.scenery === 'pasta') buildPasta(zone, zi)
    if (zone.scenery === 'bacsilog') buildBacsilog(zone, zi)
    if (zone.scenery === 'harvest') buildHarvest(zone, zi)
    if (zone.scenery === 'coins') buildCoins(zone, zi)
    if (zone.scenery === 'store') buildStore(zone, zi)
    if (zone.scenery === 'matrix') buildMatrix(zone, zi)
  })

  // ---- her toolkit: badges she collects on the way in, which then orbit her like power-ups ----
  const buildToolkit = () => {
    const n = tools.length
    if (!n) return
    const group = new THREE.Group()
    const TILE = 1.5 // badge size while it waits on the path
    const ORBIT_SCALE = 0.6 // and how much it shrinks once it is circling her
    const tileShape = new THREE.Shape()
    const half = 0.5
    const rad = 0.22
    tileShape.moveTo(-half + rad, -half)
    tileShape.lineTo(half - rad, -half)
    tileShape.quadraticCurveTo(half, -half, half, -half + rad)
    tileShape.lineTo(half, half - rad)
    tileShape.quadraticCurveTo(half, half, half - rad, half)
    tileShape.lineTo(-half + rad, half)
    tileShape.quadraticCurveTo(-half, half, -half, half - rad)
    tileShape.lineTo(-half, -half + rad)
    tileShape.quadraticCurveTo(-half, -half, -half + rad, -half)
    const tileGeo = new THREE.ExtrudeGeometry(tileShape, { depth: 0.08, bevelEnabled: false, curveSegments: 8 })
    tileGeo.translate(0, 0, -0.04)
    const tileMat = new THREE.MeshStandardMaterial({ color: '#fffaf0', roughness: 0.5, emissive: '#fffaf0', emissiveIntensity: 0.35 })
    const faceGeo = new THREE.PlaneGeometry(1, 1)

    const nameTexture = (t) => {
      const c = document.createElement('canvas')
      c.width = c.height = 256
      const g = c.getContext('2d')
      g.fillStyle = '#fffaf0'
      g.fillRect(0, 0, 256, 256)
      g.textAlign = 'center'
      g.textBaseline = 'middle'
      g.fillStyle = '#22263a'
      let size = 54
      g.font = `700 ${size}px Fredoka, system-ui, sans-serif`
      while (g.measureText(t.name).width > 216 && size > 22) {
        size -= 2
        g.font = `700 ${size}px Fredoka, system-ui, sans-serif`
      }
      g.fillText(t.name, 128, t.kind ? 116 : 128)
      if (t.kind) {
        g.fillStyle = '#e07b39'
        g.font = '600 24px Fredoka, system-ui, sans-serif'
        g.fillText(t.kind.toUpperCase(), 128, 168)
      }
      const tex = new THREE.CanvasTexture(c)
      tex.colorSpace = THREE.SRGBColorSpace
      tex.anisotropy = Math.min(8, maxAniso)
      return tex
    }

    // stations: spread along the first stretch of the path, ahead of her opening spot.
    // If the page has a lead-in scroll (scrollStart) they start back where she walks in from.
    const firstX = startAt() > 0 ? L / 2 - APPROACH + 2.5 : L / 2 + 2.4
    const lastX = startAt() > 0 ? L / 2 + 3 : L * 0.83
    const badges = tools.map((t, i) => {
      const badge = new THREE.Group()
      const tile = new THREE.Mesh(tileGeo, tileMat)
      const mat = new THREE.MeshBasicMaterial({ map: nameTexture(t) })
      const front = new THREE.Mesh(faceGeo, mat)
      front.position.z = 0.045
      const back = new THREE.Mesh(faceGeo, mat)
      back.position.z = -0.045
      back.rotation.y = Math.PI
      const setFace = (w, h) => {
        front.scale.set(w, h, 1)
        back.scale.set(w, h, 1)
      }
      setFace(0.86, 0.86)
      badge.add(tile, front, back)
      group.add(badge)
      if (t.logo) {
        // an official logo file, shown whole inside the tile; the name stays if it fails to load
        loader.load(t.logo, (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace
          tex.anisotropy = Math.min(8, maxAniso)
          const aspect = tex.image.width / tex.image.height || 1
          setFace(aspect >= 1 ? 0.72 : 0.72 * aspect, aspect >= 1 ? 0.72 / aspect : 0.72)
          mat.map = tex
          mat.transparent = true
          mat.needsUpdate = true
        })
      }
      return { badge, mat, t, x: n === 1 ? firstX : firstX + (i / (n - 1)) * (lastX - firstX), y: 2.5 + (i % 2) * 0.55 }
    })
    if (document.fonts && document.fonts.load) {
      document.fonts.load('700 54px Fredoka').then(() => {
        badges.forEach((b) => {
          if (b.t.logo && b.mat.transparent) return
          b.mat.map.dispose()
          b.mat.map = nameTexture(b.t)
        })
      })
    }
    scene.add(group)

    sceneryTick.push((dt, mx, now) => {
      // once she reaches the first client zone the badges sink into her and are gone
      const absorbed = smooth(L * 0.92, L * 1.12, mx)
      group.visible = absorbed < 1
      if (!group.visible) return
      const time = still ? 0 : now
      for (let i = 0; i < n; i++) {
        const b = badges[i]
        // 0 while it waits at its station, 1 once she has walked under it and picked it up
        const got = smooth(b.x - 0.4, b.x + 1.1, mx)
        const waitY = b.y + Math.sin(time / 700 + i * 1.7) * 0.12
        const angle = time / 1500 + (i / n) * Math.PI * 2
        const ring = 1.6 * (1 - absorbed)
        const ox = mx + Math.cos(angle) * ring
        const oy = maru.position.y + 1.3 + Math.sin(angle * 2 + i) * 0.22
        const oz = Math.sin(angle) * ring * 0.75
        b.badge.position.set(b.x + (ox - b.x) * got, waitY + (oy - waitY) * got, oz * got)
        // waiting badges turn slowly like pickups; collected ones face the camera so they stay readable
        b.badge.rotation.y = (pov ? -Math.PI / 2 : 0) + (1 - got) * Math.sin(time / 1100 + i) * 0.7 + got * (1 - got) * Math.PI * 4
        const scale = TILE * (1 - got * (1 - ORBIT_SCALE)) * (1 - absorbed)
        b.badge.scale.setScalar(Math.max(scale, 0.001))
      }
    })
  }
  buildToolkit()

  // ---- Maru, the soft cube ----
  const roundedBox = (s, r, seg) => {
    const g = new THREE.BoxGeometry(s, s, s, seg, seg, seg)
    const pos = g.attributes.position
    const nor = g.attributes.normal
    const h = s / 2 - r
    const v = new THREE.Vector3()
    const inner = new THREE.Vector3()
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i)
      inner.set(clamp(v.x, -h, h), clamp(v.y, -h, h), clamp(v.z, -h, h))
      v.sub(inner).normalize()
      nor.setXYZ(i, v.x, v.y, v.z)
      pos.setXYZ(i, inner.x + v.x * r, inner.y + v.y * r, inner.z + v.z * r)
    }
    return g
  }
  const S = 1.15
  const maru = new THREE.Group()
  const body = new THREE.Group()
  body.add(new THREE.Mesh(roundedBox(S, 0.3, 10), new THREE.MeshStandardMaterial({ color: '#fff7ec', roughness: 0.65, emissive: '#fff7ec', emissiveIntensity: 0.3 })))
  const eyeGeo = new THREE.SphereGeometry(0.075, 12, 10)
  const eyeMat = new THREE.MeshBasicMaterial({ color: '#22263a' })
  const eyes = [-0.2, 0.2].map((ex) => {
    const e = new THREE.Mesh(eyeGeo, eyeMat)
    e.position.set(ex, 0.03, S / 2 - 0.01)
    e.scale.z = 0.4
    body.add(e)
    return e
  })
  const blushMat = new THREE.MeshBasicMaterial({ color: '#f8b4c4' })
  ;[-0.36, 0.36].forEach((cx) => {
    const c = new THREE.Mesh(new THREE.CircleGeometry(0.085, 16), blushMat)
    c.position.set(cx, -0.15, S / 2 + 0.004)
    body.add(c)
  })

  // The bob follows the rounded head under the side-swept fringe.
  const hairMat = new THREE.MeshStandardMaterial({ color: '#17171f', roughness: 0.9, side: THREE.DoubleSide })
  const capGeo = roundedBox(S, 0.3, 10)
  {
    const pos = capGeo.attributes.position
    const idx = capGeo.index.array
    const cut = S * 0.2 - 0.001
    const keep = []
    for (let i = 0; i < idx.length; i += 3) {
      if (pos.getY(idx[i]) >= cut && pos.getY(idx[i + 1]) >= cut && pos.getY(idx[i + 2]) >= cut) {
        keep.push(idx[i], idx[i + 1], idx[i + 2])
      }
    }
    capGeo.setIndex(keep)

    // Keep the forehead open and lower the ends around the temples and nape.
    const hem = S * 0.2
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i)
      if (y < cut) continue
      const angle = Math.atan2(Math.abs(pos.getX(i)), pos.getZ(i))
      const side = clamp((angle - 0.6) / 0.9, 0, 1)
      const bobCoverage = side * side * (3 - 2 * side)
      const towardHem = clamp((S * 0.43 - y) / (S * 0.43 - hem), 0, 1)
      const bobLength = 0.36 + 0.045 * Math.sin(angle)
      pos.setY(i, y - bobLength * bobCoverage * towardHem ** 2)
    }
  }
  const cap = new THREE.Mesh(capGeo, hairMat)
  cap.scale.setScalar(1.045)
  body.add(cap)

  // The curved locks follow the face and meet the cap above the glasses.
  const hairScale = cap.scale.x
  const hairFlatEdge = (S / 2 - 0.3) * hairScale
  const hairRadius = 0.3 * hairScale
  const hairSurfaceZ = (x, y) => {
    const dx = Math.max(Math.abs(x) - hairFlatEdge, 0)
    const dy = Math.max(y - hairFlatEdge, 0)
    return hairFlatEdge + Math.sqrt(Math.max(hairRadius ** 2 - dx ** 2 - dy ** 2, 0))
  }
  const fringe = new THREE.Shape()
  fringe.moveTo(-0.53, 0.32)
  fringe.bezierCurveTo(-0.59, 0.22, -0.51, 0.016, -0.434, 0.008)
  fringe.bezierCurveTo(-0.46, 0.05, -0.427, 0.126, -0.396, 0.14)
  fringe.bezierCurveTo(-0.32, 0.116, -0.18, 0.143, -0.113, 0.168)
  fringe.bezierCurveTo(-0.034, 0.14, 0.101, 0.168, 0.185, 0.233)
  fringe.bezierCurveTo(0.223, 0.257, 0.25, 0.289, 0.273, 0.321)
  fringe.bezierCurveTo(0.31, 0.256, 0.345, 0.216, 0.427, 0.182)
  fringe.bezierCurveTo(0.48, 0.162, 0.491, 0.102, 0.478, 0.064)
  fringe.bezierCurveTo(0.55, 0.104, 0.565, 0.267, 0.51, 0.343)
  fringe.bezierCurveTo(0.405, 0.423, -0.405, 0.433, -0.53, 0.32)
  const fringeGeo = new THREE.ExtrudeGeometry(fringe, {
    depth: 0.016,
    bevelSize: 0.012,
    bevelThickness: 0.012,
    bevelSegments: 3,
    curveSegments: 12,
  })
  const fringeVertices = fringeGeo.attributes.position
  for (let i = 0; i < fringeVertices.count; i++) {
    const surface = hairSurfaceZ(fringeVertices.getX(i), fringeVertices.getY(i))
    fringeVertices.setZ(i, fringeVertices.getZ(i) + surface + 0.007)
  }
  fringeGeo.computeVertexNormals()
  body.add(new THREE.Mesh(fringeGeo, hairMat))

  const barrette = new THREE.Mesh(
    new THREE.SphereGeometry(1, 20, 12),
    new THREE.MeshStandardMaterial({ color: '#bd687f', roughness: 0.65 }),
  )
  barrette.scale.set(0.076, 0.025, 0.016)
  barrette.position.set(0.417, 0.273, hairSurfaceZ(0.417, 0.273) + 0.036)
  barrette.rotation.set(0, 0.4, 0.39)
  body.add(barrette)

  // The band sits on the hair while the crown drapes to Maru's left.
  const beret = new THREE.Group()
  const crownMat = new THREE.MeshStandardMaterial({ color: '#171720', roughness: 1 })
  const bandMat = new THREE.MeshStandardMaterial({ color: '#0c0c13', roughness: 1 })
  const crownProfile = [
    [0, 0], [0.45, 0], [0.53, 0.015], [0.62, 0.045],
    [0.66, 0.09], [0.65, 0.135], [0.59, 0.18], [0.48, 0.215],
    [0.32, 0.235], [0.16, 0.245], [0, 0.248],
  ].map(([radius, height]) => new THREE.Vector2(radius, height))
  const crownGeo = new THREE.LatheGeometry(crownProfile, 40)
  const crownVertices = crownGeo.attributes.position
  for (let i = 0; i < crownVertices.count; i++) {
    const height = crownVertices.getY(i)
    crownVertices.setX(i, crownVertices.getX(i) - height * 0.45)
  }
  // Apply the same shear's inverse transpose to keep the lathe seam smooth.
  const crownNormals = crownGeo.attributes.normal
  const normal = new THREE.Vector3()
  for (let i = 0; i < crownNormals.count; i++) {
    normal.fromBufferAttribute(crownNormals, i)
    normal.y += normal.x * 0.45
    normal.normalize()
    crownNormals.setXYZ(i, normal.x, normal.y, normal.z)
  }
  const crown = new THREE.Mesh(crownGeo, crownMat)
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.37, 0.18, 40), bandMat)
  band.position.y = -0.083
  const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.019, 0.031, 0.085, 12), crownMat)
  stalk.position.set(-0.12, 0.267, 0)
  stalk.rotation.z = 0.28
  beret.add(band, crown, stalk)
  beret.scale.set(1.12, 1, 1.08)
  beret.rotation.z = 0.23
  beret.position.set(-0.048, (S / 2) * hairScale + 0.032, 0)
  body.add(beret)

  // pink smile that ends in a little curl
  const mouthPts = [
    [-0.11, -0.175], [-0.06, -0.225], [0.01, -0.24], [0.07, -0.215],
    [0.102, -0.175], [0.088, -0.142], [0.06, -0.155], [0.068, -0.185],
  ].map(([mx, my]) => new THREE.Vector3(mx, my, 0))
  const mouth = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(mouthPts), 40, 0.013, 6, false),
    new THREE.MeshBasicMaterial({ color: '#e8749a' }),
  )
  mouth.position.z = S / 2 + 0.006
  mouth.scale.z = 0.5
  body.add(mouth)

  // Rounded rectangular rims with a short bridge.
  const frameMat = new THREE.MeshBasicMaterial({ color: '#22263a', side: THREE.DoubleSide })
  const roundedFramePath = (path, x, y, radius) => {
    path.moveTo(-x + radius, -y)
    path.lineTo(x - radius, -y)
    path.quadraticCurveTo(x, -y, x, -y + radius)
    path.lineTo(x, y - radius)
    path.quadraticCurveTo(x, y, x - radius, y)
    path.lineTo(-x + radius, y)
    path.quadraticCurveTo(-x, y, -x, y - radius)
    path.lineTo(-x, -y + radius)
    path.quadraticCurveTo(-x, -y, -x + radius, -y)
    path.closePath()
    return path
  }
  const lensX = 0.203
  const lensHalfWidth = 0.165
  const lensHalfHeight = 0.108
  const cornerRadius = 0.065
  const frameWidth = 0.012
  const rimShape = roundedFramePath(new THREE.Shape(), lensHalfWidth, lensHalfHeight, cornerRadius)
  rimShape.holes.push(roundedFramePath(
    new THREE.Path(), lensHalfWidth - frameWidth, lensHalfHeight - frameWidth, cornerRadius - frameWidth,
  ))
  const frameGeo = new THREE.ShapeGeometry(rimShape, 12)
  const glassesZ = S / 2 + 0.04
  const glassesY = 0.012
  const leftFrame = new THREE.Mesh(frameGeo, frameMat)
  leftFrame.position.set(-lensX, glassesY, glassesZ)
  const rightFrame = new THREE.Mesh(frameGeo, frameMat)
  rightFrame.position.set(lensX, glassesY, glassesZ)
  const bridge = new THREE.Mesh(new THREE.PlaneGeometry(2 * (lensX - lensHalfWidth) + frameWidth, frameWidth), frameMat)
  bridge.position.set(0, glassesY + 0.014, glassesZ)
  body.add(leftFrame, rightFrame, bridge)

  body.position.y = S / 2
  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.62, 24),
    new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.2, depthWrite: false }),
  )
  shadow.rotation.x = -Math.PI / 2
  shadow.position.y = 0.03
  maru.add(body, shadow)
  scene.add(maru)

  // ---- input ----
  const maxScroll = () => Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
  const ray = new THREE.Raycaster()
  const ndc = new THREE.Vector2()
  const pick = (e) => {
    const r = canvas.getBoundingClientRect()
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1)
    ray.setFromCamera(ndc, camera)
    if (!BEND) {
      const hit = ray.intersectObjects(clickable, false)[0]
      const b = hit && hit.object.userData.board
      return b && b.a > 0.6 ? b : null
    }
    // The bend only exists at draw time, so each board is tested with the ray shifted back by that
    // board's own sideways offset. The nearest hit wins.
    const oz = ray.ray.origin.z
    let best = null
    let bestDist = Infinity
    for (let i = 0; i < clickable.length; i++) {
      const b = clickable[i].userData.board
      if (!b || b.a <= 0.6) continue
      ray.ray.origin.z = oz - bendAt(b.g.position.x)
      const hit = ray.intersectObject(clickable[i], false)[0]
      if (hit && hit.distance < bestDist) {
        bestDist = hit.distance
        best = b
      }
    }
    ray.ray.origin.z = oz
    return best
  }
  const onClick = (e) => {
    const b = pick(e)
    if (b && onOpen) onOpen(b.zone, b.index)
  }
  let lastMove = 0
  const onMove = (e) => {
    const now = performance.now()
    if (now - lastMove < 60) return
    lastMove = now
    canvas.style.cursor = pick(e) ? 'pointer' : ''
  }
  canvas.addEventListener('click', onClick)
  canvas.addEventListener('pointermove', onMove)

  let portrait = false
  const resize = () => {
    const w = window.innerWidth
    const h = window.innerHeight
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    portrait = w / h < 0.85
    if (pov) camera.fov = portrait ? 66 : 52
    camera.updateProjectionMatrix()
  }
  window.addEventListener('resize', resize)
  resize()

  const still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // ---- loop ----
  let firstFrame = true
  let x = L / 2
  let camX = L / 2
  let facing = pov ? -Math.PI / 2 : 0.6
  const anchor = new THREE.Vector3()
  let lastBendScan = 0
  let phase = 0
  let bounceAmount = 0
  let lean = 0
  let blinkAt = 2
  let last = performance.now()
  let shownZone = -1
  let raf = 0
  const sky = new THREE.Color()

  const frame = (now) => {
    raf = requestAnimationFrame(frame)
    const dt = Math.min(0.05, (now - last) / 1000)
    if (BEND && now - lastBendScan > 1200) {
      lastBendScan = now
      bendScene()
    }
    last = now
    // While the lead-in scroll plays (the hero curtain rising) she is already walking:
    // she strolls in from APPROACH units back and reaches the first zone's centre as it ends.
    const lead = startAt()
    const walked = window.scrollY - lead
    const targetX =
      walked >= 0 || lead <= 0
        ? L / 2 + clamp(walked / Math.max(1, maxScroll() - lead), 0, 1) * (TOTAL - L)
        : L / 2 + (walked / lead) * APPROACH
    if (firstFrame) {
      firstFrame = false
      x = targetX
      camX = x + 1.2
    }
    const prev = x
    x += (targetX - x) * (1 - Math.exp(-dt * 6))
    const vel = (x - prev) / Math.max(dt, 0.001)
    const speed = Math.abs(vel)
    const effort = still ? 0 : smooth(0.1, 3.6, speed)
    bounceAmount += (effort - bounceAmount) * (1 - Math.exp(-dt * 10))
    if (bounceAmount > 0.003) {
      const stepsPerSecond = clamp(speed / 2.1, 0.85, 2.45)
      phase = (phase + dt * stepsPerSecond) % 1
    } else {
      phase = 0
    }

    // Spend a little longer on the ground, then lift and land with zero vertical speed.
    const flight = clamp((phase - 0.18) / 0.82, 0, 1)
    const arc = Math.sin(Math.PI * flight)
    const lift = arc ** 2 * bounceAmount * 0.52
    const contact = 1 - smooth(0.01, 0.22, Math.min(phase, 1 - phase))
    const stretch = smooth(0, 0.23, flight) * (1 - smooth(0.28, 0.77, flight))
    const idle = still ? 0 : Math.sin(now / 640) * 0.017 * (1 - bounceAmount)
    const heightScale = 1 + bounceAmount * (0.17 * stretch - 0.24 * contact) + idle
    const widthScale = 1 / Math.sqrt(heightScale)
    body.scale.set(widthScale, heightScale, widthScale)
    body.position.y = (S / 2) * heightScale + lift

    if (pov) {
      // tour guide: she faces the visitor while standing, and half turns to the road while walking
      const want = -Math.PI / 2 + (speed > 0.15 ? (vel > 0 ? 0.95 : -0.95) : 0)
      facing += (want - facing) * (1 - Math.exp(-dt * 6))
    } else if (speed > 0.15) {
      facing += ((vel > 0 ? 0.6 : -0.6) - facing) * (1 - Math.exp(-dt * 8))
    }
    const targetLean = still ? 0 : clamp(-vel * 0.01, -0.14, 0.14)
    lean += (targetLean - lean) * (1 - Math.exp(-dt * 11))
    body.rotation.y = facing
    body.rotation.z = lean
    maru.position.x = x
    let groundY = 0
    for (let i = 0; i < surfaces.length; i++) groundY = Math.max(groundY, surfaces[i](x))
    maru.position.y = groundY
    shadow.scale.setScalar(1 + contact * bounceAmount * 0.08 + lift * 0.3)
    shadow.material.opacity = 0.2 - lift * 0.14
    blinkAt -= dt
    const blink = blinkAt < 0.12 ? 0.15 : 1
    if (blinkAt < 0) blinkAt = 2 + Math.random() * 3
    eyes.forEach((e) => (e.scale.y = blink))

    // sky, fog and light follow her position
    palAt(x, 'sky', sky)
    scene.background.copy(sky)
    scene.fog.color.copy(sky)
    hemi.color.copy(sky).lerp(white, 0.6)
    palAt(x, 'ground', hemi.groundColor)
    const lum = sky.r * 0.3 + sky.g * 0.59 + sky.b * 0.11
    sun.intensity = 0.9 + lum * 0.9
    specks.material.opacity = 0.9 - lum * 0.5
    specks.position.y = Math.sin(now / 1800) * 0.25

    // boards: load when a zone is coming up, pop in when she is near
    for (let i = 0; i < boards.length; i++) {
      const b = boards[i]
      const ahead = b.g.position.x - x
      const d = Math.abs(ahead)
      if (!b.loaded && d < L * 1.9) loadBoard(b)
      // pov sees a long way down the path, and folds a board away once she has walked past it
      const near = pov ? ahead > -2.4 && ahead < 31 : d < NEAR
      b.a = clamp(b.a + (near ? dt / 0.55 : -dt / 0.3), -b.delay, 1)
      const a = clamp(b.a, 0, 1)
      b.g.visible = a > 0
      b.g.scale.setScalar(Math.max(0.001, (near ? backOut(a) : a) * b.size))
      if (b.g.visible) {
        // float, and turn to look at her as she walks past
        const bob = still ? 0 : Math.sin(now / 900 + b.phase) * 0.09
        b.panel.position.y = b.baseY + bob
        b.shadow.material.opacity = 0.14
        // turn toward whoever is looking: Maru in the side view, the camera in pov
        const eyeX = pov ? x - POV_BACK : x
        const bx = b.g.position.x
        let off = Math.atan2(eyeX - bx, -(b.g.position.z + bendAt(bx) - bendAt(eyeX))) - b.base
        off = Math.atan2(Math.sin(off), Math.cos(off))
        const want = b.base + clamp(off, -b.swing, b.swing)
        b.turn += (want - b.turn) * (1 - Math.exp(-dt * 5))
        b.panel.rotation.y = b.turn
      }
    }

    for (let i = 0; i < sceneryTick.length; i++) sceneryTick[i](dt, x, now)

    camX += (x + 1.2 - camX) * (1 - Math.exp(-dt * 4))
    if (pov) {
      // follow her down the middle of the path, a little above head height
      const mx = camX - 1.2
      const camAt = mx - (portrait ? POV_BACK + 3.4 : POV_BACK)
      camera.position.set(camAt, portrait ? 4.5 : 3.2, bendAt(camAt))
      camera.lookAt(mx + 6, 1.5, bendAt(mx + 6))
    } else {
      if (portrait) {
        camera.position.set(camX, 8.5, 22)
      } else {
        camera.position.set(camX, 5.8, 14)
      }
      camera.lookAt(camX, 1.9, -1.5)
    }
    if (onAnchor) {
      // where her head is on screen, so the page can pin a speech bubble above it
      camera.updateMatrixWorld()
      anchor.set(x, maru.position.y + body.position.y + S * 0.95, bendAt(x)).project(camera)
      onAnchor((anchor.x * 0.5 + 0.5) * window.innerWidth, (-anchor.y * 0.5 + 0.5) * window.innerHeight)
    }

    const zi = clamp(Math.floor(x / L), 0, N - 1)
    if (zi !== shownZone) {
      shownZone = zi
      if (onZone) onZone(zi)
    }
    renderer.render(scene, camera)
  }
  bendScene()
  raf = requestAnimationFrame(frame)

  return {
    goTo(i, smoothScroll = true) {
      window.scrollTo({ top: startAt() + (i / (N - 1)) * (maxScroll() - startAt()), behavior: smoothScroll ? 'smooth' : 'auto' })
    },
    dispose() {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('click', onClick)
      canvas.removeEventListener('pointermove', onMove)
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose()
        const mats = Array.isArray(o.material) ? o.material : o.material ? [o.material] : []
        mats.forEach((m) => {
          if (m.map) m.map.dispose()
          m.dispose()
        })
      })
      renderer.dispose()
    },
  }
}
