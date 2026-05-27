<script setup lang="ts">
import { ref } from 'vue';
import { Mail, Phone, Github, Award, Sparkles, Download, CheckCircle } from 'lucide-vue-next';
import confetti from 'canvas-confetti';

const company = ref('');
const role = ref('全栈前端开发工程师');
const salary = ref('24');
const perks = ref('五险一金, 全额公积金, 扁平管理, 年终奖, 零食下午茶');
const showOffer = ref(false);

const handleGenerateOffer = () => {
  if (!company.value) {
    alert('请填写招聘单位名称，即可体验极客 Offer 模拟器！');
    return;
  }
  showOffer.value = true;
  
  confetti({
    particleCount: 160,
    spread: 80,
    origin: { y: 0.55 },
    colors: ['#7c3aed', '#4f46e5', '#34d399', '#06b6d4']
  });
};


const triggerDownloadResume = () => {
  alert('正在生成高精求职简历 PDF 文件（模拟导出流程）... 感谢您的关注！');
};
</script>

<template>
  <div class="space-y-8 animate-slide-up">
    <!-- Title Area -->
    <div class="flex flex-col gap-2">
      <h2 class="text-2xl font-outfit font-extrabold text-slate-50 tracking-wider">意向联络 & Offer 沙盒</h2>
      <p class="text-xs text-slate-500 leading-relaxed font-mono">CONTACT CHANNEL & INTERACTIVE OFFER GENERATOR</p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      <!-- Left Column: Standard Contact Info (45%) -->
      <div class="lg:col-span-5 flex flex-col gap-6">
        <!-- Bio Contact Card -->
        <div class="glass-panel p-6 rounded-2xl neon-glow-violet space-y-6 flex-1 flex flex-col justify-between shimmer-overlay">
          <div class="space-y-6">
            <div class="flex items-center justify-between">
              <span class="cyber-badge cyber-badge-violet">CONTACT CARD</span>
              <span class="text-[10px] font-mono text-indigo-400">STATUS: AVAILABLE</span>
            </div>
            
            <div class="space-y-4 text-xs font-sans">
              <p class="text-slate-400 leading-relaxed">
                如果您对我的校园微服务落地经历感兴趣，或者正在寻找一位具备**自研钻研力、极强产品落地思维与全栈架构交付能力**的前端工程师，欢迎随时通过以下方式与我取得联系：
              </p>
              
              <div class="space-y-3.5 border-t border-slate-900 pt-5">
                <div class="flex items-center gap-3">
                  <Mail class="w-4 h-4 text-indigo-400 shrink-0" />
                  <div>
                    <span class="text-slate-500 text-[10px] block font-mono">EMAIL ADDRESS</span>
                    <span class="text-slate-200 font-bold">developer@campus-hub.cn</span>
                  </div>
                </div>
                <div class="flex items-center gap-3">
                  <Phone class="w-4 h-4 text-indigo-400 shrink-0" />
                  <div>
                    <span class="text-slate-500 text-[10px] block font-mono">MOBILE PHONE</span>
                    <span class="text-slate-200 font-bold">+86 188-xxxx-xxxx</span>
                  </div>
                </div>
                <div class="flex items-center gap-3">
                  <Github class="w-4 h-4 text-indigo-400 shrink-0" />
                  <div>
                    <span class="text-slate-500 text-[10px] block font-mono">GITHUB PROFILE</span>
                    <a href="https://github.com" target="_blank" class="text-indigo-400 font-bold hover:underline">github.com/campus-developer</a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Download resume CTA -->
          <button 
            @click="triggerDownloadResume"
            class="w-full bg-slate-950/80 hover:bg-slate-900 border border-slate-800 hover:border-indigo-800 text-slate-200 text-xs font-bold py-2.5 rounded-lg flex items-center justify-center gap-2 transition-all mt-6 shadow-md"
          >
            <Download class="w-4 h-4 text-indigo-400" />
            <span>下载作者专属求职简历 (PDF)</span>
          </button>
        </div>
      </div>

      <!-- Right Column: Interactive Offer Sandbar (55%) -->
      <div class="lg:col-span-7 glass-panel p-6 rounded-2xl neon-glow-emerald flex flex-col justify-between shimmer-overlay">
        <div class="space-y-6">
          <div class="flex items-center gap-2 border-b border-slate-900 pb-3">
            <Sparkles class="w-4 h-4 text-emerald-400 animate-pulse" />
            <h3 class="font-outfit font-bold text-slate-100 text-sm tracking-wider">趣味 Offer 意向书生成器</h3>
          </div>

          <p class="text-xs text-slate-400 leading-relaxed font-sans">
            输入您的企业信息与期望待遇，一键生成带有庆祝特效与虚拟印章的高精“Offer意向书”，体验极客互动的乐趣！
          </p>

          <!-- Input fields -->
          <div class="space-y-3.5 text-xs font-sans">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="text-slate-500 block mb-1 font-mono text-[10px]">RECRUITING COMPANY</label>
                <input 
                  v-model="company" 
                  class="w-full bg-slate-950 border border-slate-900 focus:border-indigo-500 rounded p-2 text-slate-200 outline-none transition-colors" 
                  placeholder="例如：谷歌 / 腾讯 / 字节跳动" 
                />
              </div>
              <div>
                <label class="text-slate-500 block mb-1 font-mono text-[10px]">JOB POSITION ROLE</label>
                <input 
                  v-model="role" 
                  class="w-full bg-slate-950 border border-slate-900 focus:border-indigo-500 rounded p-2 text-slate-200 outline-none transition-colors" 
                />
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div class="md:col-span-1">
                <label class="text-slate-500 block mb-1 font-mono text-[10px]">SALARY RANGE (W/YEAR)</label>
                <input 
                  v-model="salary" 
                  type="number" 
                  class="w-full bg-slate-950 border border-slate-900 focus:border-indigo-500 rounded p-2 text-slate-200 outline-none transition-colors" 
                />
              </div>
              <div class="md:col-span-2">
                <label class="text-slate-500 block mb-1 font-mono text-[10px]">COMPANY PERKS</label>
                <input 
                  v-model="perks" 
                  class="w-full bg-slate-950 border border-slate-900 focus:border-indigo-500 rounded p-2 text-slate-200 outline-none transition-colors" 
                />
              </div>
            </div>

            <button 
              @click="handleGenerateOffer"
              class="w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold py-2.5 rounded-lg mt-2 shadow-lg transition-all"
            >
              生成专属 Offer 意向录用书
            </button>
          </div>
        </div>

        <div class="mt-6 border-t border-slate-900 pt-4 flex items-center justify-between text-[9px] font-mono text-slate-500 select-none">
          <span>SECURE PROTOCOL INTERACTION</span>
          <span>CF EDGE POWERED</span>
        </div>
      </div>
    </div>

    <!-- Glowing Offer Intent Card display -->
    <transition
      enter-active-class="transition duration-500 ease-out"
      enter-from-class="opacity-0 translate-y-8"
      enter-to-class="opacity-100 translate-y-0"
    >
      <div 
        v-if="showOffer" 
        class="glass-panel p-8 rounded-2xl border-2 border-indigo-400/40 relative max-w-2xl mx-auto shadow-2xl text-center overflow-hidden shimmer-overlay animate-fade-in"
      >
        <!-- Top ribbon design decoration -->
        <div class="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-violet-500 to-indigo-500"></div>

        <!-- Simulated APPROVED rotary seal seal decoration -->
        <div class="absolute -right-6 -bottom-6 w-32 h-32 bg-indigo-500/5 rounded-full filter blur-xl"></div>
        <div class="absolute right-8 top-8 select-none pointer-events-none text-indigo-400 font-bold border-2 border-indigo-500/30 px-3 py-1 rounded-md rotate-[-8deg] text-xs font-mono tracking-widest shadow-sm">
          APPROVED SEED
        </div>

        <h2 class="text-xl font-outfit font-extrabold text-gradient-neon mt-2 tracking-wider">录用合作意向书</h2>
        <p class="text-[9px] font-mono text-slate-500 uppercase tracking-widest mt-1">OFFER OF EMPLOYMENT INTENT</p>
        
        <div class="my-8 text-slate-300 text-xs leading-relaxed space-y-3 font-sans text-left max-w-lg mx-auto">
          <p class="font-extrabold text-slate-100 flex items-center gap-2">
            <CheckCircle class="w-4 h-4 text-emerald-400" />
            尊敬的全栈开发者：
          </p>
          <p class="indent-6">
            我们非常荣幸地代表 <strong class="text-indigo-400">{{ company }}</strong> 正式向您发出求职合作意向！
          </p>
          <p class="indent-6">
            通过深入阅读您的数字化名片，我们对您在大学四年中为学生处独立开发并安全运维**五个微服务应用**（累计服务万人级，涵盖 GPS 地心定位算法与动态 JSON 表单解析）的傲人战绩感到深深的震撼与赞赏！
          </p>
          <p class="indent-6">
            特邀您出任 <strong class="text-indigo-400">{{ role }}</strong> 职位。期待与您携手用代码书写全新的业务奇迹！
          </p>
        </div>

        <!-- Offer footer status -->
        <div class="border-t border-slate-900 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono">
          <div class="text-left text-slate-500">
            <span>意向待遇福利: </span>
            <span class="text-emerald-400 font-bold text-sm">{{ salary }}W/年 + {{ perks.split(',')[0] }}等</span>
          </div>
          <div class="flex items-center gap-2 select-none text-[9px] text-slate-500">
            <Award class="w-4 h-4 text-indigo-400" />
            <span>CAMPUS HUB TALENT DIRECTORY</span>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>
