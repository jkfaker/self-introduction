<script setup lang="ts">
import { ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { Menu, X, Cpu } from 'lucide-vue-next';

const router = useRouter();
const route = useRoute();
const isMobileMenuOpen = ref(false);

const navItems = [
  { name: '个人名片', path: '/' },
  { name: '技术储备', path: '/skills' },
  { name: '砺剑录', path: '/projects' },
  { name: '进化轨迹', path: '/timeline' },
  { name: '意向联络', path: '/contact' }
];

const navigateTo = (path: string) => {
  router.push(path);
  isMobileMenuOpen.value = false;
};

const isActive = (path: string) => {
  return route.path === path;
};
</script>

<template>
  <nav class="fixed top-0 left-0 right-0 z-50 h-16 glass-panel border-t-0 border-x-0 flex items-center justify-between px-6 md:px-12 backdrop-blur-md">
    <!-- Brand Logo -->
    <div 
      @click="navigateTo('/')" 
      class="flex items-center gap-2 cursor-pointer group select-none"
    >
      <Cpu class="w-5 h-5 text-indigo-400 group-hover:rotate-90 transition-transform duration-500" />
      <span class="font-outfit font-extrabold tracking-widest text-sm text-slate-100 group-hover:text-indigo-400 transition-colors">
        CYBER<span class="text-indigo-500">.</span>RESUME
      </span>
    </div>

    <!-- Desktop Navigation Links -->
    <div class="hidden md:flex items-center gap-8">
      <button 
        v-for="item in navItems" 
        :key="item.path"
        @click="navigateTo(item.path)"
        :class="[
          isActive(item.path) 
            ? 'text-indigo-400 font-semibold' 
            : 'text-slate-400 hover:text-slate-100 font-medium'
        ]"
        class="text-xs tracking-wider transition-colors duration-300 relative py-1"
      >
        {{ item.name }}
        <!-- Slider active underline indicator -->
        <span 
          v-if="isActive(item.path)"
          class="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-violet-500 to-indigo-500 rounded-full animate-fade-in"
        ></span>
      </button>
    </div>

    <!-- Mobile Menu Toggle Button -->
    <button 
      @click="isMobileMenuOpen = !isMobileMenuOpen"
      class="md:hidden text-slate-400 hover:text-slate-100 p-1 rounded-lg focus:outline-none"
    >
      <Menu v-if="!isMobileMenuOpen" class="w-5 h-5" />
      <X v-else class="w-5 h-5" />
    </button>

    <!-- Mobile Fullscreen Dropdown Menu -->
    <transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 translate-y-[-10px]"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 translate-y-[-10px]"
    >
      <div 
        v-if="isMobileMenuOpen" 
        class="absolute top-16 left-0 right-0 glass-panel border-x-0 border-b border-t-0 p-6 flex flex-col gap-4 md:hidden"
      >
        <button 
          v-for="item in navItems" 
          :key="item.path"
          @click="navigateTo(item.path)"
          :class="[
            isActive(item.path) 
              ? 'text-indigo-400 font-bold bg-indigo-950/20 border-l-2 border-indigo-500 pl-3' 
              : 'text-slate-400 hover:text-slate-100 pl-3'
          ]"
          class="text-sm text-left py-2 rounded transition-all tracking-wider"
        >
          {{ item.name }}
        </button>
      </div>
    </transition>
  </nav>
</template>
