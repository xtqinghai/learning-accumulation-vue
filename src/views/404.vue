<template>
  <div class="wh-full mx-auto flex-center flex-col lg:flex-row">
    <div class="w-75">
      <div class="oops mb-5 text-[2rem] font-bold">OOPS！ 404</div>
      <div class="info text-gray mb-7 text-[0.8125rem]">
        该页面无法访问。
        <el-link type="primary" href="https://gitee.com/438704315" target="_blank">
          GITEE地址
        </el-link>
      </div>
      <div class="headline mb-2.5 text-xl font-bold text-[#222]">抱歉，您访问的页面不存在。</div>
      <div class="info text-gray mb-7 text-[0.8125rem]">
        请确认您输入的网址是否正确，或者点击下方按钮返回首页。
      </div>
      <el-button round type="primary" class="btn h-9 w-28 mb-10" @click="back">返回首页</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';

defineOptions({ name: 'NotFoundPage' });

const router = useRouter();
const back = () => router.push("/");
</script>

<style scoped>

</style>
