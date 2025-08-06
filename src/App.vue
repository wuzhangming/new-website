<template>
  <ParticlesBg class="global-background" />
  <FluidCursor class="global-cursor" />

  <main class="page-container">

    <!-- 第一屏： -->
  <section class="page">

    <!-- 第一个 -->
    <VideoText
    src="public/video/网站5.mp4"
    :font-size="18"
    class="title-main">
      my world
    </VideoText>

    <!--第二个 -->
    <VideoText
      src="public/video/网站7.mp4"
      :font-size="19"
      class="title-passion">
      my passion
    </VideoText>

  </section>


  <!-- 2222222222222222222222 -->
  <section class="page page-gallery">
    <TextGenerateEffect class="gallery-title"
      words="Meaningful scenes I’ve been through"
    />

   <ExpandableGallery  class="gallery2"
    v-if="imagesPage1.length > 0" :images="imagesPage1" />
  </section>



<!-- 33333333 -->
<section class="page page-gallery">
  <ExpandableGallery v-if="imagesPage2.length > 0" :images="imagesPage2" />
</section>


<!-- 4444444 -->

<section class="particle-section">

  <!-- 这里是粒子效果的容器 -->
  <div class="particle-container">
    <ParticleImage
      :imageSrc="particleImg"
      class="particle-image"
      :canvasWidth="1200"
      :canvasHeight="600"
      :particleSize="1"

    />
  </div>

</section>




  </main>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { ExpandableGallery } from '@/components/ui/expandable-gallery';
import { ParticlesBg } from '@/components/ui/particles-bg';
import { FluidCursor } from '@/components/ui/fluid-cursor';
import { VideoText } from '@/components/ui/video-text';
import { TextGenerateEffect } from '@/components/ui/TextGenerateEffect';
import { ScratchToReveal } from '@/components/ui/Scratch-To-Reveal';
import { ParticleImage } from '@/components/ui/particle-image';
import particleImg from '@/assets/images/粒子效果 1.png';


const imagesPage1 = ref<string[]>([]);
const imagesPage2 = ref<string[]>([]);

onMounted(async () => {
  const imageModules = import.meta.glob('@/assets/images/*.jpg', { eager: false });
  const imageImporters = Object.values(imageModules);
  const loadedModulesPromises = imageImporters.map(importer => importer());
  const resolvedModules = await Promise.all(loadedModulesPromises);

  // 修正：在这里为 moduleOrFn 提供一个明确的类型（在这里我们用 any 来简化处理）
  // 这就相当于用“钥匙”打开了“保险箱”
  const allImagesPromises = resolvedModules.map(async (moduleOrFn: any) => {
    if (typeof moduleOrFn === 'function') {
      const finalModule = await moduleOrFn();
      return finalModule.default;
    } else {
      return moduleOrFn.default;
    }
  });

  const allImages = await Promise.all(allImagesPromises);
  imagesPage1.value = allImages.slice(0, 6);
  imagesPage2.value = allImages.slice(6, 12);
});
</script>


<style scoped>


.global-background,
.global-cursor {
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;
}


.page-container {
  position: relative; /* 赋予相对定位，这是创建层叠上下文的前提 */
  z-index: 0;         /* 任何非 'auto' 的 z-index 都会激活新的层叠上下文 */
  width: 100vw;
  overflow-y: scroll;
  scroll-behavior: smooth;
}

.page {
  height: 100vh; /* 每一屏高度 */
  width: 100vw;
  max-width: 1200px;
  margin-left: auto;
  margin-right: auto;
  padding-top: 15vh;    /* Use padding to create space above content */
  padding-bottom: 15vh; /* Use padding to create space below content */
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: transparent;
  position: relative;
  z-index: 1; /* 确保内容在背景上面 */
}

.page-gallery {
  width: 90vw;
  position: relative;
  flex-direction: column;
  gap: 2rem;
  height: 100%;
}

.gallery-title2 {
  font-size: 2vw;
  color: white;
  text-align: left;
  width: 90%;
  margin-bottom: 2rem;

}

.title-main,
.title-passion {
  position: absolute;

  /* 这是一个高级技巧，可以确保元素以其中心点进行定位，而不是左上角 */
  transform: translate(-50%, -50%);
  will-change: transform;

}

/*
  针对“my world”（位置1）的定位指令
  你可以微调这些百分比值来达到你想要的确切位置
*/
.title-main {
  top: 20%;   /* 距离画布顶部 30% */
  left: 30%;  /* 距离画布左侧 25% */
}


.title-passion {
  top: 75%;   /* 距离画布顶部 750% */
  left: 65%;  /* 距离画布左侧 75% */
}


.gallery-title {
  font-size: 3vw;
  color: white;
  text-align: center;
  margin-bottom: 2rem;
  transform: translateX(-230px) translateY(-8px);
}

.particle-section {
  width: 100%;
  padding: 5rem 0; /* 上下留出一些边距 */
  display: flex; /* 使用 flex 只是为了居中内部的容器，而不是管理 canvas */
  justify-content: center;
  align-items: center;
}

/*
  这就是为粒子效果准备的“舞台”
*/
.particle-container {
  position: relative; /* <<<<<< 最关键的一步！这成为了 canvas 的定位锚点 */
  width: 1200px;
  height: 600px;
}

.particle-container > canvas {

  position: absolute;
  color: white;


  /*
    第2步：将它的左上角与容器的左上角对齐。
  */
  top: 0;
  left: 0;
  z-index: 2;

  /*
    第3步 (可选但推荐): 确保它的大小与容器完全一致，以防万一。
  */
  width: 100%;
  height: 100%;
  display: block !important;

}

</style>
