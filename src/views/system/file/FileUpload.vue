<script setup lang="ts">
import SparkMD5 from 'spark-md5'
import {upload} from '@/utils/request/upload.ts'
import FileAPI from '@/api/sys/file-api.ts'
import { ElMessage } from 'element-plus'

const emit = defineEmits(['success'])
const CHUNK_SIZE = 5 * 1024 * 1024 // 5MB

const upload = async (file: File) => {
  // 1. 计算 hash
  const hash = await calcHash(file)

  // 2. 秒传判断
  const exists = await FileAPI.checkFile(hash)
  if (exists) {
    ElMessage.success('秒传成功')
    emit('success')
    return
  }

  // 3. 分片
  const chunks = Math.ceil(file.size / CHUNK_SIZE)
  for (let i = 0; i < chunks; i++) {
    const chunk = file.slice(i * CHUNK_SIZE, (i + 1) * CHUNK_SIZE)
    const form = new FormData()
    form.append('file', chunk)
    form.append('fileHash', hash)
    form.append('chunkIndex', String(i))
    form.append('totalChunks', String(chunks))
    form.append('fileName', file.name)



    await upload('/api/v1/file/upload/chunk', form, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
  }

  // 4. 合并
  await FileAPI.mergeChunk({
    fileHash: hash,
    fileName: file.name,
    totalChunks: chunks
  })

  ElMessage.success('上传成功')
  emit('success')
}

const calcHash = (file: File) =>
  new Promise<string>((resolve) => {
    const spark = new SparkMD5.ArrayBuffer()
    const reader = new FileReader()
    reader.onload = e => {
      spark.append(e.target!.result as ArrayBuffer)
      resolve(spark.end())
    }
    reader.readAsArrayBuffer(file)
  })
</script>

<template>
  <el-upload
    :show-file-list="false"
    :auto-upload="false"
    :on-change="file => upload(file.raw!)"
  >
    <el-button type="primary">上传文件</el-button>
  </el-upload>
</template>
