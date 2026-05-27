import { describe, it, expect, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import { createRouter, createWebHistory } from 'vue-router';
import App from '@/App.vue';
import Home from '@/views/Home.vue';
import Skills from '@/views/Skills.vue';
import Projects from '@/views/Projects.vue';
import Timeline from '@/views/Timeline.vue';
import Contact from '@/views/Contact.vue';

// Mock Canvas Confetti and lucide icons
vi.mock('canvas-confetti', () => ({
  default: vi.fn()
}));

describe('Digital Portfolio V1.0 End-to-End User Flow Test Suite', () => {
  const routes = [
    { path: '/', component: Home },
    { path: '/skills', component: Skills },
    { path: '/projects', component: Projects },
    { path: '/timeline', component: Timeline },
    { path: '/contact', component: Contact }
  ];

  const router = createRouter({
    history: createWebHistory(),
    routes
  });

  it('should run a complete user flow journey (mount, navigate, fill form and sign offer)', async () => {
    // 1. Initial boot and routing setup
    router.push('/');
    await router.isReady();
    
    const wrapper = mount(App, {
      global: {
        plugins: [router]
      }
    });

    // Verify home page is properly active and elements exist
    expect(wrapper.text()).toContain('FULLSTACK DEVELOPER');
    expect(wrapper.text()).toContain('CYBER CONSOLE SHELL');

    // 2. Navigate to technical skills
    await router.push('/skills');
    await router.isReady();
    expect(wrapper.text()).toContain('技术储备与实战图谱');
    expect(wrapper.text()).toContain('Vue 3 / Composition API');

    // 3. Navigate to projects and test lightbox zoom trigger
    await router.push('/projects');
    await router.isReady();
    expect(wrapper.text()).toContain('砺剑录 · 核心工程见证');
    expect(wrapper.text()).toContain('特色活动平台');

    // Click on a thumbnail zoom overlay inside projects
    const zoomOverlay = wrapper.find('.cursor-zoom-in');
    expect(zoomOverlay.exists()).toBe(true);
    await zoomOverlay.trigger('click');
    
    // Check if lightbox modal successfully opens
    expect(wrapper.find('img.max-h-\\[85vh\\]').exists()).toBe(true);
    
    // Close lightbox
    await wrapper.find('.fixed.inset-0.bg-slate-950\\/90').trigger('click');
    expect(wrapper.find('img.max-h-\\[85vh\\]').exists()).toBe(false);

    // 4. Navigate to timeline growth Levels
    await router.push('/timeline');
    await router.isReady();
    expect(wrapper.text()).toContain('开发进化轨迹 & 成长历程');
    expect(wrapper.text()).toContain('LEVEL 1');
    expect(wrapper.text()).toContain('大四 (Senior) - 登峰造极');
    // 5. Navigate to Contact and trigger the Confetti Offer simulation
    await router.push('/contact');
    await router.isReady();
    expect(wrapper.text()).toContain('意向联络 & Offer 沙盒');

    const companyInput = wrapper.find('input[placeholder*="谷歌"]');
    const generateBtn = wrapper.find('button.bg-gradient-to-r');

    // Enter mock details and trigger
    await companyInput.setValue('Google DeepMind');
    await generateBtn.trigger('click');

    // Offer card should now be active
    const offerCard = wrapper.find('.border-2.border-indigo-400\\/40');
    expect(offerCard.exists()).toBe(true);
    expect(offerCard.text()).toContain('录用合作意向书');
    expect(offerCard.text()).toContain('Google DeepMind');
  });
});
