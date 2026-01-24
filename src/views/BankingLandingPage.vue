<template>
  <div class="min-h-screen bg-[#5B7FC4] overflow-x-hidden">
    <!-- Floating Navigation -->
    <nav class="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 py-4">
      <div class="max-w-7xl mx-auto flex items-center justify-between">
        <!-- Logo -->
        <a href="#" class="text-white font-bold text-xl tracking-tight">
          <span class="text-white">mary</span><span class="text-[#7ECEC5]">rudica</span>
        </a>

        <!-- Nav Links - Desktop -->
        <div class="hidden md:flex items-center gap-8">
          <a href="#work" class="text-white/80 hover:text-white text-sm font-medium transition-colors">Work</a>
          <a href="#about" class="text-white/80 hover:text-white text-sm font-medium transition-colors">About</a>
          <a href="#contact" class="text-white/80 hover:text-white text-sm font-medium transition-colors">Contact</a>
        </div>

        <!-- CTA -->
        <a href="#contact" class="btn btn-sm bg-white text-[#5B7FC4] border-0 rounded-full px-5 hover:bg-white/90">
          Hire Me
        </a>
      </div>
    </nav>

    <!-- Hero Section -->
    <section class="min-h-screen flex items-center justify-center px-4 sm:px-6 pt-20 pb-12 relative">
      <!-- Decorative Design Elements -->
      <div class="absolute inset-0 overflow-hidden pointer-events-none">
        <!-- Selection box - top left -->
        <svg class="absolute top-[15%] left-[10%] w-40 h-32 text-[#F4A261] opacity-60" viewBox="0 0 160 128">
          <rect x="4" y="4" width="152" height="120" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="8 4"/>
          <!-- Corner handles -->
          <rect x="0" y="0" width="8" height="8" fill="currentColor"/>
          <rect x="152" y="0" width="8" height="8" fill="currentColor"/>
          <rect x="0" y="120" width="8" height="8" fill="currentColor"/>
          <rect x="152" y="120" width="8" height="8" fill="currentColor"/>
        </svg>

        <!-- Bezier curve decoration -->
        <svg class="absolute top-[20%] right-[15%] w-48 h-48 floating-slow" viewBox="0 0 100 100">
          <path d="M10,80 Q10,10 50,50 T90,20" fill="none" stroke="#F4A261" stroke-width="3" stroke-linecap="round"/>
          <!-- Bezier handles -->
          <circle cx="10" cy="10" r="4" fill="#F4A261"/>
          <circle cx="90" cy="20" r="4" fill="#F4A261"/>
          <line x1="10" y1="80" x2="10" y2="10" stroke="#F4A261" stroke-width="1" stroke-dasharray="4 2"/>
          <line x1="50" y1="50" x2="90" y2="20" stroke="#F4A261" stroke-width="1" stroke-dasharray="4 2"/>
        </svg>

        <!-- Selection box - bottom right -->
        <svg class="absolute bottom-[20%] right-[8%] w-32 h-40 text-[#F4A261] opacity-50" viewBox="0 0 128 160">
          <rect x="4" y="4" width="120" height="152" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="8 4"/>
          <rect x="0" y="0" width="8" height="8" fill="currentColor"/>
          <rect x="120" y="0" width="8" height="8" fill="currentColor"/>
          <rect x="0" y="152" width="8" height="8" fill="currentColor"/>
          <rect x="120" y="152" width="8" height="8" fill="currentColor"/>
        </svg>

        <!-- CMYK values decoration -->
        <div class="absolute bottom-[30%] left-[5%] text-white/30 text-xs font-mono hidden lg:block">
          <div>C: 25%</div>
          <div>M: 15%</div>
          <div>Y: 60%</div>
          <div>K: 00%</div>
        </div>

        <!-- Small floating circles -->
        <div class="absolute top-[40%] left-[20%] w-4 h-4 bg-[#7ECEC5] rounded-full floating-animation opacity-60"></div>
        <div class="absolute top-[60%] right-[25%] w-6 h-6 bg-[#F4A261] rounded-full floating-slow opacity-50"></div>
        <div class="absolute bottom-[40%] left-[30%] w-3 h-3 bg-white rounded-full floating-animation opacity-40" style="animation-delay: -1.5s;"></div>
      </div>

      <div class="text-center relative z-10 max-w-5xl mx-auto">
        <!-- Main Title - Custom Banner Image -->
        <div class="mb-6 sm:mb-8 px-4">
          <img
            src="/banner-1.png"
            alt="Mary Rudica"
            class="w-full max-w-3xl mx-auto h-auto"
          />
        </div>

        <!-- Subtitle -->
        <p class="text-white/90 text-lg sm:text-xl md:text-2xl font-medium mb-4">
          Design Specialist
        </p>

        <!-- Tagline -->
        <p class="text-white/70 text-sm sm:text-base md:text-lg max-w-xl mx-auto mb-8 px-4">
          Creating playful, eye-catching designs for brands that want to stand out
        </p>

        <!-- Availability Badge -->
        <div class="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-8">
          <span class="w-2.5 h-2.5 bg-green-400 rounded-full animate-pulse"></span>
          <span class="text-white text-sm">Available for Freelance & Fulltime</span>
        </div>

        <!-- CTA Buttons -->
        <div class="flex flex-col sm:flex-row gap-3 justify-center items-center px-4">
          <a href="#work" class="btn bg-white text-[#5B7FC4] border-0 rounded-full px-8 hover:bg-white/90 gap-2">
            View My Work
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"/>
            </svg>
          </a>
          <a href="https://behance.net/maryrudica" target="_blank" class="btn btn-outline border-white/30 text-white rounded-full px-8 hover:bg-white/10 hover:border-white/50 gap-2">
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14h-8.027c.13 3.211 3.483 3.312 4.588 2.029h3.168zm-7.686-4h4.965c-.105-1.547-1.136-2.219-2.477-2.219-1.466 0-2.277.768-2.488 2.219zm-9.574 6.988h-6.466v-14.967h6.953c5.476.081 5.58 5.444 2.72 6.906 3.461 1.26 3.577 8.061-3.207 8.061zm-3.466-8.988h3.584c2.508 0 2.906-3-.312-3h-3.272v3zm3.391 3h-3.391v3.016h3.341c3.055 0 2.868-3.016.05-3.016z"/></svg>
            Behance
          </a>
        </div>

        <!-- Scroll indicator -->
        <div class="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 animate-bounce">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"/>
          </svg>
        </div>
      </div>
    </section>

    <!-- Work Section -->
    <section id="work" class="overflow-hidden">
      <!-- Project 1 - Lawson (scrolls left) -->
      <div class="min-h-screen flex flex-col justify-center py-12 bg-[#E8F0FE] relative overflow-hidden">
        <!-- Designer Elements - Rulers -->
        <div class="absolute top-0 left-0 right-0 h-6 bg-[#2C2C2C] flex items-end z-10">
          <div class="flex w-full">
            <div v-for="i in 50" :key="'ruler-h-'+i" class="flex-shrink-0 w-20 border-r border-[#555] h-3 relative">
              <span class="absolute -bottom-4 left-0 text-[10px] text-[#888] font-mono">{{ i * 100 }}</span>
            </div>
          </div>
        </div>
        <div class="absolute top-6 left-0 bottom-0 w-6 bg-[#2C2C2C] flex flex-col z-10">
          <div v-for="i in 30" :key="'ruler-v-'+i" class="flex-shrink-0 h-20 border-b border-[#555] w-3 relative">
            <span class="absolute left-7 top-0 text-[10px] text-[#888] font-mono">{{ i * 100 }}</span>
          </div>
        </div>

        <!-- Artboard Label -->
        <div class="absolute top-10 left-10 text-xs font-mono text-[#0068B7]/60 z-20">
          lawson-ph-campaign-01
        </div>

        <!-- Floating Tool Panel -->
        <div class="absolute right-4 top-1/4 bg-[#2C2C2C] rounded-lg p-2 space-y-2 shadow-2xl z-20 hidden lg:block">
          <div class="w-8 h-8 bg-[#444] rounded flex items-center justify-center cursor-pointer hover:bg-[#555]">
            <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
          </div>
          <div class="w-8 h-8 bg-[#444] rounded flex items-center justify-center cursor-pointer hover:bg-[#555]">
            <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
          </div>
          <div class="w-8 h-8 bg-[#444] rounded flex items-center justify-center cursor-pointer hover:bg-[#555]">
            <svg class="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>
          </div>
          <div class="border-t border-[#555] my-1"></div>
          <div class="w-8 h-8 rounded flex items-center justify-center" style="background: #0068B7;"></div>
          <div class="w-8 h-8 rounded border-2 border-white/30 flex items-center justify-center bg-transparent"></div>
        </div>

        <!-- Zoom indicator -->
        <div class="absolute bottom-4 left-10 bg-[#2C2C2C] text-white text-xs font-mono px-3 py-1.5 rounded z-20">
          66.7%
        </div>

        <div class="mb-8 px-6 sm:px-12 pl-10 relative z-10">
          <h3 class="text-4xl sm:text-5xl md:text-6xl font-black text-[#0068B7] mb-2">Lawson PH</h3>
          <p class="text-[#5B7FC4]/70 text-base sm:text-lg">F&B • Retail • Social Media</p>
        </div>
        <div class="relative group/carousel">
          <!-- Left Arrow -->
          <button @click="scrollCarousel('lawson', 1)" class="carousel-arrow carousel-arrow-left">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
          </button>
          <!-- Right Arrow -->
          <button @click="scrollCarousel('lawson', -1)" class="carousel-arrow carousel-arrow-right">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
          </button>
          <div
            class="carousel-track flex gap-4 sm:gap-6 pl-10 cursor-grab active:cursor-grabbing"
            :class="{ 'pointer-events-none': isDragging }"
            :style="{ transform: `translateX(${-scrollOffset * 0.5 + 300 + carouselOffsets.lawson}px)` }"
            @mousedown="startDrag($event, 'lawson')"
            @touchstart="startDrag($event, 'lawson')"
          >
            <!-- Easter Egg Card - Left -->
            <div v-if="easterEggs.lawson && carouselOffsets.lawson > 300" class="easter-egg-card bg-[#0068B7]">
              <span class="easter-egg-text">{{ easterEggs.lawson }}</span>
            </div>
            <div v-for="(img, i) in lawsonImages" :key="'lawson-' + i" class="flex-shrink-0 w-72 sm:w-96 md:w-[500px] aspect-[3/4] bg-[#0068B7] rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl relative group select-none">
              <img :src="img" :alt="'Lawson ' + (i+1)" class="w-full h-full object-cover pointer-events-none" loading="lazy" draggable="false" />
              <!-- Selection handles on hover -->
              <div class="absolute inset-0 border-2 border-[#0068B7] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                <div class="absolute -top-1.5 -left-1.5 w-3 h-3 bg-white border-2 border-[#0068B7]"></div>
                <div class="absolute -top-1.5 -right-1.5 w-3 h-3 bg-white border-2 border-[#0068B7]"></div>
                <div class="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-white border-2 border-[#0068B7]"></div>
                <div class="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-white border-2 border-[#0068B7]"></div>
              </div>
            </div>
            <!-- Easter Egg Card - Right -->
            <div v-if="easterEggs.lawson && carouselOffsets.lawson < -300" class="easter-egg-card bg-[#0068B7]">
              <span class="easter-egg-text">{{ easterEggs.lawson }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Project 2 - Torrent (scrolls right) -->
      <div class="min-h-screen flex flex-col justify-center py-12 bg-white relative overflow-hidden">
        <!-- Grid overlay -->
        <div class="absolute inset-0 opacity-[0.03] pointer-events-none" style="background-image: linear-gradient(#4A9A7C 1px, transparent 1px), linear-gradient(90deg, #4A9A7C 1px, transparent 1px); background-size: 50px 50px;"></div>

        <!-- Layers Panel -->
        <div class="absolute left-4 bottom-1/4 bg-[#2C2C2C] rounded-lg shadow-2xl z-20 hidden lg:block w-48">
          <div class="bg-[#3C3C3C] px-3 py-2 rounded-t-lg text-white text-xs font-medium flex justify-between items-center">
            <span>Layers</span>
            <span class="text-[#888]">▼</span>
          </div>
          <div class="p-2 space-y-1">
            <div class="flex items-center gap-2 px-2 py-1.5 bg-[#4A9A7C]/30 rounded text-xs text-white">
              <span class="w-3 h-3 border border-white/50"></span>
              <span>torrent-banner</span>
            </div>
            <div class="flex items-center gap-2 px-2 py-1.5 hover:bg-[#444] rounded text-xs text-white/70">
              <span class="w-3 h-3 border border-white/30"></span>
              <span>product-shots</span>
            </div>
            <div class="flex items-center gap-2 px-2 py-1.5 hover:bg-[#444] rounded text-xs text-white/70">
              <span class="w-3 h-3 border border-white/30"></span>
              <span>background</span>
            </div>
            <div class="flex items-center gap-2 px-2 py-1.5 hover:bg-[#444] rounded text-xs text-white/70 opacity-50">
              <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-14-14z"/><path d="M6.586 6.586a2 2 0 112.828 2.828 2 2 0 01-2.828-2.828z"/></svg>
              <span>guides</span>
            </div>
          </div>
        </div>

        <!-- Color Swatches -->
        <div class="absolute right-4 bottom-1/4 bg-[#2C2C2C] rounded-lg p-3 shadow-2xl z-20 hidden lg:block">
          <div class="text-[10px] text-[#888] mb-2 font-mono">SWATCHES</div>
          <div class="grid grid-cols-4 gap-1">
            <div class="w-6 h-6 rounded" style="background: #7BC4A8;"></div>
            <div class="w-6 h-6 rounded" style="background: #4A9A7C;"></div>
            <div class="w-6 h-6 rounded" style="background: #2D5F4A;"></div>
            <div class="w-6 h-6 rounded" style="background: #FFFFFF; border: 1px solid #555;"></div>
            <div class="w-6 h-6 rounded" style="background: #F5F5F5;"></div>
            <div class="w-6 h-6 rounded" style="background: #E8E8E8;"></div>
            <div class="w-6 h-6 rounded" style="background: #333333;"></div>
            <div class="w-6 h-6 rounded" style="background: #000000;"></div>
          </div>
        </div>

        <!-- Cursor with coordinates -->
        <div class="absolute top-20 right-20 text-[10px] font-mono text-[#4A9A7C]/60 z-20 hidden md:block">
          X: 1247 Y: 892
        </div>

        <!-- Guides -->
        <div class="absolute top-0 bottom-0 left-1/4 w-px bg-[#00FFFF]/30 pointer-events-none"></div>
        <div class="absolute top-0 bottom-0 right-1/4 w-px bg-[#00FFFF]/30 pointer-events-none"></div>

        <div class="mb-8 px-6 sm:px-12 relative z-10">
          <h3 class="text-4xl sm:text-5xl md:text-6xl font-black text-[#4A9A7C] mb-2">Torrent Cosmeceuticals</h3>
          <p class="text-gray-500 text-base sm:text-lg">Branding • Packaging • Social Media</p>
        </div>
        <div class="relative group/carousel">
          <button @click="scrollCarousel('torrent', 1)" class="carousel-arrow carousel-arrow-left">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
          </button>
          <button @click="scrollCarousel('torrent', -1)" class="carousel-arrow carousel-arrow-right">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
          </button>
          <div
            class="carousel-track flex gap-4 sm:gap-6 cursor-grab active:cursor-grabbing"
            :style="{ transform: `translateX(${scrollOffset * 0.5 - 1500 + carouselOffsets.torrent}px)` }"
            @mousedown="startDrag($event, 'torrent')"
            @touchstart="startDrag($event, 'torrent')"
          >
            <div v-if="easterEggs.torrent && carouselOffsets.torrent > 300" class="easter-egg-card bg-gradient-to-br from-[#7BC4A8] to-[#4A9A7C]">
              <span class="easter-egg-text">{{ easterEggs.torrent }}</span>
            </div>
            <div v-for="(img, i) in torrentImages" :key="'torrent-' + i" class="flex-shrink-0 w-72 sm:w-96 md:w-[500px] aspect-[3/4] bg-gradient-to-br from-[#7BC4A8] to-[#4A9A7C] rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl relative group select-none">
              <img :src="img" :alt="'Torrent ' + (i+1)" class="w-full h-full object-cover pointer-events-none" loading="lazy" draggable="false" />
              <!-- Selection handles -->
              <div class="absolute inset-0 border-2 border-[#00FFFF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                <div class="absolute -top-1.5 -left-1.5 w-3 h-3 bg-[#00FFFF]"></div>
                <div class="absolute -top-1.5 -right-1.5 w-3 h-3 bg-[#00FFFF]"></div>
                <div class="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-[#00FFFF]"></div>
                <div class="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-[#00FFFF]"></div>
                <div class="absolute top-1/2 -left-1.5 w-3 h-3 bg-[#00FFFF] -translate-y-1/2"></div>
                <div class="absolute top-1/2 -right-1.5 w-3 h-3 bg-[#00FFFF] -translate-y-1/2"></div>
              </div>
            </div>
            <div v-if="easterEggs.torrent && carouselOffsets.torrent < -300" class="easter-egg-card bg-gradient-to-br from-[#7BC4A8] to-[#4A9A7C]">
              <span class="easter-egg-text">{{ easterEggs.torrent }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Project 3 - IDIM Bakery (scrolls left) -->
      <div class="min-h-screen flex flex-col justify-center py-12 bg-[#FFF5F7] relative overflow-hidden">
        <!-- Bezier curves decoration -->
        <svg class="absolute top-20 left-20 w-64 h-64 opacity-20 pointer-events-none" viewBox="0 0 200 200">
          <path d="M20,100 C20,20 100,20 100,100 S180,180 180,100" fill="none" stroke="#E88FA0" stroke-width="2"/>
          <circle cx="20" cy="100" r="5" fill="#E88FA0"/>
          <circle cx="100" cy="100" r="5" fill="#E88FA0"/>
          <circle cx="180" cy="100" r="5" fill="#E88FA0"/>
          <line x1="20" y1="100" x2="20" y2="20" stroke="#E88FA0" stroke-width="1" stroke-dasharray="4"/>
          <line x1="100" y1="100" x2="100" y2="20" stroke="#E88FA0" stroke-width="1" stroke-dasharray="4"/>
          <circle cx="20" cy="20" r="4" fill="white" stroke="#E88FA0" stroke-width="2"/>
          <circle cx="100" cy="20" r="4" fill="white" stroke="#E88FA0" stroke-width="2"/>
        </svg>

        <!-- Properties Panel -->
        <div class="absolute right-4 top-20 bg-[#2C2C2C] rounded-lg shadow-2xl z-20 hidden lg:block w-56">
          <div class="bg-[#3C3C3C] px-3 py-2 rounded-t-lg text-white text-xs font-medium">Properties</div>
          <div class="p-3 space-y-3 text-xs">
            <div class="flex justify-between text-white/70">
              <span>W:</span>
              <span class="bg-[#1C1C1C] px-2 py-0.5 rounded font-mono">1080 px</span>
            </div>
            <div class="flex justify-between text-white/70">
              <span>H:</span>
              <span class="bg-[#1C1C1C] px-2 py-0.5 rounded font-mono">1080 px</span>
            </div>
            <div class="border-t border-[#444] pt-3">
              <div class="text-[#888] mb-2">Fill</div>
              <div class="flex items-center gap-2">
                <div class="w-6 h-6 rounded" style="background: linear-gradient(135deg, #F8B4C4, #E88FA0);"></div>
                <span class="text-white/70 font-mono">#F8B4C4</span>
              </div>
            </div>
            <div class="border-t border-[#444] pt-3">
              <div class="text-[#888] mb-2">Corner Radius</div>
              <span class="bg-[#1C1C1C] px-2 py-0.5 rounded font-mono text-white/70">24 px</span>
            </div>
          </div>
        </div>

        <!-- Pen tool cursor trail -->
        <svg class="absolute bottom-32 right-40 w-32 h-32 opacity-30 pointer-events-none hidden md:block" viewBox="0 0 100 100">
          <path d="M10,90 Q50,10 90,50" fill="none" stroke="#E88FA0" stroke-width="2" stroke-dasharray="4"/>
          <polygon points="90,50 80,45 82,55" fill="#E88FA0"/>
        </svg>

        <!-- Artboard size badge -->
        <div class="absolute top-4 left-1/2 -translate-x-1/2 bg-[#E88FA0] text-white text-[10px] font-mono px-3 py-1 rounded-full z-20">
          Instagram Post — 1080 × 1080
        </div>

        <div class="mb-8 px-6 sm:px-12 relative z-10">
          <h3 class="text-4xl sm:text-5xl md:text-6xl font-black text-[#E88FA0] mb-2">IDIM DIY Bakery</h3>
          <p class="text-[#E88FA0]/60 text-base sm:text-lg">F&B • Menu Design • Social Media</p>
        </div>
        <div class="relative group/carousel">
          <button @click="scrollCarousel('idim', 1)" class="carousel-arrow carousel-arrow-left">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
          </button>
          <button @click="scrollCarousel('idim', -1)" class="carousel-arrow carousel-arrow-right">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
          </button>
          <div
            class="carousel-track flex gap-4 sm:gap-6 cursor-grab active:cursor-grabbing"
            :style="{ transform: `translateX(${-scrollOffset * 0.5 + 800 + carouselOffsets.idim}px)` }"
            @mousedown="startDrag($event, 'idim')"
            @touchstart="startDrag($event, 'idim')"
          >
            <div v-if="easterEggs.idim && carouselOffsets.idim > 300" class="easter-egg-card bg-gradient-to-br from-[#F8B4C4] to-[#E88FA0]">
              <span class="easter-egg-text">{{ easterEggs.idim }}</span>
            </div>
            <div v-for="(img, i) in idimImages" :key="'idim-' + i" class="flex-shrink-0 w-72 sm:w-96 md:w-[500px] aspect-[3/4] bg-gradient-to-br from-[#F8B4C4] to-[#E88FA0] rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl relative group select-none">
              <img :src="img" :alt="'IDIM ' + (i+1)" class="w-full h-full object-cover pointer-events-none" loading="lazy" draggable="false" />
              <!-- Anchor points on hover -->
              <div class="absolute inset-4 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                <div class="absolute top-0 left-0 w-2 h-2 bg-white border border-[#E88FA0] rounded-full"></div>
                <div class="absolute top-0 right-0 w-2 h-2 bg-white border border-[#E88FA0] rounded-full"></div>
                <div class="absolute bottom-0 left-0 w-2 h-2 bg-white border border-[#E88FA0] rounded-full"></div>
                <div class="absolute bottom-0 right-0 w-2 h-2 bg-white border border-[#E88FA0] rounded-full"></div>
                <div class="absolute top-0 left-1/2 w-2 h-2 bg-[#E88FA0] rounded-full -translate-x-1/2"></div>
              </div>
            </div>
            <div v-if="easterEggs.idim && carouselOffsets.idim < -300" class="easter-egg-card bg-gradient-to-br from-[#F8B4C4] to-[#E88FA0]">
              <span class="easter-egg-text">{{ easterEggs.idim }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Project 4 - Ate Rica's Bacsilog (scrolls right) -->
      <div class="min-h-screen flex flex-col justify-center py-12 bg-[#FEF2F2] relative overflow-hidden">
        <!-- CMYK Color bars -->
        <div class="absolute left-4 top-1/2 -translate-y-1/2 space-y-2 z-20 hidden lg:block">
          <div class="flex items-center gap-2">
            <div class="w-3 h-20 bg-[#00FFFF] rounded-sm"></div>
            <span class="text-[10px] font-mono text-gray-400">C</span>
          </div>
          <div class="flex items-center gap-2">
            <div class="w-3 h-16 bg-[#FF00FF] rounded-sm"></div>
            <span class="text-[10px] font-mono text-gray-400">M</span>
          </div>
          <div class="flex items-center gap-2">
            <div class="w-3 h-8 bg-[#FFFF00] rounded-sm"></div>
            <span class="text-[10px] font-mono text-gray-400">Y</span>
          </div>
          <div class="flex items-center gap-2">
            <div class="w-3 h-14 bg-[#000000] rounded-sm"></div>
            <span class="text-[10px] font-mono text-gray-400">K</span>
          </div>
        </div>

        <!-- Print bleed marks -->
        <div class="absolute top-10 left-10 w-8 h-8 pointer-events-none hidden md:block">
          <div class="absolute top-0 left-4 w-px h-4 bg-[#C41E3A]/30"></div>
          <div class="absolute top-4 left-0 w-4 h-px bg-[#C41E3A]/30"></div>
        </div>
        <div class="absolute top-10 right-10 w-8 h-8 pointer-events-none hidden md:block">
          <div class="absolute top-0 right-4 w-px h-4 bg-[#C41E3A]/30"></div>
          <div class="absolute top-4 right-0 w-4 h-px bg-[#C41E3A]/30"></div>
        </div>
        <div class="absolute bottom-10 left-10 w-8 h-8 pointer-events-none hidden md:block">
          <div class="absolute bottom-0 left-4 w-px h-4 bg-[#C41E3A]/30"></div>
          <div class="absolute bottom-4 left-0 w-4 h-px bg-[#C41E3A]/30"></div>
        </div>
        <div class="absolute bottom-10 right-10 w-8 h-8 pointer-events-none hidden md:block">
          <div class="absolute bottom-0 right-4 w-px h-4 bg-[#C41E3A]/30"></div>
          <div class="absolute bottom-4 right-0 w-4 h-px bg-[#C41E3A]/30"></div>
        </div>

        <!-- Export panel -->
        <div class="absolute right-4 bottom-20 bg-[#2C2C2C] rounded-lg shadow-2xl z-20 hidden lg:block w-52">
          <div class="bg-[#3C3C3C] px-3 py-2 rounded-t-lg text-white text-xs font-medium flex items-center gap-2">
            <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"/></svg>
            Export
          </div>
          <div class="p-3 space-y-2 text-xs">
            <div class="flex items-center justify-between text-white/70 bg-[#1C1C1C] px-2 py-1.5 rounded">
              <span>bacsilog-cup-01.pdf</span>
              <span class="text-[#C41E3A]">✓</span>
            </div>
            <div class="flex items-center justify-between text-white/50 px-2 py-1.5">
              <span>bacsilog-cup-02.pdf</span>
            </div>
            <div class="flex items-center justify-between text-white/50 px-2 py-1.5">
              <span>bacsilog-menu.pdf</span>
            </div>
            <button class="w-full bg-[#C41E3A] text-white py-1.5 rounded text-xs mt-2">Export All</button>
          </div>
        </div>

        <!-- Print preview badge -->
        <div class="absolute top-4 right-4 bg-[#C41E3A] text-white text-[10px] font-mono px-3 py-1 rounded z-20 flex items-center gap-2">
          <span class="w-2 h-2 bg-white rounded-full animate-pulse"></span>
          Print Preview
        </div>

        <div class="mb-8 px-6 sm:px-12 relative z-10">
          <h3 class="text-4xl sm:text-5xl md:text-6xl font-black text-[#C41E3A] mb-2">Ate Rica's Bacsilog</h3>
          <p class="text-[#C41E3A]/50 text-base sm:text-lg">Packaging • Corporate • Print</p>
        </div>
        <div class="relative group/carousel">
          <button @click="scrollCarousel('bacsilog', 1)" class="carousel-arrow carousel-arrow-left">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
          </button>
          <button @click="scrollCarousel('bacsilog', -1)" class="carousel-arrow carousel-arrow-right">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
          </button>
          <div
            class="carousel-track flex gap-4 sm:gap-6 cursor-grab active:cursor-grabbing"
            :style="{ transform: `translateX(${scrollOffset * 0.5 - 2200 + carouselOffsets.bacsilog}px)` }"
            @mousedown="startDrag($event, 'bacsilog')"
            @touchstart="startDrag($event, 'bacsilog')"
          >
            <div v-if="easterEggs.bacsilog && carouselOffsets.bacsilog > 300" class="easter-egg-card bg-gradient-to-br from-[#C41E3A] to-[#8B0000]">
              <span class="easter-egg-text">{{ easterEggs.bacsilog }}</span>
            </div>
            <div v-for="(img, i) in bacsilogImages" :key="'bacsilog-' + i" class="flex-shrink-0 w-72 sm:w-96 md:w-[500px] aspect-[3/4] bg-gradient-to-br from-[#C41E3A] to-[#8B0000] rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl relative group select-none">
              <img :src="img" :alt="'Bacsilog ' + (i+1)" class="w-full h-full object-cover pointer-events-none" loading="lazy" draggable="false" />
              <!-- Crop marks on hover -->
              <div class="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                <div class="absolute -top-2 left-4 w-px h-4 bg-[#C41E3A]"></div>
                <div class="absolute -top-2 right-4 w-px h-4 bg-[#C41E3A]"></div>
                <div class="absolute -bottom-2 left-4 w-px h-4 bg-[#C41E3A]"></div>
                <div class="absolute -bottom-2 right-4 w-px h-4 bg-[#C41E3A]"></div>
                <div class="absolute top-4 -left-2 w-4 h-px bg-[#C41E3A]"></div>
                <div class="absolute top-4 -right-2 w-4 h-px bg-[#C41E3A]"></div>
                <div class="absolute bottom-4 -left-2 w-4 h-px bg-[#C41E3A]"></div>
                <div class="absolute bottom-4 -right-2 w-4 h-px bg-[#C41E3A]"></div>
              </div>
            </div>
            <div v-if="easterEggs.bacsilog && carouselOffsets.bacsilog < -300" class="easter-egg-card bg-gradient-to-br from-[#C41E3A] to-[#8B0000]">
              <span class="easter-egg-text">{{ easterEggs.bacsilog }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Project 5 - Sunshine (scrolls left) -->
      <div class="min-h-screen flex flex-col justify-center py-12 bg-[#FFFBEB] relative overflow-hidden">
        <!-- Character/Mascot wireframe decoration -->
        <svg class="absolute right-10 top-20 w-40 h-48 opacity-20 pointer-events-none hidden lg:block" viewBox="0 0 100 120">
          <ellipse cx="50" cy="30" rx="25" ry="28" fill="none" stroke="#FF914D" stroke-width="2"/>
          <circle cx="40" cy="25" r="4" fill="#FF914D"/>
          <circle cx="60" cy="25" r="4" fill="#FF914D"/>
          <path d="M40,40 Q50,50 60,40" fill="none" stroke="#FF914D" stroke-width="2"/>
          <line x1="50" y1="58" x2="50" y2="85" stroke="#FF914D" stroke-width="2"/>
          <line x1="50" y1="65" x2="30" y2="80" stroke="#FF914D" stroke-width="2"/>
          <line x1="50" y1="65" x2="70" y2="80" stroke="#FF914D" stroke-width="2"/>
          <line x1="50" y1="85" x2="35" y2="110" stroke="#FF914D" stroke-width="2"/>
          <line x1="50" y1="85" x2="65" y2="110" stroke="#FF914D" stroke-width="2"/>
          <!-- Joint circles -->
          <circle cx="50" cy="65" r="3" fill="white" stroke="#FF914D" stroke-width="1"/>
          <circle cx="50" cy="85" r="3" fill="white" stroke="#FF914D" stroke-width="1"/>
        </svg>

        <!-- Align tools -->
        <div class="absolute left-4 top-20 bg-[#2C2C2C] rounded-lg p-2 shadow-2xl z-20 hidden lg:block">
          <div class="text-[10px] text-[#888] mb-2 px-1">ALIGN</div>
          <div class="grid grid-cols-3 gap-1">
            <div class="w-7 h-7 bg-[#444] rounded flex items-center justify-center hover:bg-[#555] cursor-pointer">
              <div class="flex flex-col gap-0.5">
                <div class="w-3 h-0.5 bg-white"></div>
                <div class="w-2 h-0.5 bg-white/50"></div>
                <div class="w-2.5 h-0.5 bg-white/50"></div>
              </div>
            </div>
            <div class="w-7 h-7 bg-[#555] rounded flex items-center justify-center">
              <div class="flex flex-col gap-0.5 items-center">
                <div class="w-2 h-0.5 bg-white"></div>
                <div class="w-3 h-0.5 bg-white"></div>
                <div class="w-2 h-0.5 bg-white"></div>
              </div>
            </div>
            <div class="w-7 h-7 bg-[#444] rounded flex items-center justify-center hover:bg-[#555] cursor-pointer">
              <div class="flex flex-col gap-0.5 items-end">
                <div class="w-3 h-0.5 bg-white/50"></div>
                <div class="w-2 h-0.5 bg-white/50"></div>
                <div class="w-2.5 h-0.5 bg-white"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Typography panel -->
        <div class="absolute right-4 top-1/3 bg-[#2C2C2C] rounded-lg shadow-2xl z-20 hidden lg:block w-48">
          <div class="bg-[#3C3C3C] px-3 py-2 rounded-t-lg text-white text-xs font-medium">Character</div>
          <div class="p-3 space-y-2 text-xs">
            <div class="bg-[#1C1C1C] px-2 py-1.5 rounded text-white/70 font-medium">
              Fredoka One
            </div>
            <div class="flex gap-2">
              <div class="bg-[#1C1C1C] px-2 py-1.5 rounded text-white/70 flex-1 text-center">Bold</div>
              <div class="bg-[#1C1C1C] px-2 py-1.5 rounded text-white/70 w-16 text-center">72pt</div>
            </div>
            <div class="flex items-center gap-2 text-white/50">
              <span>Color:</span>
              <div class="w-5 h-5 rounded" style="background: #FF914D;"></div>
              <span class="font-mono text-[10px]">#FF914D</span>
            </div>
          </div>
        </div>

        <!-- Artboard name -->
        <div class="absolute bottom-4 left-1/2 -translate-x-1/2 text-[10px] font-mono text-[#FF914D]/40 z-20">
          sunshine-mascot-campaign-v3-FINAL-final2.ai
        </div>

        <div class="mb-8 px-6 sm:px-12 relative z-10">
          <h3 class="text-4xl sm:text-5xl md:text-6xl font-black text-[#FF914D] mb-2">Sunshine</h3>
          <p class="text-[#FF914D]/60 text-base sm:text-lg">FMCG • Campaign • Mascot Design</p>
        </div>
        <div class="relative group/carousel">
          <button @click="scrollCarousel('sunshine', 1)" class="carousel-arrow carousel-arrow-left">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
          </button>
          <button @click="scrollCarousel('sunshine', -1)" class="carousel-arrow carousel-arrow-right">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
          </button>
          <div
            class="carousel-track flex gap-4 sm:gap-6 cursor-grab active:cursor-grabbing"
            :style="{ transform: `translateX(${-scrollOffset * 0.5 + 1300 + carouselOffsets.sunshine}px)` }"
            @mousedown="startDrag($event, 'sunshine')"
            @touchstart="startDrag($event, 'sunshine')"
          >
            <div v-if="easterEggs.sunshine && carouselOffsets.sunshine > 300" class="easter-egg-card bg-gradient-to-br from-[#FFD93D] to-[#FF914D]">
              <span class="easter-egg-text">{{ easterEggs.sunshine }}</span>
            </div>
            <div v-for="(img, i) in sunshineImages" :key="'sunshine-' + i" class="flex-shrink-0 w-72 sm:w-96 md:w-[500px] aspect-[3/4] bg-gradient-to-br from-[#FFD93D] to-[#FF914D] rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl relative group select-none">
              <img :src="img" :alt="'Sunshine ' + (i+1)" class="w-full h-full object-cover pointer-events-none" loading="lazy" draggable="false" />
              <!-- Bounding box on hover -->
              <div class="absolute inset-2 border border-dashed border-[#FF914D] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none rounded-xl"></div>
            </div>
            <div v-if="easterEggs.sunshine && carouselOffsets.sunshine < -300" class="easter-egg-card bg-gradient-to-br from-[#FFD93D] to-[#FF914D]">
              <span class="easter-egg-text">{{ easterEggs.sunshine }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Project 6 - Australia Harvest (scrolls right) -->
      <div class="min-h-screen flex flex-col justify-center py-12 bg-[#FDF8F3] relative overflow-hidden">
        <!-- Photo editing adjustments panel -->
        <div class="absolute right-4 top-1/3 bg-[#2C2C2C] rounded-lg shadow-2xl z-20 hidden lg:block w-52">
          <div class="bg-[#3C3C3C] px-3 py-2 rounded-t-lg text-white text-xs font-medium flex items-center gap-2">
            <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M5 4a1 1 0 00-2 0v7.268a2 2 0 000 3.464V16a1 1 0 102 0v-1.268a2 2 0 000-3.464V4zM11 4a1 1 0 10-2 0v1.268a2 2 0 000 3.464V16a1 1 0 102 0V8.732a2 2 0 000-3.464V4zM16 3a1 1 0 011 1v7.268a2 2 0 010 3.464V16a1 1 0 11-2 0v-1.268a2 2 0 010-3.464V4a1 1 0 011-1z"/></svg>
            Adjustments
          </div>
          <div class="p-3 space-y-3 text-xs">
            <div>
              <div class="flex justify-between text-white/50 mb-1">
                <span>Exposure</span>
                <span class="font-mono">+0.5</span>
              </div>
              <div class="h-1 bg-[#444] rounded-full">
                <div class="h-full w-3/5 bg-[#8B4513] rounded-full"></div>
              </div>
            </div>
            <div>
              <div class="flex justify-between text-white/50 mb-1">
                <span>Contrast</span>
                <span class="font-mono">+12</span>
              </div>
              <div class="h-1 bg-[#444] rounded-full">
                <div class="h-full w-2/3 bg-[#8B4513] rounded-full"></div>
              </div>
            </div>
            <div>
              <div class="flex justify-between text-white/50 mb-1">
                <span>Warmth</span>
                <span class="font-mono">+25</span>
              </div>
              <div class="h-1 bg-[#444] rounded-full">
                <div class="h-full w-4/5 bg-[#D2691E] rounded-full"></div>
              </div>
            </div>
            <div>
              <div class="flex justify-between text-white/50 mb-1">
                <span>Saturation</span>
                <span class="font-mono">+8</span>
              </div>
              <div class="h-1 bg-[#444] rounded-full">
                <div class="h-full w-1/2 bg-[#8B4513] rounded-full"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Histogram -->
        <div class="absolute left-4 bottom-1/4 bg-[#2C2C2C] rounded-lg p-3 shadow-2xl z-20 hidden lg:block">
          <div class="text-[10px] text-[#888] mb-2">HISTOGRAM</div>
          <div class="w-32 h-16 relative">
            <svg class="w-full h-full" viewBox="0 0 100 50">
              <path d="M0,50 L5,45 L15,30 L25,35 L35,15 L45,10 L55,20 L65,25 L75,15 L85,30 L95,40 L100,50 Z" fill="#8B4513" opacity="0.5"/>
              <path d="M0,50 L10,42 L20,38 L30,25 L40,20 L50,15 L60,22 L70,28 L80,32 L90,38 L100,50 Z" fill="#D2691E" opacity="0.5"/>
            </svg>
          </div>
        </div>

        <!-- Image info -->
        <div class="absolute left-4 top-20 text-[10px] font-mono text-[#8B4513]/50 z-20 hidden md:block">
          <div>IMG_2847.jpg</div>
          <div>4032 × 3024 px</div>
          <div>sRGB</div>
        </div>

        <!-- Crop overlay decoration -->
        <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-64 border border-dashed border-[#8B4513]/20 pointer-events-none hidden xl:block">
          <div class="absolute inset-0 grid grid-cols-3 grid-rows-3">
            <div class="border-r border-b border-[#8B4513]/10"></div>
            <div class="border-r border-b border-[#8B4513]/10"></div>
            <div class="border-b border-[#8B4513]/10"></div>
            <div class="border-r border-b border-[#8B4513]/10"></div>
            <div class="border-r border-b border-[#8B4513]/10"></div>
            <div class="border-b border-[#8B4513]/10"></div>
            <div class="border-r border-[#8B4513]/10"></div>
            <div class="border-r border-[#8B4513]/10"></div>
            <div></div>
          </div>
        </div>

        <!-- Keyboard shortcut hint -->
        <div class="absolute bottom-4 left-4 flex items-center gap-2 text-[10px] text-[#8B4513]/40 z-20 hidden md:block">
          <kbd class="px-1.5 py-0.5 bg-[#8B4513]/10 rounded text-[#8B4513]/60">⌘</kbd>
          <kbd class="px-1.5 py-0.5 bg-[#8B4513]/10 rounded text-[#8B4513]/60">E</kbd>
          <span>Export</span>
        </div>

        <div class="mb-8 px-6 sm:px-12 relative z-10">
          <h3 class="text-4xl sm:text-5xl md:text-6xl font-black text-[#8B4513] mb-2">Australia Harvest</h3>
          <p class="text-[#8B4513]/50 text-base sm:text-lg">FMCG • Lifestyle • Fitness</p>
        </div>
        <div class="relative group/carousel">
          <button @click="scrollCarousel('harvest', 1)" class="carousel-arrow carousel-arrow-left">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
          </button>
          <button @click="scrollCarousel('harvest', -1)" class="carousel-arrow carousel-arrow-right">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
          </button>
          <div
            class="carousel-track flex gap-4 sm:gap-6 cursor-grab active:cursor-grabbing"
            :style="{ transform: `translateX(${scrollOffset * 0.5 - 2900 + carouselOffsets.harvest}px)` }"
            @mousedown="startDrag($event, 'harvest')"
            @touchstart="startDrag($event, 'harvest')"
          >
            <div v-if="easterEggs.harvest && carouselOffsets.harvest > 300" class="easter-egg-card bg-gradient-to-br from-[#8B4513] to-[#D2691E]">
              <span class="easter-egg-text">{{ easterEggs.harvest }}</span>
            </div>
            <div v-for="(img, i) in harvestImages" :key="'harvest-' + i" class="flex-shrink-0 w-72 sm:w-96 md:w-[500px] aspect-[3/4] bg-gradient-to-br from-[#8B4513] to-[#D2691E] rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl relative group select-none">
              <img :src="img" :alt="'Australia Harvest ' + (i+1)" class="w-full h-full object-cover pointer-events-none" loading="lazy" draggable="false" />
              <!-- Photo frame on hover -->
              <div class="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                <div class="absolute inset-3 border-2 border-white/50 rounded-xl"></div>
                <div class="absolute top-5 left-5 w-6 h-6 border-t-2 border-l-2 border-white rounded-tl-lg"></div>
                <div class="absolute top-5 right-5 w-6 h-6 border-t-2 border-r-2 border-white rounded-tr-lg"></div>
                <div class="absolute bottom-5 left-5 w-6 h-6 border-b-2 border-l-2 border-white rounded-bl-lg"></div>
                <div class="absolute bottom-5 right-5 w-6 h-6 border-b-2 border-r-2 border-white rounded-br-lg"></div>
              </div>
            </div>
            <div v-if="easterEggs.harvest && carouselOffsets.harvest < -300" class="easter-egg-card bg-gradient-to-br from-[#8B4513] to-[#D2691E]">
              <span class="easter-egg-text">{{ easterEggs.harvest }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Project 7 - Cebuana Lhuillier (scrolls left) -->
      <div class="min-h-screen flex flex-col justify-center py-12 bg-[#FFF5E6] relative overflow-hidden">
        <!-- Brand guidelines decoration -->
        <div class="absolute right-10 top-20 bg-[#2C2C2C] rounded-lg p-3 shadow-2xl z-20 hidden lg:block">
          <div class="text-[10px] text-[#888] mb-2">BRAND COLORS</div>
          <div class="flex gap-2 mb-2">
            <div class="w-8 h-8 rounded" style="background: #E94B35;"></div>
            <div class="w-8 h-8 rounded" style="background: #003366;"></div>
            <div class="w-8 h-8 rounded" style="background: #FFD700;"></div>
          </div>
          <div class="text-[9px] text-[#666] font-mono">
            <div>#E94B35</div>
            <div>#003366</div>
            <div>#FFD700</div>
          </div>
        </div>

        <!-- Grid pattern -->
        <div class="absolute inset-0 opacity-[0.02] pointer-events-none" style="background-image: linear-gradient(#E94B35 1px, transparent 1px), linear-gradient(90deg, #E94B35 1px, transparent 1px); background-size: 60px 60px;"></div>

        <!-- Artboard label -->
        <div class="absolute top-10 left-10 text-xs font-mono text-[#E94B35]/40 z-20">
          cebuana-campaign-2024
        </div>

        <div class="mb-8 px-6 sm:px-12 relative z-10">
          <h3 class="text-4xl sm:text-5xl md:text-6xl font-black text-[#E94B35] mb-2">Cebuana Lhuillier</h3>
          <p class="text-[#E94B35]/60 text-base sm:text-lg">Banking • Campaign • Social Media</p>
        </div>
        <div class="relative group/carousel">
          <button @click="scrollCarousel('cebuana', 1)" class="carousel-arrow carousel-arrow-left">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
          </button>
          <button @click="scrollCarousel('cebuana', -1)" class="carousel-arrow carousel-arrow-right">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
          </button>
          <div
            class="carousel-track flex gap-4 sm:gap-6 cursor-grab active:cursor-grabbing"
            :style="{ transform: `translateX(${-scrollOffset * 0.5 + 2500 + carouselOffsets.cebuana}px)` }"
            @mousedown="startDrag($event, 'cebuana')"
            @touchstart="startDrag($event, 'cebuana')"
          >
            <div v-if="easterEggs.cebuana && carouselOffsets.cebuana > 300" class="easter-egg-card bg-gradient-to-br from-[#E94B35] to-[#003366]">
              <span class="easter-egg-text">{{ easterEggs.cebuana }}</span>
            </div>
            <div v-for="(img, i) in cebuanaImages" :key="'cebuana-' + i" class="flex-shrink-0 w-72 sm:w-96 md:w-[500px] aspect-[3/4] bg-gradient-to-br from-[#E94B35] to-[#003366] rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl relative group select-none">
              <img :src="img" :alt="'Cebuana Lhuillier ' + (i+1)" class="w-full h-full object-cover pointer-events-none" loading="lazy" draggable="false" />
              <!-- Brand frame on hover -->
              <div class="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                <div class="absolute inset-3 border-2 border-[#FFD700] rounded-xl"></div>
              </div>
            </div>
            <div v-if="easterEggs.cebuana && carouselOffsets.cebuana < -300" class="easter-egg-card bg-gradient-to-br from-[#E94B35] to-[#003366]">
              <span class="easter-egg-text">{{ easterEggs.cebuana }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- View More CTA -->
      <div class="py-20 bg-[#E8F0FE] text-center px-4 sm:px-6">
        <a href="https://behance.net/maryrudica" target="_blank" class="btn btn-lg bg-[#5B7FC4] text-white border-0 rounded-full px-10 hover:bg-[#4A6EB3] gap-2">
          View All on Behance
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
          </svg>
        </a>
      </div>
    </section>

    <!-- Website Designs Section -->
    <section class="min-h-screen bg-gradient-to-b from-[#1a1a2e] to-[#16213e] py-16 sm:py-20 relative overflow-hidden">
      <!-- Grid background -->
      <div class="absolute inset-0 opacity-[0.03]" style="background-image: linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px); background-size: 40px 40px;"></div>

      <!-- Code decoration -->
      <div class="absolute top-20 left-10 text-[#5B7FC4]/20 text-xs font-mono hidden lg:block">
        <div>&lt;html&gt;</div>
        <div class="ml-4">&lt;head&gt;</div>
        <div class="ml-8">&lt;title&gt;Portfolio&lt;/title&gt;</div>
        <div class="ml-4">&lt;/head&gt;</div>
        <div class="ml-4">&lt;body&gt;</div>
      </div>

      <div class="absolute bottom-20 right-10 text-[#5B7FC4]/20 text-xs font-mono hidden lg:block">
        <div class="ml-4">&lt;/body&gt;</div>
        <div>&lt;/html&gt;</div>
      </div>

      <!-- Floating cursor -->
      <div class="absolute top-1/4 right-1/4 text-[#7ECEC5] animate-pulse hidden md:block">
        <svg class="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
          <path d="M5.5 3.21V20.8c0 .45.54.67.85.35l4.86-4.86a.5.5 0 0 1 .35-.15h6.87c.48 0 .72-.58.38-.92L5.94 2.67a.5.5 0 0 0-.44.54z"/>
        </svg>
      </div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <!-- Section Header -->
        <div class="text-center mb-12">
          <div class="inline-flex items-center gap-2 bg-[#5B7FC4]/20 text-[#5B7FC4] text-xs font-mono px-3 py-1 rounded-full mb-4">
            <span class="w-2 h-2 bg-[#5B7FC4] rounded-full animate-pulse"></span>
            &lt;websites /&gt;
          </div>
          <h2 class="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4">Web Design</h2>
          <p class="text-white/60 max-w-xl mx-auto">Landing pages and website designs that convert visitors into customers</p>
        </div>

        <!-- Browser Mockups Grid -->
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <!-- Website 1 - Secret Recipe -->
          <div class="group">
            <a href="https://www.secretrecipeph.com/" target="_blank" class="block">
              <div class="bg-[#2D2D2D] rounded-xl overflow-hidden shadow-2xl transform group-hover:scale-[1.02] transition-transform duration-300">
                <!-- Browser Chrome -->
                <div class="bg-[#3D3D3D] px-4 py-3 flex items-center gap-3">
                  <div class="flex gap-2">
                    <div class="w-3 h-3 rounded-full bg-[#FF5F56]"></div>
                    <div class="w-3 h-3 rounded-full bg-[#FFBD2E]"></div>
                    <div class="w-3 h-3 rounded-full bg-[#27CA40]"></div>
                  </div>
                  <div class="flex-1 bg-[#1E1E1E] rounded-md px-3 py-1 text-white/60 text-xs font-mono truncate">
                    secretrecipeph.com
                  </div>
                  <div class="flex gap-2 text-white/40">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
                  </div>
                </div>
                <!-- Browser Content -->
                <div class="aspect-[16/10] bg-[#1E1E1E] relative overflow-hidden">
                  <img src="/projects/websites/secretrecipe.png" alt="Secret Recipe PH Website" class="w-full h-full object-cover object-top" loading="lazy" />
                </div>
              </div>
            </a>
            <div class="mt-4 px-2">
              <h3 class="text-white font-bold">Secret Recipe PH</h3>
              <p class="text-white/50 text-sm">Web Design • F&B • Restaurant</p>
            </div>
          </div>

          <!-- Website 2 - El Pollo Loco -->
          <div class="group">
            <a href="https://www.elpolloloco.ph/" target="_blank" class="block">
              <div class="bg-[#2D2D2D] rounded-xl overflow-hidden shadow-2xl transform group-hover:scale-[1.02] transition-transform duration-300">
                <!-- Browser Chrome -->
                <div class="bg-[#3D3D3D] px-4 py-3 flex items-center gap-3">
                  <div class="flex gap-2">
                    <div class="w-3 h-3 rounded-full bg-[#FF5F56]"></div>
                    <div class="w-3 h-3 rounded-full bg-[#FFBD2E]"></div>
                    <div class="w-3 h-3 rounded-full bg-[#27CA40]"></div>
                  </div>
                  <div class="flex-1 bg-[#1E1E1E] rounded-md px-3 py-1 text-white/60 text-xs font-mono truncate">
                    elpolloloco.ph
                  </div>
                  <div class="flex gap-2 text-white/40">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
                  </div>
                </div>
                <!-- Browser Content -->
                <div class="aspect-[16/10] bg-[#1E1E1E] relative overflow-hidden">
                  <img src="/projects/websites/elpolloloco.png" alt="El Pollo Loco PH Website" class="w-full h-full object-cover object-top" loading="lazy" />
                </div>
              </div>
            </a>
            <div class="mt-4 px-2">
              <h3 class="text-white font-bold">El Pollo Loco PH</h3>
              <p class="text-white/50 text-sm">Web Design • F&B • Restaurant</p>
            </div>
          </div>

          <!-- Website 3 - Datafil -->
          <div class="group">
            <a href="https://datafil.netlify.app/" target="_blank" class="block">
              <div class="bg-[#2D2D2D] rounded-xl overflow-hidden shadow-2xl transform group-hover:scale-[1.02] transition-transform duration-300">
                <!-- Browser Chrome -->
                <div class="bg-[#3D3D3D] px-4 py-3 flex items-center gap-3">
                  <div class="flex gap-2">
                    <div class="w-3 h-3 rounded-full bg-[#FF5F56]"></div>
                    <div class="w-3 h-3 rounded-full bg-[#FFBD2E]"></div>
                    <div class="w-3 h-3 rounded-full bg-[#27CA40]"></div>
                  </div>
                  <div class="flex-1 bg-[#1E1E1E] rounded-md px-3 py-1 text-white/60 text-xs font-mono truncate">
                    datafil.netlify.app
                  </div>
                  <div class="flex gap-2 text-white/40">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
                  </div>
                </div>
                <!-- Browser Content -->
                <div class="aspect-[16/10] bg-[#1E1E1E] relative overflow-hidden">
                  <img src="/projects/websites/datafil.png" alt="Datafil Website" class="w-full h-full object-cover object-top" loading="lazy" />
                </div>
              </div>
            </a>
            <div class="mt-4 px-2">
              <h3 class="text-white font-bold">Datafil</h3>
              <p class="text-white/50 text-sm">Web Design • Tech • Corporate</p>
            </div>
          </div>
        </div>

        <!-- DevTools decoration -->
        <div class="absolute bottom-4 left-4 bg-[#1E1E1E] border border-[#3D3D3D] rounded-lg p-3 hidden xl:block">
          <div class="flex items-center gap-4 text-[10px] font-mono text-white/40">
            <span class="text-[#5B7FC4]">Elements</span>
            <span>Console</span>
            <span>Network</span>
            <span>Sources</span>
          </div>
        </div>
      </div>
    </section>

    <!-- About Section - Design Software Interface -->
    <section id="about" class="min-h-screen bg-[#1E1E1E] relative overflow-hidden">
      <!-- Top Menu Bar -->
      <div class="bg-[#2D2D2D] border-b border-[#3D3D3D] px-4 py-2 flex items-center justify-between">
        <div class="flex items-center gap-6">
          <span class="text-white/90 text-sm font-medium">File</span>
          <span class="text-white/60 text-sm">Edit</span>
          <span class="text-white/60 text-sm">View</span>
          <span class="text-white/60 text-sm">Window</span>
          <span class="text-white/60 text-sm">Help</span>
        </div>
        <div class="text-white/40 text-xs font-mono">mary-rudica-profile.psd @ 100%</div>
      </div>

      <div class="flex h-[calc(100vh-40px)]">
        <!-- Left Toolbar -->
        <div class="w-12 bg-[#2D2D2D] border-r border-[#3D3D3D] py-4 flex flex-col items-center gap-2 hidden md:flex">
          <div class="w-8 h-8 bg-[#5B7FC4] rounded flex items-center justify-center cursor-pointer">
            <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
          </div>
          <div class="w-8 h-8 hover:bg-[#3D3D3D] rounded flex items-center justify-center cursor-pointer">
            <svg class="w-4 h-4 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
          </div>
          <div class="w-8 h-8 hover:bg-[#3D3D3D] rounded flex items-center justify-center cursor-pointer">
            <svg class="w-4 h-4 text-white/60" fill="currentColor" viewBox="0 0 24 24"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>
          </div>
          <div class="w-8 h-8 hover:bg-[#3D3D3D] rounded flex items-center justify-center cursor-pointer">
            <svg class="w-4 h-4 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"/></svg>
          </div>
          <div class="border-t border-[#3D3D3D] w-6 my-2"></div>
          <div class="w-6 h-6 rounded bg-[#5B7FC4]"></div>
          <div class="w-6 h-6 rounded bg-white border border-[#3D3D3D]"></div>
        </div>

        <!-- Main Canvas Area -->
        <div class="flex-1 bg-[#1E1E1E] p-4 sm:p-8 overflow-auto relative">
          <!-- Animated Multiplayer Cursors -->
          <div class="absolute inset-0 pointer-events-none overflow-hidden z-30">
            <!-- Cursor 1 - Pink (Mary 2016) -->
            <div class="cursor-1 absolute">
              <svg class="w-4 h-4 text-[#E88FA0] drop-shadow-lg" viewBox="0 0 24 24" fill="currentColor">
                <path d="M5.5 3.21V20.8c0 .45.54.67.85.35l4.86-4.86a.5.5 0 0 1 .35-.15h6.87c.48 0 .72-.58.38-.92L5.94 2.67a.5.5 0 0 0-.44.54z"/>
              </svg>
              <span class="bg-[#E88FA0] text-white text-[10px] px-1.5 py-0.5 rounded ml-1 whitespace-nowrap">Mary 2016</span>
            </div>

            <!-- Cursor 2 - Green (Rudica 2017) -->
            <div class="cursor-2 absolute">
              <svg class="w-4 h-4 text-[#7ECEC5] drop-shadow-lg" viewBox="0 0 24 24" fill="currentColor">
                <path d="M5.5 3.21V20.8c0 .45.54.67.85.35l4.86-4.86a.5.5 0 0 1 .35-.15h6.87c.48 0 .72-.58.38-.92L5.94 2.67a.5.5 0 0 0-.44.54z"/>
              </svg>
              <span class="bg-[#7ECEC5] text-white text-[10px] px-1.5 py-0.5 rounded ml-1 whitespace-nowrap">Rudica 2017</span>
            </div>

            <!-- Cursor 3 - Orange (Princess 2019) -->
            <div class="cursor-3 absolute hidden sm:block">
              <svg class="w-4 h-4 text-[#F4A261] drop-shadow-lg" viewBox="0 0 24 24" fill="currentColor">
                <path d="M5.5 3.21V20.8c0 .45.54.67.85.35l4.86-4.86a.5.5 0 0 1 .35-.15h6.87c.48 0 .72-.58.38-.92L5.94 2.67a.5.5 0 0 0-.44.54z"/>
              </svg>
              <span class="bg-[#F4A261] text-white text-[10px] px-1.5 py-0.5 rounded ml-1 whitespace-nowrap">Princess 2019</span>
            </div>

            <!-- Cursor 4 - Purple (Mary 2022) -->
            <div class="cursor-4 absolute hidden md:block">
              <svg class="w-4 h-4 text-[#A259FF] drop-shadow-lg" viewBox="0 0 24 24" fill="currentColor">
                <path d="M5.5 3.21V20.8c0 .45.54.67.85.35l4.86-4.86a.5.5 0 0 1 .35-.15h6.87c.48 0 .72-.58.38-.92L5.94 2.67a.5.5 0 0 0-.44.54z"/>
              </svg>
              <span class="bg-[#A259FF] text-white text-[10px] px-1.5 py-0.5 rounded ml-1 whitespace-nowrap">Mary 2022</span>
            </div>

            <!-- Cursor 5 - Blue (Mary 2025) -->
            <div class="cursor-5 absolute hidden lg:block">
              <svg class="w-4 h-4 text-[#5B7FC4] drop-shadow-lg" viewBox="0 0 24 24" fill="currentColor">
                <path d="M5.5 3.21V20.8c0 .45.54.67.85.35l4.86-4.86a.5.5 0 0 1 .35-.15h6.87c.48 0 .72-.58.38-.92L5.94 2.67a.5.5 0 0 0-.44.54z"/>
              </svg>
              <span class="bg-[#5B7FC4] text-white text-[10px] px-1.5 py-0.5 rounded ml-1 whitespace-nowrap">Mary 2025</span>
            </div>

            <!-- Click ripples -->
            <div class="click-ripple-1 absolute w-6 h-6 border-2 border-[#E88FA0] rounded-full opacity-0"></div>
            <div class="click-ripple-2 absolute w-6 h-6 border-2 border-[#7ECEC5] rounded-full opacity-0"></div>
            <div class="click-ripple-3 absolute w-6 h-6 border-2 border-[#F4A261] rounded-full opacity-0 hidden sm:block"></div>
          </div>
          <!-- Canvas with profile content -->
          <div class="bg-[#2A2A2A] rounded-lg shadow-2xl max-w-4xl mx-auto border border-[#3D3D3D]">
            <!-- Document Tab -->
            <div class="bg-[#3D3D3D] px-4 py-2 rounded-t-lg flex items-center gap-2">
              <span class="text-white/80 text-sm">designer-profile.ai</span>
              <span class="text-white/40 text-xs">*</span>
            </div>

            <!-- Artboard -->
            <div class="p-6 sm:p-10 bg-gradient-to-br from-[#5B7FC4] to-[#4A6EB3] m-4 rounded-lg relative">
              <!-- Selection handles -->
              <div class="absolute -top-1 -left-1 w-2 h-2 bg-white border border-[#5B7FC4]"></div>
              <div class="absolute -top-1 -right-1 w-2 h-2 bg-white border border-[#5B7FC4]"></div>
              <div class="absolute -bottom-1 -left-1 w-2 h-2 bg-white border border-[#5B7FC4]"></div>
              <div class="absolute -bottom-1 -right-1 w-2 h-2 bg-white border border-[#5B7FC4]"></div>

              <!-- Profile Content -->
              <div class="text-center mb-8">
                <img
                  src="/banner-1.png"
                  alt="Mary Rudica"
                  class="w-full max-w-md mx-auto h-auto mb-4"
                />
                <p class="text-white/80 text-lg">Design Specialist</p>
                <p class="text-white/60 text-sm mt-1">📍 Philippines</p>
              </div>

              <!-- Bio Text Layer -->
              <div class="bg-white/10 backdrop-blur-sm rounded-xl p-4 sm:p-6 mb-6 relative">
                <div class="absolute -top-2 left-4 bg-[#F4A261] text-white text-[10px] px-2 py-0.5 rounded font-mono">TEXT LAYER</div>
                <p class="text-white/90 text-sm sm:text-base leading-relaxed">
                  Creating vibrant, playful designs that make brands stand out. Specializing in F&B marketing,
                  packaging, and social media content that connects with audiences.
                </p>
              </div>

              <!-- Services as Layers -->
              <div class="grid sm:grid-cols-3 gap-3 mb-6">
                <div class="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center group hover:bg-white/20 transition-colors cursor-pointer relative">
                  <div class="absolute top-1 right-1 w-3 h-3 border border-white/30 opacity-0 group-hover:opacity-100"></div>
                  <svg class="w-8 h-8 text-[#7ECEC5] mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"/>
                  </svg>
                  <div class="text-white text-sm font-medium">Brand Identity</div>
                </div>
                <div class="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center group hover:bg-white/20 transition-colors cursor-pointer relative">
                  <div class="absolute top-1 right-1 w-3 h-3 border border-white/30 opacity-0 group-hover:opacity-100"></div>
                  <svg class="w-8 h-8 text-[#F4A261] mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/>
                  </svg>
                  <div class="text-white text-sm font-medium">Video Edits</div>
                </div>
                <div class="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center group hover:bg-white/20 transition-colors cursor-pointer relative">
                  <div class="absolute top-1 right-1 w-3 h-3 border border-white/30 opacity-0 group-hover:opacity-100"></div>
                  <svg class="w-8 h-8 text-[#E88FA0] mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"/>
                  </svg>
                  <div class="text-white text-sm font-medium">Social Media</div>
                </div>
              </div>

              <!-- Stats Row -->
              <div class="flex justify-center gap-6 sm:gap-10">
                <div class="text-center">
                  <div class="text-2xl sm:text-3xl font-black text-white">15+</div>
                  <div class="text-white/60 text-xs">Brands</div>
                </div>
                <div class="text-center">
                  <div class="text-2xl sm:text-3xl font-black text-[#7ECEC5]">50+</div>
                  <div class="text-white/60 text-xs">Projects</div>
                </div>
                <div class="text-center">
                  <div class="text-2xl sm:text-3xl font-black text-[#F4A261]">9 Years</div>
                  <div class="text-white/60 text-xs">Experience</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Panel - Properties & Layers -->
        <div class="w-64 bg-[#2D2D2D] border-l border-[#3D3D3D] hidden lg:block overflow-y-auto">
          <!-- Properties Panel -->
          <div class="border-b border-[#3D3D3D]">
            <div class="px-4 py-2 bg-[#3D3D3D] text-white text-xs font-medium flex items-center justify-between">
              <span>Properties</span>
              <span class="text-white/40">▼</span>
            </div>
            <div class="p-4 space-y-3 text-xs">
              <div class="flex justify-between text-white/60">
                <span>Name:</span>
                <span class="text-white font-mono">Mary Rudica</span>
              </div>
              <div class="flex justify-between text-white/60">
                <span>Role:</span>
                <span class="text-white font-mono">Design Specialist</span>
              </div>
              <div class="flex justify-between text-white/60">
                <span>Location:</span>
                <span class="text-white font-mono">Philippines</span>
              </div>
              <div class="flex justify-between text-white/60">
                <span>Status:</span>
                <span class="text-green-400 font-mono flex items-center gap-1">
                  <span class="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>
                  Available
                </span>
              </div>
            </div>
          </div>

          <!-- Tools/Skills Panel -->
          <div class="border-b border-[#3D3D3D]">
            <div class="px-4 py-2 bg-[#3D3D3D] text-white text-xs font-medium flex items-center justify-between">
              <span>Installed Tools</span>
              <span class="text-white/40">▼</span>
            </div>
            <div class="p-3 space-y-1">
              <div class="flex items-center gap-2 px-2 py-1.5 bg-[#FF9A00]/20 rounded text-xs text-white/80">
                <div class="w-4 h-4 bg-[#FF9A00] rounded-sm flex items-center justify-center text-[8px] text-white font-bold">Ai</div>
                <span>Illustrator</span>
              </div>
              <div class="flex items-center gap-2 px-2 py-1.5 bg-[#31A8FF]/20 rounded text-xs text-white/80">
                <div class="w-4 h-4 bg-[#31A8FF] rounded-sm flex items-center justify-center text-[8px] text-white font-bold">Ps</div>
                <span>Photoshop</span>
              </div>
              <div class="flex items-center gap-2 px-2 py-1.5 bg-[#FF3366]/20 rounded text-xs text-white/80">
                <div class="w-4 h-4 bg-[#FF3366] rounded-sm flex items-center justify-center text-[8px] text-white font-bold">Id</div>
                <span>InDesign</span>
              </div>
              <div class="flex items-center gap-2 px-2 py-1.5 bg-[#A259FF]/20 rounded text-xs text-white/80">
                <div class="w-4 h-4 bg-[#A259FF] rounded-sm flex items-center justify-center text-[8px] text-white font-bold">F</div>
                <span>Figma</span>
              </div>
              <div class="flex items-center gap-2 px-2 py-1.5 bg-[#00C4CC]/20 rounded text-xs text-white/80">
                <div class="w-4 h-4 bg-[#00C4CC] rounded-sm flex items-center justify-center text-[8px] text-white font-bold">C</div>
                <span>Canva</span>
              </div>
            </div>
          </div>

          <!-- Industries/Tags Panel -->
          <div class="border-b border-[#3D3D3D]">
            <div class="px-4 py-2 bg-[#3D3D3D] text-white text-xs font-medium flex items-center justify-between">
              <span>Tags</span>
              <span class="text-white/40">▼</span>
            </div>
            <div class="p-3 flex flex-wrap gap-1">
              <span class="bg-[#5B7FC4]/30 text-[#5B7FC4] text-[10px] px-2 py-1 rounded">F&B</span>
              <span class="bg-[#7ECEC5]/30 text-[#7ECEC5] text-[10px] px-2 py-1 rounded">Beauty</span>
              <span class="bg-[#F4A261]/30 text-[#F4A261] text-[10px] px-2 py-1 rounded">Retail</span>
              <span class="bg-[#E88FA0]/30 text-[#E88FA0] text-[10px] px-2 py-1 rounded">Sports</span>
              <span class="bg-[#FFD700]/30 text-[#FFD700] text-[10px] px-2 py-1 rounded">FMCG</span>
            </div>
          </div>

          <!-- Layers Panel -->
          <div>
            <div class="px-4 py-2 bg-[#3D3D3D] text-white text-xs font-medium flex items-center justify-between">
              <span>Layers</span>
              <span class="text-white/40">▼</span>
            </div>
            <div class="p-2 space-y-1 text-xs">
              <div class="flex items-center gap-2 px-2 py-1.5 bg-[#5B7FC4]/30 rounded text-white">
                <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/></svg>
                <span>profile-card</span>
              </div>
              <div class="flex items-center gap-2 px-2 py-1.5 hover:bg-[#3D3D3D] rounded text-white/60">
                <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/></svg>
                <span>bio-text</span>
              </div>
              <div class="flex items-center gap-2 px-2 py-1.5 hover:bg-[#3D3D3D] rounded text-white/60">
                <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/></svg>
                <span>services-group</span>
              </div>
              <div class="flex items-center gap-2 px-2 py-1.5 hover:bg-[#3D3D3D] rounded text-white/60">
                <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/></svg>
                <span>stats</span>
              </div>
              <div class="flex items-center gap-2 px-2 py-1.5 hover:bg-[#3D3D3D] rounded text-white/40">
                <svg class="w-3 h-3 opacity-50" fill="currentColor" viewBox="0 0 20 20"><path d="M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-14-14z"/></svg>
                <span>background</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Status Bar -->
      <div class="absolute bottom-0 left-0 right-0 bg-[#007ACC] px-4 py-1 flex items-center justify-between text-white text-xs">
        <div class="flex items-center gap-4">
          <span>Ready</span>
          <span class="text-white/60">|</span>
          <span>RGB/8#</span>
        </div>
        <div class="flex items-center gap-4">
          <span>100%</span>
          <span class="text-white/60">|</span>
          <span>Doc: 24.5M/48.2M</span>
        </div>
      </div>
    </section>

    <!-- Contact Section -->
    <section id="contact" class="py-16 sm:py-20 md:py-24 px-4 sm:px-6 bg-[#5B7FC4] relative overflow-hidden">
      <!-- Decorative elements -->
      <div class="absolute inset-0 pointer-events-none">
        <div class="absolute top-10 left-10 w-20 h-20 border-2 border-white/20 rounded-full"></div>
        <div class="absolute bottom-20 right-20 w-32 h-32 border-2 border-white/10 rounded-full"></div>
        <svg class="absolute top-1/4 right-10 w-24 h-24 text-[#F4A261] opacity-30" viewBox="0 0 100 100">
          <path d="M10,50 Q50,10 90,50" fill="none" stroke="currentColor" stroke-width="3"/>
        </svg>
      </div>

      <div class="max-w-3xl mx-auto text-center relative z-10">
        <h2 class="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-6 playful-text font-mono">
          <span>{{ typingText }}</span><span class="typing-cursor">|</span>
        </h2>
        <p class="text-white/80 text-base sm:text-lg mb-8 max-w-xl mx-auto">
          Have a project in mind? I'd love to hear about it. Let's create something amazing together.
        </p>

        <!-- Contact Options -->
        <div class="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
          <a href="mailto:maryrudica.freelance@gmail.com" class="btn bg-white text-[#5B7FC4] border-0 rounded-full px-8 hover:bg-white/90 gap-2 w-full sm:w-auto">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
            </svg>
            Send an Email
          </a>
          <a href="https://behance.net/maryrudica" target="_blank" class="btn btn-outline border-white/30 text-white rounded-full px-8 hover:bg-white/10 hover:border-white/50 gap-2 w-full sm:w-auto">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14h-8.027c.13 3.211 3.483 3.312 4.588 2.029h3.168zm-7.686-4h4.965c-.105-1.547-1.136-2.219-2.477-2.219-1.466 0-2.277.768-2.488 2.219zm-9.574 6.988h-6.466v-14.967h6.953c5.476.081 5.58 5.444 2.72 6.906 3.461 1.26 3.577 8.061-3.207 8.061zm-3.466-8.988h3.584c2.508 0 2.906-3-.312-3h-3.272v3zm3.391 3h-3.391v3.016h3.341c3.055 0 2.868-3.016.05-3.016z"/></svg>
            View Behance
          </a>
        </div>

        <!-- Availability -->
        <div class="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-5 py-2.5">
          <span class="w-2.5 h-2.5 bg-green-400 rounded-full animate-pulse"></span>
          <span class="text-white text-sm">Available Now</span>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="bg-[#4A6EB3] py-8 px-4 sm:px-6">
      <div class="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
        <p class="text-white/70 text-sm">© 2025 Mary Rudica. All rights reserved.</p>

        <!-- Social Links -->
        <div class="flex gap-4">
          <a href="https://behance.net/maryrudica" target="_blank" class="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
            <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14h-8.027c.13 3.211 3.483 3.312 4.588 2.029h3.168zm-7.686-4h4.965c-.105-1.547-1.136-2.219-2.477-2.219-1.466 0-2.277.768-2.488 2.219zm-9.574 6.988h-6.466v-14.967h6.953c5.476.081 5.58 5.444 2.72 6.906 3.461 1.26 3.577 8.061-3.207 8.061zm-3.466-8.988h3.584c2.508 0 2.906-3-.312-3h-3.272v3zm3.391 3h-3.391v3.016h3.341c3.055 0 2.868-3.016.05-3.016z"/></svg>
          </a>
          <a href="#" class="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
            <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
          </a>
          <a href="mailto:maryrudica.freelance@gmail.com" class="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
            <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
            </svg>
          </a>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

// Mary Rudica - Design Specialist Portfolio
// Playful design inspired by her Behance aesthetic

const isScrolled = ref(false)
const scrollOffset = ref(0)

// Typing animation for "Let's Work Together"
const typingText = ref('')
const typingPhrases = [
  "Let's Work Together",
  "Let's Work Together!",
  "Let's Work, Together",
  "Let's Work... Together?",
  "Let's Work Together!!",
  "Lets Work Together",
  "Let's Work 2gether",
  "Let's WORK Together",
  "Let's Work Togetha",
  "Let's Work Together :)",
  "Let's Work 2-gether!",
  "Lets Work, Together!",
  "Let's Workkkk Together",
  "Let's Work Together <3",
  "Let's Work Together!!!",
]
let typingIndex = 0
let charIndex = 0
let isDeleting = false
let typingTimeout = null

const typeText = () => {
  const currentPhrase = typingPhrases[typingIndex]

  if (!isDeleting) {
    // Typing
    typingText.value = currentPhrase.substring(0, charIndex + 1)
    charIndex++

    if (charIndex === currentPhrase.length) {
      // Pause at end before deleting
      isDeleting = true
      typingTimeout = setTimeout(typeText, 2000)
      return
    }
  } else {
    // Deleting
    typingText.value = currentPhrase.substring(0, charIndex - 1)
    charIndex--

    if (charIndex === 0) {
      isDeleting = false
      typingIndex = (typingIndex + 1) % typingPhrases.length
    }
  }

  // Random speed for natural feel
  const speed = isDeleting ? 50 + Math.random() * 30 : 80 + Math.random() * 50
  typingTimeout = setTimeout(typeText, speed)
}

// Manual carousel offsets (for drag and arrow navigation)
const carouselOffsets = ref({
  lawson: 0,
  torrent: 0,
  idim: 0,
  bacsilog: 0,
  sunshine: 0,
  harvest: 0,
  cebuana: 0
})

// Easter egg messages
const easterEggs = ref({
  lawson: '',
  torrent: '',
  idim: '',
  bacsilog: '',
  sunshine: '',
  harvest: '',
  cebuana: ''
})

// Fun messages for each direction
const easterEggMessages = {
  left: [
    "Whoa there, time traveler! No designs before this.",
    "You've hit the artboard boundary!",
    "Nothing here but empty canvas...",
    "Ctrl+Z won't help you here!",
    "The void stares back. Creatively.",
    "Error 404: More designs not found",
    "You've unlocked: Designer's Block!",
  ],
  right: [
    "That's a wrap! Like a burrito of creativity.",
    "You've seen it all! Now hire me?",
    "End of the line, design detective!",
    "Plot twist: there's no more designs!",
    "You scrolled so far, you found this Easter egg!",
    "Achievement unlocked: Scroll Master!",
    "The end. Or is it? (It is.)",
  ]
}

// Get random message
const getRandomMessage = (direction) => {
  const messages = easterEggMessages[direction]
  return messages[Math.floor(Math.random() * messages.length)]
}

// Check bounds and show easter eggs
const checkEasterEgg = (carouselName, imageCount) => {
  const offset = carouselOffsets.value[carouselName]
  // Show easter egg after ~2 clicks past visible images
  const maxRight = 1000

  if (offset > 400) {
    easterEggs.value[carouselName] = getRandomMessage('left')
  } else if (offset < -maxRight) {
    easterEggs.value[carouselName] = getRandomMessage('right')
  } else {
    easterEggs.value[carouselName] = ''
  }
}

// Drag state
const isDragging = ref(false)
const dragStart = ref({ x: 0, carousel: '' })
const dragStartOffset = ref(0)

// Start dragging
const startDrag = (e, carouselName) => {
  isDragging.value = true
  dragStart.value = {
    x: e.type.includes('touch') ? e.touches[0].clientX : e.clientX,
    carousel: carouselName
  }
  dragStartOffset.value = carouselOffsets.value[carouselName]
}

// During drag
const onDrag = (e) => {
  if (!isDragging.value) return
  const currentX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX
  const diff = currentX - dragStart.value.x
  carouselOffsets.value[dragStart.value.carousel] = dragStartOffset.value + diff
}

// End drag
const endDrag = () => {
  isDragging.value = false
}

// Arrow navigation (scroll by ~500px per click)
// Image counts for each carousel
const imageCounts = {
  lawson: 6,
  torrent: 6,
  idim: 6,
  bacsilog: 8,
  sunshine: 6,
  harvest: 6,
  cebuana: 6
}

const scrollCarousel = (carouselName, direction) => {
  const scrollAmount = 520
  carouselOffsets.value[carouselName] += direction * scrollAmount
  checkEasterEgg(carouselName, imageCounts[carouselName])
}

// Project Images
const lawsonImages = [
  '/projects/lawson/[48]-Sicilian-Salad-Poster.jpg',
  '/projects/lawson/A4-Orange-Chicken.jpg',
  '/projects/lawson/Avocado-Cookie-1.jpg',
  '/projects/lawson/Banoffee-2.jpg',
  '/projects/lawson/Chicken-BBQ.jpg',
  '/projects/lawson/Choco-Hazelnut-Muragotto-4.jpg'
]

const torrentImages = [
  '/projects/torrent/Ahaglow---capture-that-natural-glow.jpg',
  '/projects/torrent/choose-your-protector.jpg',
  '/projects/torrent/claw-machine1.jpg',
  '/projects/torrent/dewsoft-timeless-beauty-op01.jpg',
  '/projects/torrent/torrent-christmas.jpg',
  '/projects/torrent/Torrent---Skincare-Bingo.jpg'
]

const idimImages = [
  '/projects/idim/(00101) IDIM-do-you-dip-your-cookies.jpg',
  '/projects/idim/(00103) IDIM-we-got-featured.jpg',
  '/projects/idim/IDIM-Aug-Cover-Photo.jpg',
  '/projects/idim/Make-this-Volcano-cake-A4.jpg',
  '/projects/idim/VIP-day-op02.jpg',
  '/projects/idim/you-make-my-cheese-tart-melt-op03.jpg'
]

const sunshineImages = [
  '/projects/sunshine/always-thinking-about-you.jpg',
  '/projects/sunshine/family-meal-plan.jpg',
  '/projects/sunshine/SUNSHINE-balagtasan.jpg',
  '/projects/sunshine/Sunshine-Christmas-Greeting-Card-op03.jpg',
  '/projects/sunshine/SUNSHINE-Pastaym-pang-mommies.jpg',
  '/projects/sunshine/tatay-ko-hero-ko.jpg'
]

const harvestImages = [
  '/projects/harvest/best-in-health-best-in-taste.jpg',
  '/projects/harvest/choose-your-toppings.jpg',
  '/projects/harvest/earth-hour.jpg',
  '/projects/harvest/gym-locker.jpg',
  '/projects/harvest/my-workout-buddy.jpg',
  '/projects/harvest/Oats-for-bfast.jpg'
]

const cebuanaImages = [
  '/projects/cebuana/atram.jpg',
  '/projects/cebuana/cebyahemazing.jpg',
  '/projects/cebuana/instant-grat.jpg',
  '/projects/cebuana/ipon-moves-1.jpg',
  '/projects/cebuana/ipon-moves-2.jpg',
  '/projects/cebuana/ipon-moves-3.jpg'
]

const bacsilogImages = [
  '/projects/bacsilog/baconatomy.jpg',
  '/projects/bacsilog/cup-3.jpg',
  '/projects/bacsilog/handbook.jpg',
  '/projects/bacsilog/menu.jpg',
  '/projects/bacsilog/promo-1.jpg',
  '/projects/bacsilog/promo-2.jpg',
  '/projects/bacsilog/promo-3.jpg',
  '/projects/bacsilog/promo-4.jpg'
]

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50
  scrollOffset.value = window.scrollY
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })

  // Start typing animation
  typeText()

  // Drag event listeners
  window.addEventListener('mousemove', onDrag)
  window.addEventListener('mouseup', endDrag)
  window.addEventListener('touchmove', onDrag)
  window.addEventListener('touchend', endDrag)

  // Smooth scroll for navigation links
  setTimeout(() => {
    const navLinks = document.querySelectorAll('a[href^="#"]')
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        const targetId = link.getAttribute('href')
        if (!targetId || targetId === '#') return

        e.preventDefault()
        const targetElement = document.querySelector(targetId)
        if (targetElement) {
          const offsetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - 80
          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          })
        }
      })
    })
  }, 100)
})

onUnmounted(() => {
  window.removeEventListener('mousemove', onDrag)
  window.removeEventListener('mouseup', endDrag)
  window.removeEventListener('touchmove', onDrag)
  window.removeEventListener('touchend', endDrag)
  window.removeEventListener('scroll', handleScroll)
  if (typingTimeout) clearTimeout(typingTimeout)
})
</script>

<style scoped>
/* Carousel Arrow Buttons */
.carousel-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 30;
  width: 48px;
  height: 48px;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(8px);
  border: none;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  opacity: 0;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.15);
  color: #333;
}

.carousel-arrow:hover {
  background: white;
  transform: translateY(-50%) scale(1.1);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
}

.carousel-arrow-left {
  left: 20px;
}

.carousel-arrow-right {
  right: 20px;
}

.group\/carousel:hover .carousel-arrow {
  opacity: 1;
}

/* Easter Egg Cards - Nike Bold Style */
.easter-egg-card {
  flex-shrink: 0;
  width: 288px; /* w-72 */
  aspect-ratio: 3/4;
  border-radius: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  overflow: hidden;
}

@media (min-width: 640px) {
  .easter-egg-card {
    width: 384px; /* sm:w-96 */
    border-radius: 1.5rem;
  }
}

@media (min-width: 768px) {
  .easter-egg-card {
    width: 500px; /* md:w-[500px] */
    border-radius: 1.5rem;
  }
}

.easter-egg-text {
  font-size: clamp(2rem, 8vw, 4rem);
  font-weight: 900;
  text-transform: uppercase;
  color: white;
  text-align: center;
  line-height: 0.9;
  letter-spacing: -0.03em;
  transform: scaleY(1.2) scaleX(0.9);
  text-shadow: 2px 2px 0 rgba(0, 0, 0, 0.2);
}

/* Typing cursor animation */
.typing-cursor {
  animation: blink 0.7s infinite;
  font-weight: 100;
}

@keyframes blink {
  0%, 50% { opacity: 1; }
  51%, 100% { opacity: 0; }
}

/* Playful text effect */
.playful-text {
  text-shadow: 4px 4px 0 rgba(0, 0, 0, 0.1);
}

/* Floating animations */
@keyframes floating {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

@keyframes floatingSlow {
  0%, 100% {
    transform: translateY(0) rotate(0deg);
  }
  50% {
    transform: translateY(-15px) rotate(3deg);
  }
}

.floating-animation {
  animation: floating 3s ease-in-out infinite;
}

.floating-slow {
  animation: floatingSlow 5s ease-in-out infinite;
}

/* Smooth scroll */
html {
  scroll-behavior: smooth;
}

/* Carousel tracks */
.carousel-track {
  will-change: transform;
  transition: transform 0.1s ease-out;
}

/* Hide scrollbar for carousel */
.carousel-track::-webkit-scrollbar {
  display: none;
}

/* Multiplayer Cursor Animations */
@keyframes cursorMove1 {
  0% { top: 15%; left: 20%; }
  15% { top: 25%; left: 35%; }
  30% { top: 40%; left: 25%; }
  45% { top: 55%; left: 45%; }
  60% { top: 35%; left: 55%; }
  75% { top: 20%; left: 40%; }
  100% { top: 15%; left: 20%; }
}

@keyframes cursorMove2 {
  0% { top: 60%; left: 70%; }
  20% { top: 45%; left: 55%; }
  40% { top: 30%; left: 65%; }
  60% { top: 50%; left: 45%; }
  80% { top: 70%; left: 60%; }
  100% { top: 60%; left: 70%; }
}

@keyframes cursorMove3 {
  0% { top: 30%; left: 60%; }
  25% { top: 50%; left: 70%; }
  50% { top: 65%; left: 50%; }
  75% { top: 45%; left: 35%; }
  100% { top: 30%; left: 60%; }
}

@keyframes cursorMove4 {
  0% { top: 70%; left: 30%; }
  20% { top: 55%; left: 20%; }
  40% { top: 40%; left: 40%; }
  60% { top: 25%; left: 30%; }
  80% { top: 50%; left: 15%; }
  100% { top: 70%; left: 30%; }
}

@keyframes cursorMove5 {
  0% { top: 45%; left: 50%; }
  15% { top: 35%; left: 60%; }
  35% { top: 55%; left: 70%; }
  55% { top: 65%; left: 55%; }
  75% { top: 50%; left: 40%; }
  100% { top: 45%; left: 50%; }
}

@keyframes clickRipple1 {
  0%, 45%, 100% { opacity: 0; transform: scale(0.5); top: 25%; left: 35%; }
  50% { opacity: 1; transform: scale(1); }
  65% { opacity: 0; transform: scale(2); }
}

@keyframes clickRipple2 {
  0%, 55%, 100% { opacity: 0; transform: scale(0.5); top: 45%; left: 55%; }
  60% { opacity: 1; transform: scale(1); }
  75% { opacity: 0; transform: scale(2); }
}

@keyframes clickRipple3 {
  0%, 35%, 100% { opacity: 0; transform: scale(0.5); top: 50%; left: 70%; }
  40% { opacity: 1; transform: scale(1); }
  55% { opacity: 0; transform: scale(2); }
}

.cursor-1 {
  animation: cursorMove1 12s ease-in-out infinite;
}

.cursor-2 {
  animation: cursorMove2 10s ease-in-out infinite;
}

.cursor-3 {
  animation: cursorMove3 14s ease-in-out infinite;
}

.cursor-4 {
  animation: cursorMove4 11s ease-in-out infinite;
}

.cursor-5 {
  animation: cursorMove5 13s ease-in-out infinite;
}

.click-ripple-1 {
  animation: clickRipple1 12s ease-out infinite;
}

.click-ripple-2 {
  animation: clickRipple2 10s ease-out infinite;
}

.click-ripple-3 {
  animation: clickRipple3 14s ease-out infinite;
}

.carousel-track {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
