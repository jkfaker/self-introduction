<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  values: number[]; // 5 dimensions, 0-100 scale, order: Coding, Product, Deployment, Collaboration, Self-learning
  hoveredIndex: number | null;
}>();

const emit = defineEmits<{
  (e: 'hoverPoint', index: number | null): void;
}>();

const centerX = 150;
const centerY = 150;
const radius = 100;
const totalPoints = 5;

const labelNames = ['代码力', '产品力', '落地力', '协同力', '自研力'];

// Angular offsets to draw a symmetric pentagon pointing upwards
const getAngle = (i: number) => {
  return (Math.PI * 2 / totalPoints) * i - Math.PI / 2;
};

// Calculate SVG coordinates for each dimension point
const pointsCoordinates = computed(() => {
  return props.values.map((v, i) => {
    const angle = getAngle(i);
    const x = centerX + radius * (v / 100) * Math.cos(angle);
    const y = centerY + radius * (v / 100) * Math.sin(angle);
    return `${x},${y}`;
  }).join(' ');
});

// Calculate individual coordinate points for drawing hovering dot markers
const markerCoordinates = computed(() => {
  return props.values.map((v, i) => {
    const angle = getAngle(i);
    return {
      x: centerX + radius * (v / 100) * Math.cos(angle),
      y: centerY + radius * (v / 100) * Math.sin(angle),
      label: labelNames[i],
      val: v
    };
  });
});
</script>

<template>
  <div class="relative flex items-center justify-center p-2 select-none">
    <svg 
      viewBox="0 0 300 300" 
      class="w-full max-w-[260px] md:max-w-[280px] mx-auto filter drop-shadow-[0_0_20px_rgba(99,102,241,0.2)]"
    >
      <!-- Background polygons grid -->
      <polygon 
        v-for="r in [0.2, 0.4, 0.6, 0.8, 1]" 
        :key="r"
        :points="[0, 1, 2, 3, 4].map(i => {
          const a = getAngle(i);
          return `${centerX + radius * r * Math.cos(a)},${centerY + radius * r * Math.sin(a)}`;
        }).join(' ')"
        class="fill-transparent stroke-slate-800/80 stroke-[0.8px]"
      />

      <!-- Hexagonal / Pentagon axis grid lines -->
      <line 
        v-for="i in [0, 1, 2, 3, 4]" 
        :key="i"
        :x1="centerX" 
        :y1="centerY"
        :x2="centerX + radius * Math.cos(getAngle(i))"
        :y2="centerY + radius * Math.sin(getAngle(i))"
        class="stroke-slate-800/60 stroke-[0.8px]"
      />

      <!-- Skills filled area polygon -->
      <polygon 
        :points="pointsCoordinates" 
        class="fill-indigo-600/20 stroke-indigo-500 stroke-[2px] transition-all duration-700 ease-out" 
      />

      <!-- Hover active skill highlight polygon (draws when a specific node is selected) -->
      <polygon 
        v-if="hoveredIndex !== null"
        :points="pointsCoordinates" 
        class="fill-indigo-500/10 stroke-indigo-400 stroke-[1px] animate-pulse"
      />

      <!-- Pentagon outer label texts -->
      <text 
        v-for="(label, i) in labelNames" 
        :key="i"
        :x="centerX + (radius + 20) * Math.cos(getAngle(i))"
        :y="centerY + (radius + 20) * Math.sin(getAngle(i)) + 4"
        text-anchor="middle"
        :class="[
          hoveredIndex === i 
            ? 'fill-indigo-400 font-bold drop-shadow-[0_0_8px_rgba(129,140,248,0.5)]' 
            : 'fill-slate-500 font-medium'
        ]"
        class="text-[10px] font-sans transition-all duration-300"
      >
        {{ label }}
      </text>

      <!-- Dimension interactive point dots -->
      <g>
        <circle 
          v-for="(pt, i) in markerCoordinates" 
          :key="i"
          :cx="pt.x" 
          :cy="pt.y" 
          :r="hoveredIndex === i ? 6 : 4.5"
          @mouseenter="emit('hoverPoint', i)"
          @mouseleave="emit('hoverPoint', null)"
          :class="[
            hoveredIndex === i 
              ? 'fill-emerald-400 stroke-emerald-200 stroke-2 scale-110' 
              : 'fill-indigo-400 stroke-indigo-600 stroke-[1px] hover:fill-emerald-400 hover:stroke-emerald-200'
          ]"
          class="cursor-pointer transition-all duration-300 origin-center"
        />
      </g>
    </svg>
  </div>
</template>
