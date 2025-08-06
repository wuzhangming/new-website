<template>
  <ExpandableGallery :images="galleryData.slice(0, 6)" />
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { ExpandableGallery } from '@/components/ui/expandable-gallery';
const imageModules = import.meta.glob('@/assets/images/*.jpg', { eager: true });
const galleryData = ref(Object.values(imageModules).map((m: any) => m.default));
</script>
