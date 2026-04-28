<template>
  <div class="file-upload">
    <el-upload
      :show-file-list="false"
      :before-upload="beforeUpload"
      :http-request="handleUpload"
      :disabled="loading"
    >
      <el-button :loading="loading" type="primary" icon="Upload">上传附件</el-button>
    </el-upload>
    <el-text v-if="modelValue" class="upload-hint" type="success">已上传，文件ID：{{ modelValue }}</el-text>
  </div>
</template>

<script setup lang="ts">
import type { UploadRequestOptions } from 'element-plus';
import { upload } from '@/utils/request/upload';

interface Props {
  modelValue?: string | number | null;
  fileType?: string[];
  fileSize?: number;
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: undefined,
  fileType: () => [],
  fileSize: 20
});

const emit = defineEmits(['update:modelValue']);
const loading = ref(false);

function beforeUpload(file: File) {
  const allowTypes = props.fileType.map((item) => item.toLowerCase());
  if (allowTypes.length) {
    const ext = file.name.split('.').pop()?.toLowerCase() || '';
    if (!allowTypes.includes(ext)) {
      ElMessage.error(`仅支持 ${allowTypes.join('、')} 文件`);
      return false;
    }
  }

  if (props.fileSize && file.size / 1024 / 1024 > props.fileSize) {
    ElMessage.error(`文件大小不能超过 ${props.fileSize}MB`);
    return false;
  }

  return true;
}

async function handleUpload(options: UploadRequestOptions) {
  const form = new FormData();
  form.append('file', options.file);
  loading.value = true;
  try {
    const res: any = await upload('/v1/file/upload', form);
    emit('update:modelValue', res?.id ?? res?.fileId ?? res?.data?.id);
    ElMessage.success('上传成功');
  } finally {
    loading.value = false;
  }
}
</script>

<style scoped>
.file-upload {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.upload-hint {
  word-break: break-all;
}
</style>
