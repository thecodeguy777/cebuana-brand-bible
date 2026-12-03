// Content for the forest walk. One entry per zone, in walking order.
// Colors: sky (also fog), ground, leaf (trees and board backing), accent (bushes and UI).
// `say` is what Maru tells the visitor in that zone (shown in her speech bubble in the pov view).
// Optional `scenery` adds themed props to a zone: 'store', 'skincare', 'bakery', 'bacsilog',
// 'pasta', 'harvest', 'coins', 'matrix' or 'studio' (built in scene.js).
// To add a client: copy a block, drop the images in public/projects/<dir>, list them in `works`.

const work = (dir, file, title) => ({
  src: `${import.meta.env.BASE_URL}projects/${dir}/${encodeURIComponent(file)}`,
  // small copy shown on the boards; the full image only loads when a board is opened
  thumb: `${import.meta.env.BASE_URL}projects/thumbs/${dir}/${encodeURIComponent(file.replace(/\.\w+$/, '.jpg'))}`,
  title,
})

export const zones = [
  {
    kicker: 'Hello',
    name: 'Maru',
    say: "Hi, I'm Maru! Walk with me and I'll show you what I've made.",
    tags: 'Design Specialist',
    blurb: 'Creating playful, eye-catching designs for brands that want to stand out.',
    sky: '#5b7fc4', ground: '#4f72b8', leaf: '#7ecec5', accent: '#f4a261',
    works: [],
  },
  {
    kicker: 'Client',
    name: 'Lawson PH',
    say: 'First stop, Lawson PH. I made food posters and social posts for their stores.',
    tags: 'F&B • Retail • Social Media',
    sky: '#dcebfa', ground: '#9cc3e8', leaf: '#0068b7', accent: '#0068b7',
    // scenery: a small store with a giant pylon sign. signImage can point to a logo file in /public.
    scenery: 'store', signText: 'LAWSON PH', signImage: null,
    works: [
      work('lawson', '[48]-Sicilian-Salad-Poster.jpg', 'Sicilian Salad Poster'),
      work('lawson', 'A4-Orange-Chicken.jpg', 'Orange Chicken'),
      work('lawson', 'Avocado-Cookie-1.jpg', 'Avocado Cookie'),
      work('lawson', 'Banoffee-2.jpg', 'Banoffee'),
      work('lawson', 'Chicken-BBQ.jpg', 'Chicken BBQ'),
      work('lawson', 'Choco-Hazelnut-Muragotto-4.jpg', 'Choco Hazelnut Muragotto'),
    ],
  },
  {
    kicker: 'Client',
    name: 'Torrent Cosmeceuticals',
    say: 'For Torrent Cosmeceuticals I worked on branding, packaging and social media.',
    tags: 'Branding • Packaging • Social Media',
    sky: '#e1f4ec', ground: '#8fd0b6', leaf: '#2d5f4a', accent: '#4a9a7c',
    scenery: 'skincare',
    works: [
      work('torrent', 'Ahaglow---capture-that-natural-glow.jpg', 'Ahaglow: Capture That Natural Glow'),
      work('torrent', 'choose-your-protector.jpg', 'Choose Your Protector'),
      work('torrent', 'claw-machine1.jpg', 'Claw Machine'),
      work('torrent', 'dewsoft-timeless-beauty-op01.jpg', 'Dewsoft: Timeless Beauty'),
      work('torrent', 'Torrent---Skincare-Bingo.jpg', 'Skincare Bingo'),
      work('torrent', 'torrent-christmas.jpg', 'Torrent Christmas'),
    ],
  },
  {
    kicker: 'Client',
    name: 'IDIM DIY Bakery',
    say: 'Menus and social posts for IDIM DIY Bakery. Yes, the volcano cake is one of mine.',
    tags: 'F&B • Menu Design • Social Media',
    sky: '#e1f1f4', ground: '#f5dfba', leaf: '#d98067', accent: '#c75445',
    scenery: 'bakery',
    works: [
      work('idim', '(00101) IDIM-do-you-dip-your-cookies.jpg', 'Do You Dip Your Cookies'),
      work('idim', '(00103) IDIM-we-got-featured.jpg', 'We Got Featured'),
      work('idim', 'IDIM-Aug-Cover-Photo.jpg', 'August Cover Photo'),
      work('idim', 'Make-this-Volcano-cake-A4.jpg', 'Make This Volcano Cake'),
      work('idim', 'VIP-day-op02.jpg', 'VIP Day'),
      work('idim', 'you-make-my-cheese-tart-melt-op03.jpg', 'You Make My Cheese Tart Melt'),
    ],
  },
  {
    kicker: 'Client',
    name: "Ate Rica's Bacsilog",
    say: "For Ate Rica's Bacsilog I designed the cups, the menu and their handbook.",
    tags: 'Packaging • Corporate • Print',
    sky: '#fef2f2', ground: '#eeb0b6', leaf: '#c41e3a', accent: '#c41e3a',
    scenery: 'bacsilog', cupLogo: `${import.meta.env.BASE_URL}projects/bacsilog/logo.png`,
    works: [
      work('bacsilog', 'baconatomy.jpg', 'Baconatomy'),
      work('bacsilog', 'cup-3.jpg', 'Cup Design'),
      work('bacsilog', 'handbook.jpg', 'Handbook'),
      work('bacsilog', 'menu.jpg', 'Menu'),
      work('bacsilog', 'promo-1.jpg', 'Promo 1'),
      work('bacsilog', 'promo-2.jpg', 'Promo 2'),
    ],
  },
  {
    kicker: 'Client',
    name: 'Sunshine',
    say: 'Sunshine was campaigns and mascot design.',
    tags: 'FMCG • Campaign • Mascot Design',
    sky: '#fffbeb', ground: '#ffdca6', leaf: '#ff914d', accent: '#ff914d',
    scenery: 'pasta',
    works: [
      work('sunshine', 'always-thinking-about-you.jpg', 'Always Thinking About You'),
      work('sunshine', 'family-meal-plan.jpg', 'Family Meal Plan'),
      work('sunshine', 'SUNSHINE-balagtasan.jpg', 'Balagtasan'),
      work('sunshine', 'Sunshine-Christmas-Greeting-Card-op03.jpg', 'Christmas Greeting Card'),
      work('sunshine', 'SUNSHINE-Pastaym-pang-mommies.jpg', 'Pastaym Pang Mommies'),
      work('sunshine', 'tatay-ko-hero-ko.jpg', 'Tatay Ko, Hero Ko'),
    ],
  },
  {
    kicker: 'Client',
    name: 'Australia Harvest',
    say: 'Lifestyle and fitness campaigns for Australia Harvest.',
    tags: 'FMCG • Lifestyle • Fitness',
    sky: '#fdf8f3', ground: '#dfbd9a', leaf: '#8b4513', accent: '#d2691e',
    scenery: 'harvest',
    works: [
      work('harvest', 'best-in-health-best-in-taste.jpg', 'Best in Health, Best in Taste'),
      work('harvest', 'choose-your-toppings.jpg', 'Choose Your Toppings'),
      work('harvest', 'earth-hour.jpg', 'Earth Hour'),
      work('harvest', 'gym-locker.jpg', 'Gym Locker'),
      work('harvest', 'my-workout-buddy.jpg', 'My Workout Buddy'),
      work('harvest', 'Oats-for-bfast.jpg', 'Oats for Breakfast'),
    ],
  },
  {
    kicker: 'Client',
    name: 'Cebuana Lhuillier',
    say: 'Campaigns and social media for Cebuana Lhuillier.',
    tags: 'Banking • Campaign • Social Media',
    sky: '#fff5e6', ground: '#6f93bd', leaf: '#e94b35', accent: '#ffd700', deep: '#003366',
    scenery: 'coins',
    works: [
      work('cebuana', 'atram.jpg', 'ATRAM'),
      work('cebuana', 'cebyahemazing.jpg', 'Cebyahemazing'),
      work('cebuana', 'instant-grat.jpg', 'Instant Grat'),
      work('cebuana', 'ipon-moves-1.jpg', 'Ipon Moves 1'),
      work('cebuana', 'ipon-moves-2.jpg', 'Ipon Moves 2'),
      work('cebuana', 'ipon-moves-3.jpg', 'Ipon Moves 3'),
    ],
  },
  {
    kicker: 'Websites',
    name: 'Web Design',
    say: 'I design websites too. Tap any of these to visit the real thing.',
    tags: 'Landing pages and sites that convert visitors into customers',
    sky: '#020806', ground: '#04160c', leaf: '#0c7a40', accent: '#39ff88',
    scenery: 'matrix',
    works: [
      { ...work('websites', 'secretrecipe.png', 'Secret Recipe PH'), link: 'https://www.secretrecipeph.com/' },
      { ...work('websites', 'elpolloloco.png', 'El Pollo Loco PH'), link: 'https://www.elpolloloco.ph/' },
      { ...work('websites', 'datafil.png', 'Datafil'), link: 'https://datafil.netlify.app/' },
      { ...work('websites', 'mikesteel.jpg', 'Mike Steel Construction'), link: 'https://mikesteel.com.ph/' },
      { ...work('websites', 'buzzyteam.jpg', 'BuzzyTeam'), link: 'https://buzzyteam.com/' },
    ],
  },
  {
    kicker: 'About',
    name: 'Mary Rudica',
    say: 'This is my studio. Nine years in, with 15+ brands and 50+ projects behind me.',
    tags: 'Design Specialist • Philippines',
    blurb:
      'Vibrant, playful designs for F&B marketing, packaging, and social media. Illustrator, Photoshop, InDesign, Figma.',
    sky: '#30334c', ground: '#42405a', leaf: '#ad7b77', accent: '#f4a261',
    // studio scenery pins these three stats to the board behind the desk
    scenery: 'studio',
    stats: [
      ['15+', 'Brands'],
      ['50+', 'Projects'],
      ['9', 'Years'],
    ],
    works: [],
  },
  {
    kicker: 'Contact',
    name: "Let's talk",
    say: "That's the tour! Have a project in mind? I'd love to hear about it.",
    tags: 'Available for freelance and full-time',
    blurb: "Have a project in mind? I'd love to hear about it.",
    sky: '#5b7fc4', ground: '#4f72b8', leaf: '#7ecec5', accent: '#f4a261',
    contact: true,
    works: [],
  },
]

// Her toolkit: the badges Maru collects on her way in, before the first client zone.
// `logo` is optional: put the brand's official logo file in public/tools and name it here,
// for example logo: 'photoshop.png'. Without a logo the badge shows the name in plain type.
const tool = (name, kind, logo = null) => ({
  name,
  kind,
  logo: logo && `${import.meta.env.BASE_URL}tools/${encodeURIComponent(logo)}`,
})
export const tools = [
  tool('Illustrator', 'Design'),
  tool('Photoshop', 'Design'),
  tool('InDesign', 'Design'),
  tool('Figma', 'Design'),
  tool('Canva', 'Design'),
]

export const EMAIL = 'maryrudica.freelance@gmail.com'
export const BEHANCE = 'https://behance.net/maryrudica'
