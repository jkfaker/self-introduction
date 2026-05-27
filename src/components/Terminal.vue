<script setup lang="ts">
import { ref, nextTick } from 'vue';
import { useRouter } from 'vue-router';
import { Terminal as TerminalIcon, CornerDownLeft } from 'lucide-vue-next';

const router = useRouter();
const inputCmd = ref('');
const terminalLogs = ref<string[]>([
  '<span class="text-indigo-400">System initialized. Welcome to Cyber-Resume Terminal.</span>',
  'Type <span class="text-emerald-400 font-bold">"help"</span> to view a list of available command strings.',
  ' '
]);
const terminalBody = ref<HTMLElement | null>(null);

const executeCommand = async () => {
  const rawInput = inputCmd.value.trim();
  if (!rawInput) return;
  
  const cmd = rawInput.toLowerCase();
  terminalLogs.value.push(`<span class="text-indigo-400">guest@cyber-resume:~$</span> <span class="text-slate-100">${rawInput}</span>`);
  
  switch(cmd) {
    case 'help':
      terminalLogs.value.push(
        '  <span class="text-slate-500 font-semibold">Available commands:</span>',
        '  - <span class="text-indigo-400 font-semibold">help</span>:       Show this command catalog',
        '  - <span class="text-indigo-400 font-semibold">skills</span>:     Navigate to technical skill圖譜',
        '  - <span class="text-indigo-400 font-semibold">projects</span>:   Navigate to projects showcase',
        '  - <span class="text-indigo-400 font-semibold">timeline</span>:   Navigate to developer growth time-line',
        '  - <span class="text-indigo-400 font-semibold">contact</span>:    Navigate to interview invitation & offer card',
        '  - <span class="text-indigo-400 font-semibold">clear</span>:      Clear the terminal window logs'
      );
      break;
    case 'skills':
      terminalLogs.value.push('  <span class="text-emerald-500">Routing to Tech Stack...</span>');
      setTimeout(() => router.push('/skills'), 400);
      break;
    case 'projects':
      terminalLogs.value.push('  <span class="text-emerald-500">Routing to Campus Projects...</span>');
      setTimeout(() => router.push('/projects'), 400);
      break;
    case 'timeline':
      terminalLogs.value.push('  <span class="text-emerald-500">Routing to Growth Chronology...</span>');
      setTimeout(() => router.push('/timeline'), 400);
      break;
    case 'contact':
      terminalLogs.value.push('  <span class="text-emerald-500">Routing to Offer generator...</span>');
      setTimeout(() => router.push('/contact'), 400);
      break;
    case 'clear':
      terminalLogs.value = [];
      break;
    default:
      terminalLogs.value.push(`  <span class="text-rose-500">Command not found: "${rawInput}". Type "help" to list instructions.</span>`);
  }
  
  inputCmd.value = '';
  await nextTick();
  if (terminalBody.value) {
    terminalBody.value.scrollTop = terminalBody.value.scrollHeight;
  }
};
</script>

<template>
  <div class="glass-panel p-4 rounded-xl border border-slate-800/80 font-mono shadow-2xl relative overflow-hidden shimmer-overlay">
    <!-- Top Bar decorations -->
    <div class="flex items-center justify-between border-b border-slate-900 pb-2 mb-3">
      <div class="flex items-center gap-1.5 select-none">
        <TerminalIcon class="w-3.5 h-3.5 text-indigo-400" />
        <span class="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">CYBER CONSOLE SHELL</span>
      </div>
      <div class="flex items-center gap-1.5 select-none">
        <span class="w-2.5 h-2.5 rounded-full bg-rose-500/20 border border-rose-500/40"></span>
        <span class="w-2.5 h-2.5 rounded-full bg-amber-500/20 border border-amber-500/40"></span>
        <span class="w-2.5 h-2.5 rounded-full bg-emerald-500/20 border border-emerald-500/40"></span>
      </div>
    </div>

    <!-- Logs Body -->
    <div 
      ref="terminalBody" 
      class="h-40 overflow-y-auto space-y-1.5 text-xs text-slate-300 leading-relaxed font-mono"
    >
      <div v-for="(log, idx) in terminalLogs" :key="idx" v-html="log"></div>
    </div>

    <!-- Interactive Input Prompt -->
    <div class="flex items-center text-xs mt-3 border-t border-slate-900/60 pt-3">
      <span class="text-indigo-400 font-bold mr-2 select-none">guest@cyber-resume:~$</span>
      <input 
        v-model="inputCmd" 
        @keyup.enter="executeCommand"
        class="bg-transparent border-none outline-none flex-1 text-slate-100 placeholder-slate-700 font-mono"
        placeholder="type 'help' to see catalog..."
      />
      <CornerDownLeft class="w-3.5 h-3.5 text-slate-700 pointer-events-none select-none" />
    </div>
  </div>
</template>
