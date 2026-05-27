# 🌌 「极客视界 · 数字履历」个人求职简历作品集 (V1.0)

[![Cloudflare Pages](https://img.shields.io/badge/Deploy-Cloudflare_Pages-orange?logo=cloudflare)](https://pages.cloudflare.com)
[![Vue Version](https://img.shields.io/badge/Vue-3.4-emerald?logo=vue.js)](https://vuejs.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-cyan?logo=tailwindcss)](https://tailwindcss.com)
[![Testing Vitest](https://img.shields.io/badge/Tests-Vitest-yellow?logo=vitest)](https://vitest.dev)

本项目是一款专为展现作者全栈/前端开发工程实力而设计的**高端数字化求职简历与微服务作品集网站**。网站以个人履历为绝对核心，将大学四年间为学校**学生处**研发并安全运维的五大微服务应用（特色活动、场所预约、安全查寝、辅导员日志、社会实践）作为硬核的技术实力佐证与业务落地证明。

网站采用极致的**暗黑极客科技风、流光渐变霓虹、高精毛玻璃（Glassmorphism）质感与高性能无缝切换**，在首屏集成了命令行终端（CLI）与 SVG 极坐标能力雷达图，尾声处提供趣味 Offer 填报及 Confetti 彩色礼花弹窗，第一眼视觉冲击力十足！

---

## 🎨 视觉美学与设计系统 (Design Tokens)

* **极夜暗调 (Cyber Dark)**：采用曜石黑（`Zinc-950`）与钛灰（`Slate-900`）为底座背景，辅以淡雅的 SVG 绘图网格线（`.bg-grid-line`）。
* **极光渐变 (Aurora Accents)**：主色彩为极光紫与深邃蓝渐变，搭配荧光绿和青色呼吸灯呼吸投影（`.neon-glow`），流光溢彩。
* **毛玻璃视窗 (Glassmorphism)**：大量采用 `backdrop-blur-xl` 半透明悬浮卡片面板，科技感与极客气息拉满。
* **影院级过渡 (Fluid Router)**：路由切换由 Vue Router 接管，集成平滑的渐隐向上微移过渡动效，杜绝网页跳转的生硬感。

---

## 🚀 核心功能架构

1. **首页：个人数字化名片**
   * **极客 ID 卡**：包含头像光栅特效、毕业年份、求职意向等基本属性。
   * **SVG 能力雷达**：完全基于纯 SVG 计算极坐标绘制的五维图（代码、产品、落地、协同、自研），鼠标悬停圆点即时在下方高亮详细说明卡。
   * **交互式终端 (Terminal CLI)**：支持面试官使用键盘键入 `help`、`skills`、`projects`、`timeline` 等命令，触发命令行交互与页面自动流转。
2. **技术储备与实战图谱 (Skills)**
   * 流光进度条动态展示前端、后端、DevOps 等技术栈水位。
   * 点击任意技术，右侧看板联动亮起并高亮显示该项技能在学生处 5 大项目里的实际落地开发场景。
3. **砺剑录 · 成果展台 (Projects)**
   * 列出五个微服务独立毛玻璃展位，配有系统真实截图、业务痛点剖析与硬核技术亮点（如 GPS 围栏算法、表单 Schema 解析机制）。
   * 集成 **Lightbox 高空截图画廊**，点击大图全屏缩放预览。
4. **进化时间轴 (Timeline)**
   * 垂直时间轴记录大一至大四的关卡目标、战绩达成与经验获取，证明优秀的自学、探索与抗压韧性。
5. **Offer 沙盒与联络 (Contact)**
   * 趣味 **Offer 录用书生成器**：面试官输入招聘单位与薪资，点击一键录用，即刻触发 Canvas-Confetti 全屏彩色纸屑礼花喷发，在屏幕中央悬浮渲染一份带有虚拟 APPROVED 盖章和作者签名的精美合作意向书。

---

## 🧪 自动化测试体系 ( Vitest Green Suite )

项目配备了高水准的单元测试与端到端集成流测试：
* **测试依赖**：Vitest + @vue/test-utils + JSDOM。
* **测试覆盖**：
  * `Terminal.spec.ts`：单元测试。覆盖 CLI 指令的分发器、清除面板逻辑以及路由的 mock 拦截与跳转匹配。
  * `RadarChart.spec.ts`：数学单元测试。通过断言几何公式计算，验证 polar coord 三角函数极坐标转换的精准度。
  * `navigation.spec.ts`：**完整的 E2E 集成测试**。模拟一次完整的面试官访问 journey：开启首页 ➔ 键入路由 ➔ 切换技能 ➔ 进入砺剑录 ➔ 开启/关闭大图 Lightbox ➔ 浏览时间轴 ➔ offer沙盒填报并触发意向录用卡。

**测试执行结果**：
```bash
 ✓ tests/unit/RadarChart.spec.ts  (3 tests) 115ms
 ✓ tests/unit/Terminal.spec.ts  (4 tests) 170ms
 ✓ tests/e2e/navigation.spec.ts  (1 test) 187ms

 Test Files  3 passed (3)
      Tests  8 passed (8)
```

---

## 🛠️ 本地运行与开发

项目采用超高速 Vite 引擎构建，依赖纯净。

### 1. 安装项目依赖
```bash
npm install
```

### 2. 启动开发服务器
```bash
npm run dev
```

### 3. 执行自动化测试
```bash
npm run test:unit
```

### 4. 生产环境编译打包
```bash
npm run build
```
打包产物将在 `dist/` 目录下生成。核心 JS 主包仅为 **123 kB (Gzip压缩后仅 47 kB)**，极为轻量高效。

---

## ☁️ Cloudflare Pages 部署实践

项目完美支持托管在 Cloudflare 静态 Pages 服务上：
1. 本地 `public/` 目录下已预先配置好重定向规则文件 `_redirects`：
   ```text
   /*    /index.html   200
   ```
2. 当你在 Cloudflare 绑定 GitHub 仓库后，Vite 打包时会原样将该文件复制到 `dist` 根目录下，这向 Cloudflare Edge 发出路由分发指令：**在子页面直接刷新网页时，避免 404 报错**，由客户端 Vue Router 接管单页渲染。
