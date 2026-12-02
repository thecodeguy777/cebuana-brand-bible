<script setup>
// Mary's original hero, lifted from the classic page so the forest walk can open with it.
// It emits `go` with 'start', 'work', 'about' or 'contact' instead of jumping to page anchors.
const emit = defineEmits(['go'])
const banner = `${import.meta.env.BASE_URL}banner-1.png`
</script>

<template>
  <div class="hero-root bg-[#5B7FC4] text-white">
    <nav class="absolute top-0 left-0 right-0 z-20 px-4 sm:px-6 py-4">
      <div class="max-w-7xl mx-auto flex items-center justify-between">
        <!-- Logo -->
        <a href="#" @click.prevent="emit('go', 'start')" class="text-white font-bold text-xl tracking-tight">
          <span class="text-white">mary</span><span class="text-[#7ECEC5]">rudica</span>
        </a>

        <!-- Nav Links - Desktop -->
        <div class="hidden md:flex items-center gap-8">
          <a href="#work" @click.prevent="emit('go', 'work')" class="text-white/80 hover:text-white text-sm font-medium transition-colors">Work</a>
          <a href="#about" @click.prevent="emit('go', 'about')" class="text-white/80 hover:text-white text-sm font-medium transition-colors">About</a>
          <a href="#contact" @click.prevent="emit('go', 'contact')" class="text-white/80 hover:text-white text-sm font-medium transition-colors">Contact</a>
        </div>

        <!-- CTA -->
        <a href="#contact" @click.prevent="emit('go', 'contact')" class="btn btn-sm bg-white text-[#5B7FC4] border-0 rounded-full px-5 hover:bg-white/90">
          Hire Me
        </a>
      </div>
    </nav>

    <section class="h-full flex items-center justify-center px-4 sm:px-6 pt-20 pb-12 relative">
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
            :src="banner"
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
          <a href="#work" @click.prevent="emit('go', 'start')" class="btn bg-white text-[#5B7FC4] border-0 rounded-full px-8 hover:bg-white/90 gap-2">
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
  </div>
</template>

<style scoped>
.hero-root { position: relative; height: 100%; overflow: hidden; }

@keyframes floating {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}
@keyframes floatingSlow {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-15px) rotate(3deg); }
}
.floating-animation { animation: floating 3s ease-in-out infinite; }
.floating-slow { animation: floatingSlow 5s ease-in-out infinite; }
</style>
