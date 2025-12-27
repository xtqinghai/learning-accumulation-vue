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
  name: "h-boot后台管理系统",
  version: "v1.0.0",
  backend: "Spring Boot 3 + Spring Security 6 + JWT",
  frontend: "Vue3 + Vite + Element Plus +TypeScript + Pinia",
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
  "操作日志 √",
  "登录日志 √",
  "CMS 更新记录 系统消息 首页新闻 登录页宣传 未来计划",
  "文件上传/大文件上传",
  "项目组件：1、数据管理  基础数据根据配置文件配置 带有上传下载",
  "项目组件：2、解析las、wiss、form1.txt文件",
  "项目组件：3、配置客户复杂Excel模板，然后对应数据字段，进行导入",
  "工作流",
  "图表",
  "报表",
  "数据大屏",
  "在线用户监控",
  "防重复提交 + 接口幂等",
  "菜单按钮级别权限",
  "多租户支持",
  "前端主题切换"
]);

onMounted(async () => {
  // 从后端获取首页数据
  /*try {
    const data = await request.get("/api/name/dashboard");
    // 后端 R<T> 拦截器已自动返回 data
    systemInfo.value.startTime = data.startTime;
    changelog.value = data.changelog;
  } catch (e) {
    console.error("加载首页数据失败", e);
  }*/
});
</script>

<style scoped>
.dashboard-container {
  overflow-y: auto;
  width: 100%;
  height: calc(100vh - 100px); /* 调整高度，减去顶部导航栏高度 */
  padding: 20px;
}

.grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 20px;
  margin-top: 20px;
}

/* 卡片样式优化 */
.el-card {
  border: 1px solid #dcdfe6;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.card-title {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 15px;
  color: #303133;
}

/* 响应式调整 */
@media (max-width: 992px) {
  .grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 768px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
</style>
