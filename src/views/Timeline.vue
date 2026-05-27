<script setup lang="ts">
import { Trophy, Compass, Shield, Zap } from 'lucide-vue-next';

interface TimelineItem {
  level: string;
  year: string;
  title: string;
  icon: typeof Trophy;
  badgeClass: string;
  glowClass: string;
  goal: string;
  achievement: string;
  takeaway: string;
}

const levels: TimelineItem[] = [
  {
    level: 'LEVEL 1',
    year: '大一 (Freshman) - 破土而出',
    title: '行政痛点感知与极简自动化',
    icon: Compass,
    badgeClass: 'cyber-badge-cyan',
    glowClass: 'neon-glow-emerald',
    goal: '初入校园，发现学生处与辅导员老师在日常工作中常需手动收集海量表格（如困难生登记），复制粘贴繁琐不堪，极易错漏。',
    achievement: '利用原生 JavaScript 与轻量级后端，搭建了第一个“辅导员基础问卷 Excel 编译脚本”，实现了多渠道收集数据的一键自动去重归总。',
    takeaway: '掌握了基本的表单校验与字段匹配逻辑，埋下了“用代码真正解决身边真实行政痛点”的信念。'
  },
  {
    level: 'LEVEL 2',
    year: '大二 (Sophomore) - 崭露头角',
    title: '平台化重构与大规模交互落地',
    icon: Zap,
    badgeClass: 'cyber-badge-violet',
    glowClass: 'neon-glow-violet',
    goal: '社团场地申请困难、文化投稿无序，决定将服务扩展为全院及全校级平台。',
    achievement: '重构并上线了“特色活动平台”与“场所预约系统”。将原本混乱的场地纸质统计全面数智化，支持辅导员端一键配置活动并在线流转审批。',
    takeaway: '攻克了高并发作品投票时的接口拦截算法，深刻理解了日历占用网格的状态同步与时间段冲突防御机制。'
  },
  {
    level: 'LEVEL 3',
    year: '大三 (Junior) - 独当一面',
    title: '安全监控深耕与移动定位攻坚',
    icon: Shield,
    badgeClass: 'cyber-badge-cyan',
    glowClass: 'neon-glow-emerald',
    goal: '响应宿管科对夜间查寝和晚归统计的高效安全要求，攻克传统打卡系统“伪造 GPS 定位”与“人工推门打码效率低”的痛点。',
    achievement: '自主研发并实施了“宿舍查寝系统”。通过高拟真手机客户端配合地理围栏，辅导员端发布打卡任务，学生在校区规定围栏内拍照打卡。',
    takeaway: '掌握了半正矢地理计算公式的工程编写，攻克了移动定位漂移带来的抖动，独立闭环全套安全查寝的敏捷开发流程。'
  },
  {
    level: 'LEVEL 4',
    year: '大四 (Senior) - 登峰造极',
    title: '架构统一交付与极客全栈升级',
    icon: Trophy,
    badgeClass: 'cyber-badge-violet',
    glowClass: 'neon-glow-violet',
    goal: '在面临毕业季的同时，将四年来的微服务体系打通优化，撰写完整的应用报告交付学生处，准备迈入商业级全栈开发求职路线。',
    achievement: '发布“辅导员日志平台动态表单系统”与“社会实践平台”，累计服务校内 10,000+ 师生。动态表单设计器支持零代码下发 Schema，实现校园业务的低成本拓展。',
    takeaway: '从写第一行脚本的探索者，成长为能够独立包揽“原型 ➔ 架构 ➔ 极简全栈 ➔ CI/CD 自动化”的全能全栈工程师。'
  }
];
</script>

<template>
  <div class="space-y-8 animate-slide-up">
    <!-- Title Area -->
    <div class="flex flex-col gap-2">
      <h2 class="text-2xl font-outfit font-extrabold text-slate-50 tracking-wider">开发进化轨迹 & 成长历程</h2>
      <p class="text-xs text-slate-500 leading-relaxed font-mono">GROWTH CHRONOLOGY & LEVELS EVOLUTION</p>
    </div>

    <!-- Timeline Wrapper -->
    <div class="relative max-w-4xl mx-auto px-4 py-8">
      
      <!-- Central vertical timeline line decoration (strictly aesthetic) -->
      <div class="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-indigo-500 via-violet-500 to-emerald-500 opacity-20 pointer-events-none select-none"></div>

      <!-- Level items list -->
      <div class="space-y-12">
        <div 
          v-for="(lvl, idx) in levels" 
          :key="lvl.level"
          :class="[
            idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
          ]"
          class="flex flex-col md:flex-row items-stretch gap-8 relative group"
        >
          <!-- Circle marker dot in center -->
          <div class="absolute left-6 md:left-1/2 w-8 h-8 rounded-full bg-slate-950 border-2 border-indigo-500/80 -translate-x-[15px] flex items-center justify-center z-20 group-hover:scale-110 transition-transform duration-300 pointer-events-none shadow-[0_0_12px_rgba(99,102,241,0.4)]">
            <component :is="lvl.icon" class="w-3.5 h-3.5 text-indigo-400" />
          </div>

          <!-- Left placeholder column for desktop layout (45%) -->
          <div class="hidden md:block w-1/2"></div>

          <!-- Right Content card column (45%) -->
          <div class="w-full md:w-1/2 pl-12 md:pl-0">
            <div 
              class="glass-panel p-5 rounded-2xl transition-all duration-300 shimmer-overlay"
              :class="lvl.glowClass"
            >
              <!-- Card Header -->
              <div class="flex items-center justify-between border-b border-slate-900 pb-3 mb-4 select-none">
                <span class="cyber-badge font-mono text-[9px]" :class="lvl.badgeClass">{{ lvl.level }}</span>
                <span class="text-[10px] text-slate-500 font-mono font-medium">{{ lvl.year }}</span>
              </div>

              <!-- Main Level Title -->
              <h3 class="font-outfit font-extrabold text-slate-100 text-sm tracking-wide mb-4">
                {{ lvl.title }}
              </h3>

              <!-- Narrative text blocks -->
              <div class="space-y-3.5 text-xs leading-relaxed font-sans">
                <div>
                  <span class="text-[9px] font-mono text-slate-500 uppercase tracking-wider block mb-0.5">挑战与任务 (Objective)</span>
                  <p class="text-slate-400 font-medium">{{ lvl.goal }}</p>
                </div>
                <div>
                  <span class="text-[9px] font-mono text-slate-500 uppercase tracking-wider block mb-0.5">战绩达成 (Achievement)</span>
                  <p class="text-slate-300 font-medium">{{ lvl.achievement }}</p>
                </div>
                <div>
                  <span class="text-[9px] font-mono text-indigo-400 uppercase tracking-wider block mb-0.5">经验值获取 (Takeaway)</span>
                  <p class="text-indigo-300/90 font-medium">{{ lvl.takeaway }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
