<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { Terminal as TerminalIcon, Github, Globe } from 'lucide-vue-next';

const sysTime = ref(new Date().toLocaleTimeString());
const runtimeSeconds = ref(0);
let timer: NodeJS.Timeout;

onMounted(() => {
  timer = setInterval(() => {
    sysTime.value = new Date().toLocaleTimeString();
    runtimeSeconds.value++;
  }, 1000);
});

onUnmounted(() => {
  clearInterval(timer);
});
</script>

<template>
  <footer class="w-full glass-panel border-b-0 border-x-0 py-6 px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-4 text-slate-500 font-mono text-[10px] backdrop-blur-md mt-16 select-none z-10">
    <!-- Left Column: Sys Status -->
    <div class="flex items-center gap-3">
      <div class="flex items-center gap-1.5">
        <span class="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></span>
        <span class="text-emerald-500 font-semibold uppercase tracking-wider">SYSTEM ONLINE</span>
      </div>
      <span class="text-slate-800">|</span>
      <span>LATENCY: <strong class="text-indigo-400">12ms</strong></span>
      <span class="text-slate-800">|</span>
      <span>UPTIME: <strong class="text-indigo-400">{{ runtimeSeconds }}s</strong></span>
    </div>

    <!-- Center Column: Copyright -->
    <div class="text-center text-slate-500/80 font-sans">
      &copy; {{ new Date().getFullYear() }} CYBER.RESUME. Built with <span class="text-indigo-500/80">♥</span> Vue 3 & Cloudflare
    </div>

    <!-- Right Column: Links & Tickers -->
    <div class="flex items-center gap-4">
      <a 
        href="https://github.com" 
        target="_blank" 
        class="text-slate-500 hover:text-slate-200 transition-colors duration-300"
      >
        <Github class="w-4 h-4" />
      </a>
      <a 
        href="#" 
        class="text-slate-500 hover:text-slate-200 transition-colors duration-300"
      >
        <Globe class="w-4 h-4" />
      </a>
      <div class="flex items-center gap-1 text-slate-500/80">
        <TerminalIcon class="w-3.5 h-3.5" />
        <span>SYS TIME: {{ sysTime }}</span>
      </div>
    </div>
  </footer>
</template>
