<script setup lang="ts">
import { ref } from 'vue';
import { Layers, Database, Globe, Codepen, Info, ArrowUpRight } from 'lucide-vue-next';

interface TechItem {
  name: string;
  level: string;
  percent: number;
  icon: typeof Layers | typeof Database | typeof Globe | typeof Codepen;
  summary: string;
  details: string;
  projects: { name: string; role: string }[];
}

const activeTechIdx = ref<number>(0);

const techItems: TechItem[] = [
  {
    name: 'Vue 3 / Composition API',
    level: '熟练精通 (Expert)',
    percent: 92,
    icon: Layers,
    summary: '全站组件化开发，擅长处理复杂的单页状态流动与动态 Schema 解析渲染。',
    details: '大学四年来，全线应用 Vue 技术栈。在“辅导员日志平台”中独立设计了前端表单 Schema 解析机制，辅导员端可以零配置动态挂载后端下发的所有组件；在“宿舍查寝”与“场所预约”等高交互应用中设计了多级防抖、防误触及防 GPS 伪造的流畅用户体验机制。',
    projects: [
      { name: '特色活动平台', role: '作品投稿流程与富文本投票广场前端架构设计' },
      { name: '宿舍查寝系统', role: 'GPS定位范围判定与拍照凭证上传核心组件编写' },
      { name: '辅导员日志平台', role: '点击式表单设计器与实时 Schema JSON 生成器引擎' }
    ]
  },
  {
    name: 'Tailwind CSS / CSS 动效',
    level: '极致美学 (Stylist)',
    percent: 95,
    icon: Codepen,
    summary: '独立开发过本站在内的全部暗黑毛玻璃霓虹设计体系，能以极少代码手写精美动效。',
    details: '坚信“视觉也是生产力”。熟练掌握 Tailwind CSS 的设计体系与配置自定义。曾为学校开发“特色活动平台作品广场”及“场所预约时间网格”，完全采用原生 CSS / Tailwind 实现玻璃态拟合与悬停霓虹边缘晕染，大大提升了传统校园行政系统的颜值和第一印象。',
    projects: [
      { name: '个人数字履历作品集', role: '全站暗黑科技风设计系统与极客终端CLI定制' },
      { name: '场所预约系统', role: '单元格动态预约日历看板及多端适配布局' },
      { name: '社会实践平台', role: '立项-打卡-结项多状态演进流发光时间轴 UI 实现' }
    ]
  },
  {
    name: 'Node.js / RESTful / MySQL',
    level: '全栈落地 (Fullstack)',
    percent: 80,
    icon: Database,
    summary: '具备扎实的后端协作与极简全栈开发实力，能开发安全的 REST 接口及数据库结构。',
    details: '掌握 Node.js / Express 框架，熟悉后端鉴权机制。在查寝系统中，编写了后端地理坐标围栏计算（采用 Haversine 距离半正矢公式），在服务器侧对学生地理位置二次复核，严防网络欺骗与前端篡改。在辅导员日志平台设计了动态 JSON 扩展字段存储结构，完美解决了关系型数据库存储动态表单列的难题。',
    projects: [
      { name: '宿舍查寝系统', role: '后端 GPS 地理围栏判定接口与签到历史聚合' },
      { name: '辅导员日志平台', role: '表单 Schema 配置表与动态 JSON 字段聚合设计' }
    ]
  },
  {
    name: 'Cloudflare / Git CI/CD',
    level: '敏捷部署 (DevOps)',
    percent: 85,
    icon: Globe,
    summary: '熟练进行基于边缘网络（Edge Network）的前端静态资源与 Serverless 的快速发布。',
    details: '熟练运用 Git 控制多分支并行发布。对 Cloudflare 生态（Pages, Workers, R2）有深度探索，能够配置全套的自动 CI/CD 构建流，配置全局重定向路由规则，在离用户最近的 CDN 节点提供极速的首屏内容呈现服务。',
    projects: [
      { name: '本数字化履历项目', role: 'Cloudflare Pages 静态一键构建与单页路由 404 重定向维护' },
      { name: '特色活动作品广场', role: '静态资源及大体积图片在 Cloudflare 的 CDN 预加载缓存配置' }
    ]
  }
];
</script>

<template>
  <div class="space-y-8 animate-slide-up">
    <!-- Title Area -->
    <div class="flex flex-col gap-2">
      <h2 class="text-2xl font-outfit font-extrabold text-slate-50 tracking-wider">技术储备与实战图谱</h2>
      <p class="text-xs text-slate-500 leading-relaxed font-mono">TECHNICAL EMPOWERMENT & LANDING MAPS</p>
    </div>

    <!-- Main Tech Content Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      
      <!-- Left Column: Technical Cards list (50%) -->
      <div class="lg:col-span-6 flex flex-col gap-4">
        <div 
          v-for="(tech, idx) in techItems" 
          :key="idx"
          @click="activeTechIdx = idx"
          :class="[
            activeTechIdx === idx 
              ? 'glass-panel border-indigo-500/50 shadow-[0_0_25px_rgba(99,102,241,0.15)] bg-slate-900/60 scale-[1.01]' 
              : 'bg-slate-950/40 border-slate-900/80 hover:border-slate-800/80 hover:bg-slate-900/10'
          ]"
          class="p-5 rounded-xl border transition-all duration-300 cursor-pointer flex items-center justify-between group shimmer-overlay"
        >
          <div class="flex items-center gap-4 flex-1">
            <!-- Icon block -->
            <div 
              :class="activeTechIdx === idx ? 'bg-indigo-600/20 text-indigo-400' : 'bg-slate-900 text-slate-500 group-hover:text-slate-300'"
              class="w-10 h-10 rounded-lg flex items-center justify-center transition-colors duration-300"
            >
              <component :is="tech.icon" class="w-5 h-5" />
            </div>
            
            <!-- Skill Text & Progress bar -->
            <div class="flex-1 space-y-1.5 pr-4">
              <div class="flex items-center justify-between text-xs">
                <span class="font-bold text-slate-100 group-hover:text-indigo-400 transition-colors">{{ tech.name }}</span>
                <span class="font-mono text-indigo-400 font-semibold">{{ tech.percent }}%</span>
              </div>
              
              <!-- Shimming bar container -->
              <div class="w-full h-1 bg-slate-900 rounded-full overflow-hidden">
                <div 
                  :style="{ width: `${tech.percent}%` }"
                  :class="activeTechIdx === idx ? 'bg-gradient-to-r from-violet-500 to-indigo-500' : 'bg-slate-700'"
                  class="h-full rounded-full transition-all duration-500"
                ></div>
              </div>
            </div>
          </div>

          <!-- Arrow selector icon -->
          <ArrowUpRight 
            :class="activeTechIdx === idx ? 'text-indigo-400 scale-110' : 'text-slate-700 group-hover:text-slate-400'"
            class="w-4 h-4 transition-all duration-300 shrink-0" 
          />
        </div>
      </div>

      <!-- Right Column: Project Mapping Detail (50%) -->
      <div class="lg:col-span-6 glass-panel p-6 rounded-2xl neon-glow-emerald flex flex-col justify-between shimmer-overlay">
        <div class="space-y-6">
          <!-- Skill details title -->
          <div class="flex items-center justify-between border-b border-slate-900 pb-4">
            <div class="flex items-center gap-2">
              <Info class="w-4 h-4 text-emerald-400" />
              <h3 class="font-outfit font-bold text-slate-100 text-sm tracking-wider">实战能力验证详情</h3>
            </div>
            <span class="cyber-badge cyber-badge-emerald font-mono text-[9px]">{{ techItems[activeTechIdx].level }}</span>
          </div>

          <!-- Long Description -->
          <div class="space-y-2">
            <h4 class="text-xs font-extrabold text-slate-200 uppercase tracking-wider">{{ techItems[activeTechIdx].name }}</h4>
            <p class="text-xs text-slate-400 leading-relaxed font-sans">{{ techItems[activeTechIdx].details }}</p>
          </div>

          <!-- Associated Projects list -->
          <div class="space-y-3">
            <h4 class="text-[10px] font-mono text-slate-500 uppercase tracking-wider">关联校园落地微服务：</h4>
            <div class="space-y-2.5">
              <div 
                v-for="(p, pIdx) in techItems[activeTechIdx].projects" 
                :key="pIdx"
                class="bg-slate-950/60 p-3 rounded-lg border border-slate-900 text-xs flex flex-col gap-1 hover:border-slate-800 transition-colors"
              >
                <div class="flex items-center justify-between">
                  <span class="font-extrabold text-slate-200">{{ p.name }}</span>
                  <span class="text-[10px] text-emerald-400 font-mono font-semibold">● Verified Case</span>
                </div>
                <span class="text-slate-400 text-[11px] leading-relaxed">{{ p.role }}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="mt-8 border-t border-slate-900 pt-4 flex items-center justify-between text-[9px] font-mono text-slate-500">
          <span>SOURCE: STUDENT AFFAIRS MICROSERVICES</span>
          <span>COMPLIANCE RATING: AAA</span>
        </div>
      </div>
    </div>
  </div>
</template>
