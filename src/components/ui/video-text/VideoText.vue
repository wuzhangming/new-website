<template>
  <!-- 这是根元素 -->
  <div class="relative" :class="props.class">
    <!--
      这是第二个、正确嵌套在根元素内部的div。
      它作为视频的容器。
    -->
    <div
      class="absolute inset-0 z-10"
      :style="{
        maskImage: dataUrlMask,
        WebkitMaskImage: dataUrlMask,
        WebkitMaskSize: 'contain',
        maskRepeat: 'no-repeat',
        WebkitMaskRepeat: 'no-repeat',
        maskPosition: 'center',
        WebkitMaskPosition: 'center',
      }"
    >
      <video
        :src="props.src"
        class="size-full object-cover"
        :autoplay="autoPlay"
        :muted="muted"
        :loop="loop"
        :preload="preload"
      >
        Your browser does not support the video tag.
      </video>

    </div>
      <svg
        class="relative z-20 pointer-events-none"
        :style="{ visibility: 'hidden' }"
        :viewBox="`0 0 ${viewBoxWidth} 100`"
        :width="svgWidth"
      >
       <text
        x="50%"
        y="50%"
        :font-size="fontSizeForSvg"
        :font-weight="props.fontWeight"
        :text-anchor="props.textAnchor"
        :dominant-baseline="props.dominantBaseline ?? 'central'"
        :font-family="props.fontFamily"
      >
        <tspan
          v-for="(line, index) in contentLines"
          :key="index"
          x="50%"
          :dy="index === 0 ? 0 : `${props.lineHeight}em`"
        >
          {{ line }}
        </tspan>
       </text>
       </svg>

    <!-- 这个span和上面的div是并列的兄弟节点，都在根div内部 -->
    <span class="sr-only">{{ contentLines.join(' ') }}</span>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch, computed, useSlots, type VNode } from "vue";

// Props接口 和 props 的 withDefaults 定义保持不变
interface Props {
  src: string; class?: string; autoPlay?: boolean; muted?: boolean;
  loop?: boolean; preload?: "auto" | "metadata" | "none"; fontSize?: string | number;
  fontWeight?: string | number; textAnchor?: string; dominantBaseline?: string;
  fontFamily?: string; lineHeight?: number;
}
const props = withDefaults(defineProps<Props>(), {
  class: "", autoPlay: true, muted: true, loop: true, preload: "auto",
  fontSize: 20, fontWeight: "bold", textAnchor: "middle",
  dominantBaseline: "middle", fontFamily: "sans-serif", lineHeight: 1.2,
});

// contentLines 的计算逻辑保持不变
const defaultSlot = useSlots().default;
const contentLines = computed<string[]>(() => {
  if (!defaultSlot) return [];
  const nodes = defaultSlot();
  const lines: string[] = [];
  let currentLine = '';
  nodes.forEach(node => {
    if (node.type === 'br') {
      lines.push(currentLine.trim());
      currentLine = '';
    } else if (node.children && typeof node.children === 'string') {
      currentLine += node.children;
    }
  });
  lines.push(currentLine.trim());
  return lines.filter(line => line.length > 0);
});

// svgMask 和 dataUrlMask 的定义保持不变
const svgMask = ref("");
const dataUrlMask = computed(() => `url("data:image/svg+xml,${encodeURIComponent(svgMask.value)}")`);

// ------------------- 以下是补充和修正的变量定义 -------------------

const FONT_SIZE_IN_SVG_UNITS = 100;

// 修正1: 明确定义模板中使用的所有变量
const viewBoxHeight = computed(() => {
  const lineCount = contentLines.value.length;
  if (lineCount <= 1) return FONT_SIZE_IN_SVG_UNITS;
  return FONT_SIZE_IN_SVG_UNITS + (lineCount - 1) * (FONT_SIZE_IN_SVG_UNITS * (props.lineHeight ?? 1.2));
});
const viewBoxWidth = ref(1000);

// 这是你缺少的两个变量定义！
const svgWidth = computed(() => (typeof props.fontSize === 'number' ? `${props.fontSize * 6}vw` : `80vw`));
const fontSizeForSvg = computed(() => FONT_SIZE_IN_SVG_UNITS);

// ------------------- `updateSvgMask` 函数也需要修正 -------------------
function updateSvgMask() {
  const tspanLines = contentLines.value.map((line, index) => {
    // 步骤 1: 计算一个初始的 dy，用于将整个文本块向上移动，从而实现垂直居中。
    const totalLines = contentLines.value.length;
    let dy;

    if (index === 0) {
      // 这是第一行。它的偏移量需要将整个文本块的中心对齐到父级<text>的y坐标上。
      // 计算方式是：向上移动 (总行数 - 1) * 行高 的一半。
      const totalBlockHeightInEm = (totalLines - 1) * (props.lineHeight ?? 1.2);
      dy = `-${totalBlockHeightInEm / 2}em`;
    } else {
      // 这是后续行。它的偏移量就是标准的行高。
      dy = `${props.lineHeight ?? 1.2}em`;
    }

    return `<tspan x='50%' dy='${dy}'>${line}</tspan>`;
  }).join('');

  // 步骤 2: 在 <svg> 的 <text> 元素中，建立一个完美的居中锚点。
  svgMask.value = `<svg xmlns='http://www.w3.org/2000/svg'
                      width='100%' height='100%'
                      viewBox='0 0 ${viewBoxWidth.value} ${viewBoxHeight.value}'>
                    <text
                      x='50%'
                      y='50%'
                      font-size='${FONT_SIZE_IN_SVG_UNITS}'
                      font-weight='${props.fontWeight}'
                      text-anchor='middle'
                      dominant-baseline='middle'
                      font-family='${props.fontFamily}'
                    >
                      ${tspanLines}
                    </text>
                  </svg>`;
}

// Watchers 和生命周期钩子保持不变
watch(contentLines, updateSvgMask, { immediate: true });
watch(
  () => [
    props.fontSize, props.fontWeight, props.textAnchor,
    props.dominantBaseline, props.fontFamily, props.lineHeight
  ],
  updateSvgMask
);
onMounted(() => { window.addEventListener("resize", updateSvgMask); });
onUnmounted(() => { window.removeEventListener("resize", updateSvgMask); });
</script>
