<script setup lang="ts">
import Navbar from '@/components/Navbar.vue';
import Footer from '@/components/Footer.vue';
</script>

<template>
  <div class="min-h-screen bg-cyber-dark text-slate-300 flex flex-col relative overflow-x-hidden font-sans select-none selection:bg-indigo-500/30 selection:text-indigo-200">
    <!-- Cyber Grid Background decoration (strictly non-interactive aesthetic layer) -->
    <div class="absolute inset-0 bg-grid-line opacity-20 pointer-events-none z-0"></div>
    
    <!-- Neon Radial Aurora Blur Glows -->
    <div class="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-violet-600/5 rounded-full filter blur-[120px] pointer-events-none select-none z-0"></div>
    <div class="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-emerald-600/5 rounded-full filter blur-[120px] pointer-events-none select-none z-0"></div>
    <div class="absolute top-[40%] right-[-20%] w-[600px] h-[600px] bg-indigo-600/5 rounded-full filter blur-[150px] pointer-events-none select-none z-0"></div>

    <Navbar />

    <!-- Main Content Frame with Cinema router-transition -->
    <main class="flex-1 w-full max-w-6xl mx-auto px-4 md:px-8 py-24 md:py-28 z-10 flex flex-col justify-center">
      <router-view v-slot="{ Component }">
        <transition name="fade-slide" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>

    <Footer />
  </div>
</template>

<style>
/* Cinema route fluid fade slide animation */
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
}
.fade-slide-enter-from {
  opacity: 0;
  transform: translateY(16px);
}
.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(-16px);
}
</style>
