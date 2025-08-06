<template>
  <div :class="cn('flex h-96 w-full gap-2', props.class)">
    <div
      v-for="image in images"
      :key="image"
      class="relative flex h-full flex-1 cursor-pointer overflow-hidden rounded-xl transition-all duration-500 ease-in-out hover:flex-[2] hover:scale-105"
    >
      <img
        class="relative h-full object-cover"
        :src="image"
        :alt="image"
      />
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { HTMLAttributes } from "vue";
import { cn } from "@/lib/utils";

interface Props {
  images: string[];
  class?: HTMLAttributes["class"];
}

const props = defineProps<Props>();
</script>

<!-- 这是你应该添加到 ExpandableGallery.vue 文件底部的代码 -->
<style scoped>
.gallery-wrapper {
  width: 90vw;
  /* 最佳实践：总是为 vw/vh 单位设置一个最大值，防止在超大屏幕上内容过宽，影响阅读 */
  max-width: 1200px;
  margin-left: auto;
  margin-right: auto;
  /* 这里还可以添加其他你希望这个容器拥有的样式，例如： */
  display: grid;
  grid-template-columns: repeat(5, 1fr); /* 举例：一个五列的网格布局 */
  gap: 16px; /* 举例：网格间距 */
}

img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}
</style>
