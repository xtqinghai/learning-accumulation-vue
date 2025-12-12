<template>
  <div class="dashboard-container">
    <!-- 顶部欢迎语 -->
    <el-card class="mb-20">
      <div class="title">欢迎使用后台管理系统</div>
      <div class="subtitle">该系统用于学习 Vue3 + SpringBoot3 + RBAC 权限体系</div>
    </el-card>

    <!-- 三列卡片 -->
    <div class="grid">
      <!-- 系统概况 -->
      <el-card>
        <div class="card-title">系统主要概况</div>
        <el-descriptions :column="1" border>
          <el-descriptions-item label="系统名称">{{ systemInfo.name }}</el-descriptions-item>
          <el-descriptions-item label="版本号">{{ systemInfo.version }}</el-descriptions-item>
          <el-descriptions-item label="后端框架">{{ systemInfo.backend }}</el-descriptions-item>
          <el-descriptions-item label="前端框架">{{ systemInfo.frontend }}</el-descriptions-item>
          <el-descriptions-item label="最后启动时间">{{ systemInfo.startTime }}</el-descriptions-item>
        </el-descriptions>
      </el-card>

      <!-- 系统更新记录 -->
      <el-card>
        <div class="card-title">系统更新记录</div>
        <el-timeline>
          <el-timeline-item
            v-for="(item, index) in changelog"
            :key="index"
            :timestamp="item.date"
            type="primary"
          >
            {{ item.desc }}
          </el-timeline-item>
        </el-timeline>
      </el-card>

      <!-- 未来集成目标 -->
      <el-card>
        <div class="card-title">未来集成目标</div>
        <el-tag
          v-for="(item, index) in roadmap"
          :key="index"
          type="success"
          class="tag"
        >
          {{ item }}
        </el-tag>
      </el-card>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted } from "vue";
// import request from "@/utils/request";
defineOptions({
  name: "AdminDashboard" // 设置多单词组件名
});
// 系统概况
const systemInfo = ref({
  name: "后台管理系统",
  version: "v1.0.0",
  backend: "Spring Boot 3 + Spring Security 6 + JWT",
  frontend: "Vue3 + Vite + Element Plus",
  startTime: ""
});
// 定义更新记录项的类型
interface ChangelogItem {
  date: string;
  desc: string;
}
// 更新记录
const changelog = ref<ChangelogItem[]>([]);

// 未来 roadmap
const roadmap = ref<string[]>([
  "在线用户监控",
  "操作日志",
  "登录日志",
  "菜单按钮级别权限",
  "导出与数据大屏",
  "多租户支持",
  "前端主题切换"
]);

onMounted(async () => {
  // 从后端获取首页数据
  /*try {
    const data = await request.get("/api/system/dashboard");
    // 后端 R<T> 拦截器已自动返回 data
    systemInfo.value.startTime = data.startTime;
    changelog.value = data.changelog;
  } catch (e) {
    console.error("加载首页数据失败", e);
  }*/
});
</script>

<style scoped>
.layout-container {
  display: flex;
  height: 100vh;
  width: 100vw; /* 确保布局容器占满整个视窗宽度 */
}

.main-container {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0; /* 允许主容器收缩 */
}

.content-container {
  flex: 1;
  padding: 15px;
  overflow-y: auto;
  width: 100%; /* 确保内容容器占满可用宽度 */
  box-sizing: border-box; /* 包含padding在内计算宽度 */
}

.sidebar {
  width: 220px;
  height: 100vh;
  border-right: 1px solid #dcdfe6;
  flex-shrink: 0; /* 防止侧边栏在空间不足时收缩 */
}

/* 响应式优化 */
@media (max-width: 768px) {
  .sidebar {
    width: 60px; /* 移动端折叠侧边栏 */
  }
}
</style>
