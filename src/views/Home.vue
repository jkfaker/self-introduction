<script setup lang="ts">
import { ref, onMounted } from 'vue';
import RadarChart from '@/components/RadarChart.vue';
import Terminal from '@/components/Terminal.vue';
import { User, Mail, GraduationCap, MapPin, ShieldAlert, Award } from 'lucide-vue-next';

// 5 dimensions: Coding, Product, Deployment, Collaboration, Self-learning
const skillValues = [92, 88, 95, 82, 90];
const hoveredSkill = ref<number | null>(null);

const skillDescriptions = [
  {
    title: '代码力 (Coding Proficiency)',
    desc: '精通 Vue 3 组合式 API 及 TypeScript，能编写高内聚低耦合的代码体，擅长手写现代 CSS/Tailwind 霓虹毛玻璃动效。',
    level: '92%'
  },
  {
    title: '产品力 (Product Thinking)',
    desc: '紧贴校园痛点（如：场所审批繁琐、每日查寝GPS漂移），能将行政诉求拆解并落地的产品设计思维。',
    level: '88%'
  },
  {
    title: '落地力 (Engineering Delivery)',
    desc: '项目不是摆设，大三至大四研发的多个系统已部署学校内网真实运行，累计服务 10,000+ 师生，运行平稳。',
    level: '95%'
  },
  {
    title: '协同力 (Collaboration)',
    desc: '与学校学生处老师及宿管科密切配合，参与多次敏捷会议，深入实际工作场景，协同各方快速推进功能迭代。',
    level: '82%'
  },
  {
    title: '自研力 (Self-learning & Grit)',
    desc: '大学四年间自辟蹊径、独立交付全套校园微服务。极强的自制力与探索精神，面对复杂问题能自研算法（如定位检验）攻克。',
    level: '90%'
  }
];

const handleHover = (idx: number | null) => {
  hoveredSkill.value = idx;
};

// Slogan typist animation effect
const sloganText = '用技术重构校园行政效率，用代码见证青年开发者的匠心与蜕变。';
const sloganTyped = ref('');
onMounted(() => {
  let charIdx = 0;
  const typist = setInterval(() => {
    if (charIdx < sloganText.length) {
      sloganTyped.value += sloganText.charAt(charIdx);
      charIdx++;
    } else {
      clearInterval(typist);
    }
  }, 55);
});
</script>

<template>
  <div class="space-y-12 animate-slide-up">
    <!-- Top Hero Section: Split double column layout -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      
      <!-- Left Column: Personal Geek ID Card (45%) -->
      <div class="lg:col-span-5 glass-panel p-6 rounded-2xl neon-glow-violet flex flex-col justify-between shimmer-overlay">
        <div>
          <!-- Top Badge decoration -->
          <div class="flex items-center justify-between mb-6">
            <span class="cyber-badge cyber-badge-violet">FULLSTACK DEVELOPER</span>
            <span class="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse"></span>
          </div>

          <!-- Avatar & Glitch Container -->
          <div class="flex flex-col items-center text-center mt-2 mb-6">
            <!-- Simulated geek styled avatar border -->
            <div class="w-20 h-20 rounded-2xl bg-gradient-to-tr from-violet-600 to-indigo-600 p-0.5 shadow-[0_0_20px_rgba(124,58,237,0.3)] relative overflow-hidden group">
              <!-- Inside simulated console avatar shape -->
              <div class="w-full h-full bg-[#030712] rounded-[14px] flex items-center justify-center font-mono font-bold text-slate-100 text-lg group-hover:scale-105 transition-transform duration-300">
                &lt;DEV/&gt;
              </div>
            </div>
            <h2 class="text-xl font-outfit font-extrabold text-slate-50 mt-4 tracking-wider">校园全栈研习生</h2>
            <p class="text-xs text-indigo-400 font-mono mt-1">GUEST@CYBER-RESUME</p>
          </div>

          <!-- Bio Attributes Grid -->
          <div class="space-y-4 border-t border-slate-900 pt-6 text-xs text-slate-400">
            <div class="flex items-center gap-3">
              <User class="w-4 h-4 text-violet-400 shrink-0" />
              <span>应届毕业生 / 2026年 7月毕业</span>
            </div>
            <div class="flex items-center gap-3">
              <GraduationCap class="w-4 h-4 text-violet-400 shrink-0" />
              <span>计算机与商务信息学院 / 专攻全栈前端</span>
            </div>
            <div class="flex items-center gap-3">
              <MapPin class="w-4 h-4 text-violet-400 shrink-0" />
              <span>求职意向：全栈开发工程师 / 高级前端工程师</span>
            </div>
            <div class="flex items-center gap-3">
              <Mail class="w-4 h-4 text-violet-400 shrink-0" />
              <span>developer@campus-hub.cn</span>
            </div>
          </div>
        </div>

        <div class="mt-8 border-t border-slate-900 pt-4 flex items-center justify-between text-[10px] font-mono text-slate-500">
          <span>SECURE PROTOCOL</span>
          <span>SHA-256 COMPLIANT</span>
        </div>
      </div>

      <!-- Right Column: Interactive Skills Pentagon & Radar chart (55%) -->
      <div class="lg:col-span-7 glass-panel p-6 rounded-2xl neon-glow-emerald flex flex-col justify-between shimmer-overlay">
        <div>
          <!-- Header and descriptions -->
          <div class="flex items-center gap-2 mb-4">
            <Award class="w-5 h-5 text-emerald-400" />
            <h3 class="font-outfit font-bold text-slate-100 tracking-wider">五维全能架构图谱</h3>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <!-- Left Side inside view: SVG Radar -->
            <div class="md:col-span-6 flex justify-center">
              <RadarChart 
                :values="skillValues" 
                :hoveredIndex="hoveredSkill"
                @hoverPoint="handleHover"
              />
            </div>

            <!-- Right Side inside view: Dynamic interactive skill detail card -->
            <div class="md:col-span-6 space-y-4">
              <p class="text-xs text-slate-400 leading-relaxed font-medium">
                将鼠标移到雷达图的各个顶点，或者移到下方卡片上，可查看针对该维度的详细剖析。
              </p>

              <!-- Dynamic card box -->
              <div 
                v-if="hoveredSkill !== null"
                class="bg-indigo-950/20 border border-indigo-900/50 p-4 rounded-xl space-y-2 animate-fade-in"
              >
                <div class="flex items-center justify-between">
                  <h4 class="text-xs font-bold text-slate-100 uppercase tracking-wider">{{ skillDescriptions[hoveredSkill].title }}</h4>
                  <span class="text-xs font-mono font-extrabold text-emerald-400 bg-emerald-950/30 px-1.5 py-0.5 rounded">{{ skillDescriptions[hoveredSkill].level }}</span>
                </div>
                <p class="text-[11px] text-slate-300 leading-relaxed font-sans">{{ skillDescriptions[hoveredSkill].desc }}</p>
              </div>

              <!-- Default display when nothing is hovered -->
              <div 
                v-else
                class="bg-slate-950/40 border border-slate-900 p-4 rounded-xl space-y-2 text-center"
              >
                <ShieldAlert class="w-6 h-6 text-slate-600 mx-auto" />
                <h4 class="text-xs font-bold text-slate-500 uppercase tracking-wider">等待选择维度</h4>
                <p class="text-[11px] text-slate-500 leading-relaxed">悬停或点击雷达图上的小圆点查看深度剖析</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Capability quick selector badges -->
        <div class="flex flex-wrap gap-2 border-t border-slate-900 pt-6">
          <span 
            v-for="(name, idx) in ['代码力', '产品力', '落地力', '协同力', '自研力']" 
            :key="idx"
            @mouseenter="handleHover(idx)"
            @mouseleave="handleHover(null)"
            :class="[
              hoveredSkill === idx 
                ? 'bg-indigo-600 text-white border-indigo-500 scale-105 shadow-md shadow-indigo-600/20' 
                : 'bg-slate-950/80 text-slate-400 border-slate-900 hover:text-slate-200 hover:border-slate-800'
            ]"
            class="cyber-badge border cursor-pointer select-none text-[10px] py-1 px-3 rounded-lg transition-all duration-300 font-sans"
          >
            {{ name }}
          </span>
        </div>
      </div>
    </div>

    <!-- Slogan Banner with typing animation -->
    <div class="glass-panel py-6 px-8 rounded-xl text-center border-l-4 border-l-indigo-500">
      <p class="font-outfit font-extrabold text-lg md:text-xl text-slate-100 tracking-wider min-h-[28px]">
        {{ sloganTyped }}<span class="animate-ping font-light">|</span>
      </p>
    </div>

    <!-- Bottom CLI console window shell -->
    <div class="space-y-3">
      <div class="flex items-center justify-between text-xs text-slate-500 font-mono px-1">
        <span>INTERACTIVE CORE SHELL</span>
        <span>V1.0.0 STABLE</span>
      </div>
      <Terminal />
    </div>
  </div>
</template>
