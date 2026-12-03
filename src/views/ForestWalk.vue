<script setup>
import { ref, computed, onMounted, onBeforeUnmount, watch } from 'vue'
import { createWalk } from '../walk/scene.js'
import { zones, tools, EMAIL, BEHANCE } from '../walk/zones.js'
import PortfolioHero from '../components/PortfolioHero.vue'

const canvas = ref(null)
// 'pov' walks the path behind Maru like an exhibit; add ?view=side to the address for the side view
const view = new URLSearchParams(window.location.search).get('view') === 'side' ? 'side' : 'pov'
const bubble = ref(null) // her speech bubble, moved every frame without going through Vue
const placeBubble = (sx, sy) => {
  const el = bubble.value
  if (!el) return
  const half = el.offsetWidth / 2 + 12
  const left = Math.min(Math.max(sx, half), window.innerWidth - half)
  el.style.transform = `translate(${left}px, ${Math.max(sy, el.offsetHeight + 70)}px) translate(-50%, -100%)`
}
const zoneIndex = ref(0)
const atStart = ref(true)
const lightbox = ref(null) // { zone, index }
let walk = null

const zone = computed(() => zones[zoneIndex.value])
const count = computed(() => `${String(zoneIndex.value + 1).padStart(2, '0')} / ${zones.length}`)
const openWork = computed(() => (lightbox.value ? zones[lightbox.value.zone].works[lightbox.value.index] : null))
const openZone = computed(() => (lightbox.value ? zones[lightbox.value.zone] : null))

const step = (dir) => {
  const lb = lightbox.value
  if (!lb) return
  const n = zones[lb.zone].works.length
  lightbox.value = { zone: lb.zone, index: (lb.index + dir + n) % n }
}
const close = () => (lightbox.value = null)

// The hero hangs over the stage like a curtain. It is not tied to the scroll position:
// the first scroll, swipe or key press raises it with a CSS transition, and the page itself
// stays at the very top while it moves, so Maru waits at her opening spot until it is up.
const CURTAIN_MS = 1500
const curtainOpen = ref(false)
const lifting = ref(false) // true while the curtain is travelling, in either direction
let liftTimer = 0
const settle = () => {
  clearTimeout(liftTimer)
  lifting.value = false
}
const travel = (open) => {
  if (curtainOpen.value === open || lifting.value) return
  curtainOpen.value = open
  lifting.value = true
  clearTimeout(liftTimer)
  liftTimer = setTimeout(settle, CURTAIN_MS + 120) // fallback if transitionend never fires
}
const openCurtain = () => travel(true)
const closeCurtain = () => {
  if (window.scrollY <= 1 && !lightbox.value) travel(false)
}
// the page cannot be scrolled by wheel, swipe or keys until the curtain is fully up
const stageHidden = () => !curtainOpen.value || lifting.value

const onScroll = () => {
  atStart.value = window.scrollY < 20
  // scrolled some other way (dragging the scrollbar, a restored position): just raise it
  if (!curtainOpen.value && window.scrollY > 2) openCurtain()
}
const onWheel = (e) => {
  if (stageHidden()) {
    if (e.cancelable) e.preventDefault()
    if (e.deltaY > 0) openCurtain()
  } else if (e.deltaY < -4) {
    closeCurtain()
  }
}
let touchY = 0
const onTouchStart = (e) => (touchY = e.touches[0].clientY)
const onTouchMove = (e) => {
  const pulled = touchY - e.touches[0].clientY // positive when swiping up, which scrolls down
  if (stageHidden()) {
    if (e.cancelable) e.preventDefault()
    if (pulled > 14) openCurtain()
  } else if (pulled < -48) {
    closeCurtain()
  }
}
const DOWN_KEYS = ['ArrowDown', 'PageDown', 'End', ' ']
const UP_KEYS = ['ArrowUp', 'PageUp', 'Home']
const onCurtainKey = (e) => {
  if (lightbox.value) return
  const onControl = e.target instanceof Element && e.target.closest('a, button, input, textarea')
  if (stageHidden()) {
    if (DOWN_KEYS.includes(e.key) && !(onControl && e.key === ' ')) {
      e.preventDefault()
      openCurtain()
    } else if (UP_KEYS.includes(e.key)) {
      e.preventDefault()
    }
  } else if (UP_KEYS.includes(e.key)) {
    closeCurtain()
  }
}
const onHeroGo = (where) => {
  if (!walk) return
  openCurtain()
  if (where === 'start') return
  const about = zones.findIndex((z) => z.kicker === 'About')
  walk.goTo({ work: 1, about: about < 0 ? 0 : about, contact: zones.length - 1 }[where] ?? 0)
}
const goToZone = (i) => walk && walk.goTo(i)
const onKey = (e) => {
  if (!lightbox.value) return
  if (e.key === 'Escape') close()
  if (e.key === 'ArrowRight') step(1)
  if (e.key === 'ArrowLeft') step(-1)
}
watch(lightbox, (v) => (document.body.style.overflow = v ? 'hidden' : ''))

// Load the font with a plain link tag so a blocked font request can never stop the page from rendering
const FONT_URL = 'https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&display=swap'
const loadFont = () => {
  if (document.querySelector(`link[href="${FONT_URL}"]`)) return
  const link = document.createElement('link')
  link.rel = 'stylesheet'
  link.href = FONT_URL
  document.head.appendChild(link)
}

onMounted(() => {
  loadFont()
  walk = createWalk(canvas.value, zones, {
    onZone: (i) => (zoneIndex.value = i),
    onOpen: (z, i) => (lightbox.value = { zone: z, index: i }),
    tools,
    view,
    onAnchor: view === 'pov' ? placeBubble : undefined,
  })
  // a reload that restores a scroll position part-way down the walk starts with the curtain up
  if (window.scrollY > 2) curtainOpen.value = true
  onScroll()
  // stop the browser's pull-to-refresh from firing when the hero is swiped back down
  document.documentElement.style.overscrollBehaviorY = 'contain'
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('wheel', onWheel, { passive: false })
  window.addEventListener('touchstart', onTouchStart, { passive: true })
  window.addEventListener('touchmove', onTouchMove, { passive: false })
  window.addEventListener('keydown', onCurtainKey)
  window.addEventListener('keydown', onKey)
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('wheel', onWheel)
  window.removeEventListener('touchstart', onTouchStart)
  window.removeEventListener('touchmove', onTouchMove)
  window.removeEventListener('keydown', onCurtainKey)
  clearTimeout(liftTimer)
  document.documentElement.style.overscrollBehaviorY = ''
  window.removeEventListener('keydown', onKey)
  document.body.style.overflow = ''
  if (walk) walk.dispose()
})
</script>

<template>
  <div class="walk" :style="{ '--accent': zone.accent, '--sky': zone.sky }">
    <div class="track" :style="{ height: zones.length * 110 + 'vh' }"></div>
    <canvas ref="canvas" class="scene"></canvas>
    <div class="vignette"></div>

    <header class="top">
      <div class="pill">mary<b>rudica</b></div>
      <div class="top-right">
        <router-link class="pill link" to="/classic">Classic view</router-link>
        <div class="pill count">{{ count }}</div>
      </div>
    </header>

    <Transition name="card" mode="out-in">
      <section class="card" :key="zoneIndex">
        <div class="kicker">{{ zone.kicker }}</div>
        <h1>{{ zone.name }}</h1>
        <div class="tags">{{ zone.tags }}</div>
        <p v-if="zone.blurb">{{ zone.blurb }}</p>
        <p v-if="zone.works.length" class="tip">Tap a board to see it up close.</p>
        <div v-if="zone.contact" class="actions">
          <a class="btn solid" :href="`mailto:${EMAIL}`">Send an email</a>
          <a class="btn" :href="BEHANCE" target="_blank" rel="noopener">Behance</a>
          <div class="email">{{ EMAIL }}</div>
        </div>
      </section>
    </Transition>

    <nav class="dots" aria-label="Sections">
      <button
        v-for="(z, i) in zones"
        :key="z.name"
        :class="{ on: i === zoneIndex }"
        :aria-label="z.name"
        :title="z.name"
        @click="goToZone(i)"
      ></button>
    </nav>

    <div class="hint" :class="{ gone: !atStart || stageHidden() }">scroll to walk ↓</div>

    <div
      v-if="view === 'pov'"
      ref="bubble"
      class="bubble"
      :class="{ show: zone.say && !atStart && !stageHidden() }"
      aria-live="polite"
    >
      <Transition name="say" mode="out-in">
        <span :key="zoneIndex">{{ zone.say }}</span>
      </Transition>
    </div>

    <div
      class="curtain"
      :class="{ open: curtainOpen, raised: curtainOpen && !lifting }"
      :style="{ '--curtain-ms': CURTAIN_MS + 'ms' }"
      :aria-hidden="curtainOpen"
      @transitionend.self="settle"
    >
      <PortfolioHero @go="onHeroGo" />
      <div class="hem"></div>
    </div>

    <Transition name="fade">
      <div v-if="openWork" class="lightbox" @click.self="close">
        <button class="x" aria-label="Close" @click="close">×</button>
        <button v-if="openZone.works.length > 1" class="nav prev" aria-label="Previous" @click="step(-1)">‹</button>
        <figure>
          <img :src="openWork.src" :alt="openWork.title" :key="openWork.src" />
          <figcaption>
            <span>
              <strong>{{ openWork.title }}</strong>
              <em>{{ openZone.name }}</em>
            </span>
            <a v-if="openWork.link" class="btn solid" :href="openWork.link" target="_blank" rel="noopener">Visit site</a>
          </figcaption>
        </figure>
        <button v-if="openZone.works.length > 1" class="nav next" aria-label="Next" @click="step(1)">›</button>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.walk {
  --ink: #22263a;
  font-family: 'Fredoka', system-ui, sans-serif;
  color: var(--ink);
  background: var(--sky);
}
.track { width: 1px; }
.scene { position: fixed; inset: 0; width: 100%; height: 100%; display: block; z-index: 0; }
.vignette {
  position: fixed; inset: 0; z-index: 1; pointer-events: none;
  background: radial-gradient(ellipse at 50% 55%, rgba(0, 0, 0, 0) 45%, rgba(10, 12, 30, 0.42) 100%);
}
.top {
  position: fixed; top: 16px; left: 16px; right: 16px; z-index: 3;
  display: flex; justify-content: space-between; align-items: center; pointer-events: none;
}
.top-right { display: flex; gap: 8px; }
.pill {
  background: rgba(255, 255, 255, 0.92); border-radius: 999px; padding: 8px 16px;
  font-weight: 600; font-size: 15px; box-shadow: 0 4px 18px rgba(0, 0, 0, 0.12);
}
.pill b { color: var(--accent); font-weight: 700; transition: color 0.5s; }
.pill.link { pointer-events: auto; color: var(--ink); text-decoration: none; font-weight: 500; }
.pill.link:hover { background: #fff; }
.count { font-variant-numeric: tabular-nums; font-weight: 500; }

.card {
  position: fixed; left: 20px; bottom: 24px; z-index: 3;
  max-width: min(420px, calc(100vw - 76px));
  background: rgba(255, 255, 255, 0.94); border-radius: 22px; padding: 18px 22px 20px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.18); border-bottom: 6px solid var(--accent);
}
.card-enter-active, .card-leave-active { transition: opacity 0.2s, transform 0.2s; }
.card-enter-from, .card-leave-to { opacity: 0; transform: translateY(10px); }
.kicker { font-size: 12px; letter-spacing: 0.14em; text-transform: uppercase; font-weight: 600; opacity: 0.55; margin-bottom: 4px; }
.card h1 { margin: 0; font-size: clamp(24px, 4.4vw, 34px); line-height: 1.08; font-weight: 700; text-wrap: balance; }
.tags { margin-top: 8px; font-size: 14px; font-weight: 500; opacity: 0.75; }
.card p { margin: 10px 0 0; font-size: 15px; line-height: 1.45; }
.card .tip { font-size: 13px; opacity: 0.55; }
.actions { margin-top: 14px; display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
.email { flex-basis: 100%; font-size: 13px; opacity: 0.7; user-select: all; }
.btn {
  display: inline-block; padding: 9px 18px; border-radius: 999px; font: inherit; font-weight: 600; font-size: 14px;
  text-decoration: none; color: var(--ink); border: 2px solid var(--ink); background: transparent; cursor: pointer;
}
.btn.solid { background: var(--ink); color: #fff; }

.dots { position: fixed; right: 14px; top: 50%; transform: translateY(-50%); z-index: 3; display: flex; flex-direction: column; gap: 9px; }
.dots button {
  width: 12px; height: 12px; padding: 0; border-radius: 50%; cursor: pointer;
  border: 2px solid rgba(255, 255, 255, 0.95); background: rgba(255, 255, 255, 0.25);
  transition: transform 0.2s, background 0.2s;
}
.dots button.on { background: #fff; transform: scale(1.35); }
.dots button:focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }

.hint {
  position: fixed; left: 50%; bottom: 26px; transform: translateX(-50%); z-index: 3; pointer-events: none;
  color: #fff; font-weight: 600; font-size: 14px; letter-spacing: 0.04em; text-shadow: 0 2px 10px rgba(0, 0, 0, 0.35);
  transition: opacity 0.4s; animation: bob 1.6s ease-in-out infinite;
}
.hint.gone { opacity: 0; }
@keyframes bob { 50% { transform: translate(-50%, 6px); } }

/* Maru's speech bubble in the pov view, pinned above her head by the scene */
.bubble {
  position: fixed; left: 0; top: 0; z-index: 3; pointer-events: none;
  width: max-content; max-width: min(320px, calc(100vw - 40px));
  background: #fff; color: var(--ink); border-radius: 20px; padding: 12px 18px;
  font-size: 16px; font-weight: 500; line-height: 1.35; text-align: center; text-wrap: balance;
  box-shadow: 0 8px 28px rgba(10, 12, 30, 0.22);
  opacity: 0; transition: opacity 0.3s; will-change: transform;
}
.bubble.show { opacity: 1; }
.bubble::after {
  content: ''; position: absolute; left: 50%; top: 100%; margin-left: -9px;
  border: 9px solid transparent; border-top-color: #fff; border-bottom-width: 0;
}
.say-enter-active, .say-leave-active { transition: opacity 0.18s; }
.say-enter-from, .say-leave-to { opacity: 0; }

/* the hero hangs over the stage and slides up as you scroll */
.curtain {
  position: fixed; inset: 0; z-index: 8; will-change: transform;
  filter: drop-shadow(0 18px 26px rgba(10, 12, 30, 0.45));
  transform: translateY(0);
  transition: transform var(--curtain-ms, 1500ms) cubic-bezier(0.65, 0, 0.35, 1);
}
.curtain.open { transform: translateY(-106%); }
.curtain.raised { visibility: hidden; pointer-events: none; }
.hem {
  position: absolute; left: 0; right: 0; top: 100%; height: 30px; margin-top: -1px;
  background: radial-gradient(circle at 30px 0, #5b7fc4 29px, transparent 30px) repeat-x;
  background-size: 60px 30px;
}

.lightbox {
  position: fixed; inset: 0; z-index: 10; background: rgba(16, 18, 34, 0.86);
  display: flex; align-items: center; justify-content: center; gap: 8px; padding: 56px 12px 20px;
}
.lightbox figure { margin: 0; display: flex; flex-direction: column; gap: 12px; min-width: 0; align-items: center; }
.lightbox img { max-width: min(86vw, 1000px); max-height: 74vh; border-radius: 12px; border: 6px solid #fff; background: #fff; display: block; }
.lightbox figcaption { color: #fff; display: flex; gap: 16px; align-items: center; justify-content: space-between; width: 100%; }
.lightbox strong { display: block; font-size: 18px; font-weight: 600; }
.lightbox em { font-style: normal; font-size: 14px; opacity: 0.7; }
.lightbox .btn.solid { background: #fff; color: var(--ink); border-color: #fff; white-space: nowrap; }
.lightbox .x, .lightbox .nav {
  border: 0; background: rgba(255, 255, 255, 0.14); color: #fff; cursor: pointer; border-radius: 50%;
  width: 44px; height: 44px; font-size: 26px; line-height: 1; flex: none;
}
.lightbox .x { position: absolute; top: 12px; right: 12px; }
.lightbox .x:hover, .lightbox .nav:hover { background: rgba(255, 255, 255, 0.28); }
.fade-enter-active, .fade-leave-active { transition: opacity 0.2s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

@media (max-width: 720px) {
  .hint { bottom: auto; top: 70px; }
  .count { display: none; }
  .lightbox .nav { position: absolute; bottom: 16px; }
  .lightbox .prev { left: 16px; }
  .lightbox .next { right: 16px; }
  .lightbox { padding-bottom: 76px; }
}
@media (prefers-reduced-motion: reduce) {
  .curtain { transition-duration: 1ms; }
  .hint { animation: none; }
}
</style>
