<template>
  <div class="tres-demo">
    <el-card shadow="never">
      <template #header>
        <div class="card-header">
          <span>TresJS 示例</span>
          <el-tag type="success">3D</el-tag>
        </div>
      </template>
      <p class="tip">拖拽旋转视角，滚轮缩放。</p>

      <div class="tres-canvas-wrap">
        <TresCanvas clear-color="#3b82f6" style="height: 100%">
          <TresPerspectiveCamera
            :position="[5, 5, 5]"
            :look-at="[0, 0, 0]"
            :fov="45"
            :near="0.1"
            :far="1000"
          />
          <TresScene>
            <TresAmbientLight :intensity="0.6" />
            <TresDirectionalLight :position="[3, 5, 4]" :intensity="1.2" />

            <TresMesh ref="cubeRef" :rotation="[0.4, 0.2, 0]">
              <TresBoxGeometry :args="[2, 2, 2]" />
              <TresMeshNormalMaterial />
            </TresMesh>
          </TresScene>
        </TresCanvas>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { useRenderLoop } from '@tresjs/core';
import type { Mesh } from 'three';

const cubeRef = ref<Mesh>();

const { resume, pause, onLoop } = useRenderLoop();

const { off: stopLoop } = onLoop(({ elapsed }) => {
  if (cubeRef.value) {
    cubeRef.value.rotation.y = elapsed * 0.5;
    cubeRef.value.rotation.x = Math.sin(elapsed * 0.5) * 0.5 + 0.4;
  }
});

onMounted(() => {
  resume();
});

onBeforeUnmount(() => {
  stopLoop();
  pause();
});
</script>

<style scoped>
.tres-demo {
  height: calc(100dvh - 190px);
  min-height: 420px;
}

.tip {
  margin: 0 0 12px;
  color: var(--el-text-color-secondary);
  font-size: 13px;
}

.tres-demo :deep(.el-card) {
  height: 100%;
}

.tres-demo :deep(.el-card__body) {
  display: flex;
  flex-direction: column;
  height: calc(100% - 60px);
  padding: 12px;
  overflow: hidden;
}

.tres-canvas-wrap {
  flex: 1;
  min-height: 0;
  overflow: hidden;
  border-radius: 8px;
}

.tres-canvas-wrap :deep(canvas) {
  cursor: grab;
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
</style>
