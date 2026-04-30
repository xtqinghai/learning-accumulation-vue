<template>
  <div class="container">
    <el-dialog v-model="visible" draggable title="审批记录" :width="props.width" :height="props.height" :close-on-click-modal="false">
      <el-tabs v-model="tabActiveName" class="demo-tabs">
        <el-tab-pane v-loading="loading" label="流程图" name="image" style="height: 68vh">
          <FlowChart v-if="insId" :ins-id="insId" />
        </el-tab-pane>
        <el-tab-pane v-loading="loading" label="审批信息" name="info">
          <el-table :data="historyList" style="width: 100%" border fit>
            <el-table-column type="index" label="序号" align="center" width="60" />
            <el-table-column prop="nodeName" label="任务名称" sortable align="center" />
            <el-table-column prop="approveName" :show-overflow-tooltip="true" label="办理人" sortable align="center">
              <template #default="scope">
                <template v-if="scope.row.approveName">
                  <el-tag v-for="(item, index) in String(scope.row.approveName).split(',')" :key="index" type="success">{{ item }}</el-tag>
                </template>
                <template v-else>
                  <el-tag type="info">无</el-tag>
                </template>
              </template>
            </el-table-column>
            <el-table-column prop="flowStatus" label="状态" width="80" sortable align="center">
              <template #default="scope">
                <DictTag :options="wf_task_status" :value="scope.row.flowStatus" />
              </template>
            </el-table-column>
            <el-table-column prop="message" label="审批意见" :show-overflow-tooltip="true" sortable align="center" />
            <el-table-column prop="createTime" label="开始时间" width="160" :show-overflow-tooltip="true" sortable align="center" />
            <el-table-column prop="updateTime" label="结束时间" width="160" :show-overflow-tooltip="true" sortable align="center" />
            <el-table-column prop="runDuration" label="运行时长" width="140" :show-overflow-tooltip="true" sortable align="center" />
            <el-table-column prop="attachmentList" width="120" label="附件" align="center">
              <template #default="scope">
                <el-popover v-if="scope.row.attachmentList?.length" placement="right" :width="310" trigger="click">
                  <template #reference>
                    <el-button type="primary">附件</el-button>
                  </template>
                  <el-table border :data="scope.row.attachmentList">
                    <el-table-column prop="originalName" width="202" :show-overflow-tooltip="true" label="附件名称" />
                    <el-table-column prop="name" width="80" align="center" :show-overflow-tooltip="true" label="操作">
                      <template #default="tool">
                        <el-button link type="primary" @click="handleDownload(tool.row.ossId)">下载</el-button>
                      </template>
                    </el-table-column>
                  </el-table>
                </el-popover>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
      </el-tabs>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { flowHisTaskList } from '@/api/workflow/instance';
import { listByIds } from '@/api/system/oss';
import { download } from '@/utils/request';
import { propTypes } from '@/utils/propTypes';
import FlowChart from '@/components/Process/flowChart.vue';
import DictTag from '@/components/DictTag.vue';

const proxy = getCurrentInstance()!.proxy as any;
const { wf_task_status } = toRefs<any>(proxy?.useDict('wf_task_status'));

const props = defineProps({
  width: propTypes.string.def('80%'),
  height: propTypes.string.def('100%')
});

const loading = ref(false);
const visible = ref(false);
const historyList = ref<Array<any>>([]);
const tabActiveName = ref('image');
const insId = ref<string | number | null>(null);

const getIds = async (ids: string | number) => listByIds(ids);

const init = async (businessId: string | number) => {
  visible.value = true;
  loading.value = true;
  tabActiveName.value = 'image';
  historyList.value = [];
  insId.value = null;

  try {
    const resp: any = await flowHisTaskList(businessId);
    const detail = resp.data || resp || {};
    historyList.value = Array.isArray(detail.list) ? detail.list : [];
    insId.value = detail.instanceId ?? null;

    await Promise.all(
      historyList.value.map(async (item) => {
        if (!item.ext) {
          item.attachmentList = [];
          return;
        }
        const res: any = await getIds(item.ext);
        item.attachmentList = res.data || res || [];
      })
    );
  } finally {
    loading.value = false;
  }
};

const handleDownload = (ossId: string | number) => {
  download({
    url: `/v1/file/download/${ossId}`
  });
};

/**
 * 对外暴露子组件方法
 */
defineExpose({
  init
});
</script>

<style lang="scss" scoped>
.container {
  :deep(.el-dialog .el-dialog__body) {
    max-height: calc(100vh - 170px) !important;
    min-height: calc(100vh - 170px) !important;
  }
}
</style>
