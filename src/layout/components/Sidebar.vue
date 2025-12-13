<template>
  <div style="border-bottom: 1px solid #dcdfe6;border-right: 1px solid #dcdfe6">
    <el-image :src="logoSvg" class="logo" fit="contain" />
    <span class="title" style="float: right;position: relative;margin-top: -45px;margin-right: 50px;font-size: 20px; ">h-admin</span>
  </div>
  <div>
    <el-menu
      :default-active="activePath"
      router
      unique-opened
      class="sidebar"
    >
      <template v-for="item in menus" :key="item.id">
        <el-sub-menu v-if="item.children?.length" :index="item.path">
          <template #title>
            <el-icon><component :is="item.icon" /></el-icon>
            <span>{{ item.name }}</span>
          </template>

          <el-menu-item
            v-for="child in item.children"
            :key="child.id"
            :index="child.path"
          >
            <el-icon><component :is="child.icon" /></el-icon>
            <span>{{ child.name }}</span>
          </el-menu-item>
        </el-sub-menu>

        <el-menu-item v-else :index="item.path">
          <el-icon><component :is="item.icon" /></el-icon>
          <span>{{ item.name }}</span>
        </el-menu-item>
      </template>
    </el-menu>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue';
import { useMenuStore } from '@/store/menu';
import { useRoute } from 'vue-router';

// 导入图片资源
import logoSvg from '@/assets/logo.svg';

// 显式定义组件名以满足多词要求
defineOptions({
  name: "SidebarMenu"
});

const menuStore = useMenuStore();
const route = useRoute();

const menus = computed(() => menuStore.menus);
const activePath = computed(() => route.path);
</script>

<style scoped>
.sidebar {
  width: 220px;
  height: 100vh;
  border-right: 1px solid #dcdfe6;
}

.logo {
  width: 70px;
  height: 35px;
  display: block;
  margin-left: 10px;
  margin-top: 10px;
  margin-bottom: 10px;
}
</style>
