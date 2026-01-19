<template>
  <div :style="'height:' + height">
    <iframe id="warmChart" :src="url" style="width: 100%; height: 100%" />
  </div>
</template>
<script lang="ts">
import { useUserStore} from '@/store/user.js'
export default {
  name: "WarmFlow",
  data() {
    return {
      height: document.documentElement.clientHeight - 94.5 + "px;",
      url: "",
    };
  },
  mounted() {
    const id = this.$route.query.id;
    const onlyDesignShow = this.$route.query.onlyDesignShow;
    const baseUrl = `http://localhost:8080/warm-flow-ui/index.html?id=${id}&onlyDesignShow=${onlyDesignShow}`;
    this.url = baseUrl + `&showGrid=true&Authorization=Bearer ` + useUserStore().token;
    // this.url = baseUrl + `&showGrid=true&Authorization=Bearer ` + getToken();
    window.addEventListener("message", this.handleMessage);
  },
  beforeUnmount() {
    window.removeEventListener("message", this.handleMessage);
  },
  methods: {
    handleMessage(event) {
      console.log(event.data.method, event);
      switch (event.data.method) {
        case "close":
          this.close();
          break;
      }
    },
    close() {
      // 路由参数传递时间戳 来触发页面刷新
      const obj = {
        path: "/flow/definition",
        query: { t: Date.now(), pageNum: this.$route.query.pageNum },
      };
      this.$tab.closeOpenPage(obj);
    },
    handleTheme(theme) {
      // 获取目标窗口对象
      const targetWindow = document.getElementById("warmChart").contentWindow;
      targetWindow.postMessage({ type: theme }, "*");
    },
  },
};
</script>
