<script setup lang="ts">
import { ref } from 'vue';
import { ShieldCheck, Calendar, Activity, ClipboardList, Tent, X, ZoomIn, Info } from 'lucide-vue-next';

interface ProjectItem {
  id: string;
  name: string;
  category: string;
  badgeClass: string;
  icon: typeof ShieldCheck;
  screenshot: string;
  stats: { label: string; val: string }[];
  painPoint: string;
  solution: string;
  techHighlights: string[];
}

const activeProjId = ref<string>('activity');
const lightboxImg = ref<string | null>(null);

const projects: ProjectItem[] = [
  {
    id: 'activity',
    name: '特色活动平台',
    category: '文化育人 (Culture & Activity)',
    badgeClass: 'cyber-badge-violet',
    icon: Activity,
    screenshot: '/images/activity.png',
    stats: [
      { label: '正式活动', val: '12 个' },
      { label: '投稿作品数', val: '10,546 件' },
      { label: '参与学生数', val: '989 人' },
      { label: '最大打卡作品数', val: '9,486 件' }
    ],
    painPoint: '传统校园征集活动（如读书笔记展示、红色打卡）多通过邮件或群聊收集，容易漏登丢件，且投票环节不透明，统计极为繁复。',
    solution: '搭建面向全校的主题投稿、审核、作品展示与公众投票于一体的微服务平台。学生可在作品广场直接浏览并点赞投稿，教师端一键配置投稿规则与进度控制。',
    techHighlights: [
      'Vue 异步加载与排序算法驱动的流式作品投稿广场',
      '支持多格式大体积资源分片上传缓存机制',
      '基于限制策略的高频接口防刷投票校验算法'
    ]
  },
  {
    id: 'borrow',
    name: '场所预约系统',
    category: '资源调度 (Resource Booking)',
    badgeClass: 'cyber-badge-emerald',
    icon: Calendar,
    screenshot: '/images/borrow.png',
    stats: [
      { label: '可用场地', val: '6 处' },
      { label: '借用总次数', val: '21 次' },
      { label: '审批教师', val: '6 人' },
      { label: '已完成率', val: '57.1 %' }
    ],
    painPoint: '学生活动室、读书角等场地预约一直采用纸质签章统计，辅导员和社团骨干常因场地冲突反复扯皮，使用效率极低。',
    solution: '提供可交互的时间槽日历格棋盘。学生端一键查询空闲时段并填写借用事由，管理员工作台提供待审批流程列表，实现借用全过程自动化预警。',
    techHighlights: [
      '日历状态棋盘式动态占用格交互控制',
      '基于防时间重合判断的时间段防冲突自动拦截校验',
      '纯前端多端适配的优雅移动端审批流程抽屉'
    ]
  },
  {
    id: 'dormitory',
    name: '宿舍查寝系统',
    category: '安全监控 (Dorm Safety)',
    badgeClass: 'cyber-badge-cyan',
    icon: ShieldCheck,
    screenshot: '/images/dormitory.png',
    stats: [
      { label: '查寝任务数', val: '2 个' },
      { label: '查寝日程数', val: '30 个' },
      { label: '已录人员', val: '37 人' },
      { label: '签到地点', val: '2 处' }
    ],
    painPoint: '传统的寝室查夜和晚归排查全靠宿管阿姨和辅导员挨个推门，效率低下；学生伪造 GPS 地理位置打卡现象严重，极难监管。',
    solution: '结合高拟真手机客户端，集成基于定位圆圈半径的打卡校验、拍照核验与晚归日程统计。教师端可实时设定查寝时间跨度与打卡围栏。',
    techHighlights: [
      '基于 Haversine（半正矢）地球弧度公式的前后端 GPS 定位范围双重判定算法',
      '虚拟定位滑块辅助的纯前端高保真 GPS 打卡判定测试引擎',
      '自动生成周日程看板与签到历史流水聚合'
    ]
  },
  {
    id: 'counselor',
    name: '辅导员日志平台',
    category: '高效行政 (Administrative Office)',
    badgeClass: 'cyber-badge-violet',
    icon: ClipboardList,
    screenshot: '/images/counselor.png',
    stats: [
      { label: '已注册用户', val: '7 人' },
      { label: '角色类型', val: '4 种' },
      { label: '部门数量', val: '3 个' },
      { label: '收集模板数', val: '2 套' }
    ],
    painPoint: '学校学生工作处每季度需收集各班级不同的填报表单（如：本专科毕业生就业情况、困难认定等），因字段总在变，导致数据库表频繁重构，效率大受挫。',
    solution: '首创面向学校行政的动态表单设计器。校端设计人员可在画布中点击添加表单控件，生成标准 JSON Schema 下发，辅导员端即时渲染填报，数据汇总自动转为 Excel。',
    techHighlights: [
      '基于 JSON Schema 驱动的 Vue 3 动态组件自适应表单解析渲染器',
      '可实时预览的可交互点击式极简动态表单画布',
      '支持无痛字段拓展的扩展 JSON 格式数据汇总存储设计'
    ]
  },
  {
    id: 'practice',
    name: '社会实践平台',
    category: '实践管理 (Social Practice)',
    badgeClass: 'cyber-badge-emerald',
    icon: Tent,
    screenshot: '/images/practice.png',
    stats: [
      { label: '立项项目数', val: '3 个' },
      { label: '实践新闻稿', val: '4 篇' },
      { label: '上传文件数', val: '15 份' },
      { label: '覆盖团队成员', val: '6 人' }
    ],
    painPoint: '暑期社会实践（“三下乡”等）全生命周期跨度长，包含立项、中期检查、新闻稿投递、风采展示等多段流程，以往多依靠网盘收集文档，极易混乱。',
    solution: '提供实践项目的生命周期里程碑式垂直控制流。集申报立项、中期文件汇报、风采评比、风采公开展示四位一体，并支持教师端对新闻稿与成果结项进行评分。',
    techHighlights: [
      '基于多状态机的垂直里程碑演进交互时间轴',
      '纯前端防样式溢出的优秀新闻稿排版预览渲染引擎',
      '按项目维度打包的汇总数据大屏对比看板'
    ]
  }
];

const openLightbox = (url: string) => {
  lightboxImg.value = url;
};

const closeLightbox = () => {
  lightboxImg.value = null;
};
</script>

<template>
  <div class="space-y-8 animate-slide-up">
    <!-- Title Area -->
    <div class="flex flex-col gap-2">
      <h2 class="text-2xl font-outfit font-extrabold text-slate-50 tracking-wider">砺剑录 · 核心工程见证</h2>
      <p class="text-xs text-slate-500 leading-relaxed font-mono">CAMPUS PORTFOLIO & CAPABILITY PROOFS</p>
    </div>

    <!-- Layout Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      
      <!-- Left Column: Glass Project cards selector list (40%) -->
      <div class="lg:col-span-5 flex flex-col gap-4">
        <div 
          v-for="proj in projects" 
          :key="proj.id"
          @click="activeProjId = proj.id"
          :class="[
            activeProjId === proj.id 
              ? 'glass-panel border-indigo-500/50 shadow-[0_0_25px_rgba(99,102,241,0.15)] bg-slate-900/60 scale-[1.01]' 
              : 'bg-slate-950/40 border-slate-900/80 hover:border-slate-800/80 hover:bg-slate-900/10'
          ]"
          class="p-5 rounded-xl border transition-all duration-300 cursor-pointer flex items-center gap-4 group shimmer-overlay"
        >
          <div 
            :class="activeProjId === proj.id ? 'bg-indigo-600/20 text-indigo-400' : 'bg-slate-900 text-slate-500'"
            class="w-10 h-10 rounded-lg flex items-center justify-center transition-colors shrink-0"
          >
            <component :is="proj.icon" class="w-5 h-5" />
          </div>
          <div class="space-y-1">
            <h4 class="text-xs font-bold text-slate-100 group-hover:text-indigo-400 transition-colors">{{ proj.name }}</h4>
            <span class="cyber-badge" :class="proj.badgeClass">{{ proj.category }}</span>
          </div>
        </div>
      </div>

      <!-- Right Column: Detail Exhibition Showcase panel (60%) -->
      <div 
        v-for="proj in projects" 
        :key="'detail-' + proj.id"
        v-show="activeProjId === proj.id"
        class="lg:col-span-7 glass-panel p-6 rounded-2xl neon-glow-violet flex flex-col gap-6 shimmer-overlay animate-fade-in"
      >
        <!-- Screenshot Gallery block -->
        <div class="relative rounded-xl overflow-hidden border border-slate-800/80 group">
          <img 
            :src="proj.screenshot" 
            :alt="proj.name"
            class="w-full h-44 md:h-52 object-cover group-hover:scale-[1.02] transition-transform duration-500 select-none bg-slate-950" 
          />
          <div 
            @click="openLightbox(proj.screenshot)"
            class="absolute inset-0 bg-slate-950/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 cursor-zoom-in"
          >
            <div class="bg-indigo-600/80 text-white p-2.5 rounded-full shadow-lg">
              <ZoomIn class="w-5 h-5" />
            </div>
          </div>
          <div class="absolute bottom-3 left-3 bg-slate-950/80 backdrop-blur border border-slate-800 px-3 py-1 rounded-md text-[10px] font-mono text-indigo-400">
            Click Image to Zoom In
          </div>
        </div>

        <!-- Metrics cards Grid -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div 
            v-for="(st, sIdx) in proj.stats" 
            :key="sIdx"
            class="bg-slate-950/50 border border-slate-900 rounded-lg p-2.5 text-center hover:border-slate-800 transition-colors"
          >
            <div class="text-xs font-mono font-extrabold text-indigo-400">{{ st.val }}</div>
            <div class="text-[9px] text-slate-500 mt-1 uppercase">{{ st.label }}</div>
          </div>
        </div>

        <!-- Core Text Descriptions -->
        <div class="space-y-4 text-xs font-sans">
          <div class="space-y-1">
            <span class="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">校园痛点 (Pain Point)</span>
            <p class="text-slate-400 leading-relaxed">{{ proj.painPoint }}</p>
          </div>
          <div class="space-y-1">
            <span class="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">工程方案 (Solution)</span>
            <p class="text-slate-300 leading-relaxed">{{ proj.solution }}</p>
          </div>
        </div>

        <!-- Tech Highlights checklist -->
        <div class="space-y-3 border-t border-slate-900 pt-5">
          <div class="flex items-center gap-2">
            <Info class="w-4 h-4 text-indigo-400" />
            <span class="text-[10px] font-mono text-slate-400 uppercase tracking-wider">核心技术亮点 (Engineering Highlights)</span>
          </div>
          <ul class="space-y-2 text-xs">
            <li 
              v-for="(h, hIdx) in proj.techHighlights" 
              :key="hIdx"
              class="flex items-start gap-2.5 text-slate-300 leading-relaxed font-sans"
            >
              <span class="w-1.5 h-1.5 bg-indigo-500 rounded-full mt-1.5 shrink-0"></span>
              <span>{{ h }}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Lightbox Zoom Modal -->
    <transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0 scale-95"
      enter-to-class="opacity-100 scale-100"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100 scale-100"
      leave-to-class="opacity-0 scale-95"
    >
      <div 
        v-if="lightboxImg !== null" 
        class="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-6 cursor-zoom-out"
        @click="closeLightbox"
      >
        <button 
          @click.stop="closeLightbox"
          class="absolute top-6 right-6 text-slate-400 hover:text-white p-2 bg-slate-900/60 rounded-full border border-slate-800"
        >
          <X class="w-6 h-6" />
        </button>
        <img 
          :src="lightboxImg" 
          class="max-w-full max-h-[85vh] object-contain rounded-lg border border-slate-800 shadow-2xl animate-fade-in bg-slate-900 select-none pointer-events-auto"
          @click.stop 
        />
      </div>
    </transition>
  </div>
</template>
