<template>
  <div class="photo-page">
    <aside class="photo-sidebar">
      <div class="sidebar-title">
        <el-icon><PictureFilled /></el-icon>
        <span>家庭相册</span>
      </div>

      <nav class="album-nav">
        <button :class="['nav-item', { active: selectedAlbumId === undefined }]" @click="selectAlbum(undefined)">
          <el-icon><Collection /></el-icon>
          <span>全部媒体</span>
          <strong>{{ total }}</strong>
        </button>
        <div class="nav-section-title">
          <span>相册</span>
          <el-tooltip content="新建相册">
            <el-button text circle :icon="Plus" @click="openAlbumDialog()" />
          </el-tooltip>
        </div>
        <button
          v-for="album in albums"
          :key="album.id"
          :class="['nav-item', { active: selectedAlbumId === album.id }]"
          @click="selectAlbum(album.id)"
        >
          <el-icon><FolderOpened /></el-icon>
          <span class="ellipsis">{{ album.name }}</span>
          <strong>{{ album.mediaCount }}</strong>
        </button>
      </nav>

      <div class="tag-filter">
        <div class="nav-section-title"><span>标签</span></div>
        <button :class="['tag-item', { active: !query.tagId }]" @click="selectTag(undefined)">全部标签</button>
        <button v-for="tag in tags" :key="tag.id" :class="['tag-item', { active: query.tagId === tag.id }]" @click="selectTag(tag.id)">
          <span># {{ tag.name }}</span><strong>{{ tag.usageCount }}</strong>
        </button>
      </div>
    </aside>

    <main class="photo-main">
      <header class="main-header">
        <div class="heading-block">
          <h1>{{ currentAlbum?.name || '全部媒体' }}</h1>
          <p v-if="currentAlbum?.description">{{ currentAlbum.description }}</p>
          <span>{{ total }} 项 · {{ formatBytes(currentAlbum?.totalSize || visibleTotalSize) }}</span>
        </div>
        <div class="header-actions">
          <el-tooltip content="选择图片或视频">
            <el-button :icon="Upload" type="primary" @click="fileInput?.click()">上传文件</el-button>
          </el-tooltip>
          <el-tooltip content="选择整个目录">
            <el-button :icon="FolderAdd" @click="directoryInput?.click()">上传目录</el-button>
          </el-tooltip>
          <el-dropdown v-if="currentAlbum" trigger="click">
            <el-button :icon="MoreFilled" circle aria-label="相册操作" />
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item :icon="Edit" @click="openAlbumDialog(currentAlbum)">编辑相册</el-dropdown-item>
                <el-dropdown-item :icon="Download" @click="exportCurrentAlbum">导出离线相册</el-dropdown-item>
                <el-dropdown-item :icon="Delete" divided @click="removeAlbum">删除相册</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
          <input ref="fileInput" hidden type="file" accept="image/*,video/*" multiple @change="onFileChange" />
          <input ref="directoryInput" hidden type="file" accept="image/*,video/*" multiple webkitdirectory directory @change="onFileChange" />
        </div>
      </header>

      <section class="toolbar-band">
        <el-input v-model="query.keyword" clearable :prefix-icon="Search" placeholder="搜索名称、地点、相机或描述" @keyup.enter="loadMedia" @clear="loadMedia" />
        <el-select v-model="query.mediaType" clearable placeholder="全部类型" @change="loadMedia">
          <el-option label="图片" value="IMAGE" />
          <el-option label="视频" value="VIDEO" />
        </el-select>
        <div class="view-switch" role="group" aria-label="展示方式">
          <el-tooltip content="小图">
            <button :class="{ active: viewMode === 'small' }" @click="viewMode = 'small'"><el-icon><Grid /></el-icon></button>
          </el-tooltip>
          <el-tooltip content="中图">
            <button :class="{ active: viewMode === 'medium' }" @click="viewMode = 'medium'"><el-icon><Menu /></el-icon></button>
          </el-tooltip>
          <el-tooltip content="明细">
            <button :class="{ active: viewMode === 'detail' }" @click="viewMode = 'detail'"><el-icon><List /></el-icon></button>
          </el-tooltip>
        </div>
      </section>

      <section v-if="selectedIds.size" class="selection-band">
        <el-checkbox :model-value="allSelected" @change="toggleAll">已选 {{ selectedIds.size }} 项</el-checkbox>
        <div>
          <el-button :icon="CopyDocument" @click="openTransfer('COPY')">复制到相册</el-button>
          <el-button :icon="Rank" @click="openTransfer('MOVE')">移入相册</el-button>
          <el-button :icon="PriceTag" @click="openBulkTag">设置标签</el-button>
          <el-button :icon="Delete" type="danger" plain @click="removeSelected">删除</el-button>
        </div>
      </section>

      <section v-loading="loading" class="media-area">
        <el-empty v-if="!loading && !media.length" description="暂无图片或视频" />

        <div v-else-if="viewMode !== 'detail'" :class="['media-grid', viewMode]">
          <article v-for="item in media" :key="item.id" :class="['media-tile', { selected: selectedIds.has(item.id) }]">
            <button class="media-preview" @click="openDetail(item)">
              <img v-if="item.mediaType === 'IMAGE' && mediaUrls[item.id]" :src="mediaUrls[item.id]" :alt="item.displayName" />
              <div v-else-if="item.mediaType === 'VIDEO'" class="video-placeholder">
                <el-icon><VideoPlay /></el-icon><span>{{ formatDuration(item.durationMs) }}</span>
              </div>
              <el-skeleton v-else animated class="image-skeleton" />
            </button>
            <el-checkbox class="tile-check" :model-value="selectedIds.has(item.id)" @change="toggleSelected(item.id)" />
            <span v-if="item.favorite" class="favorite"><el-icon><StarFilled /></el-icon></span>
            <footer>
              <strong class="ellipsis">{{ item.displayName }}</strong>
              <span>{{ item.width && item.height ? `${item.width} × ${item.height}` : item.mediaType === 'VIDEO' ? '视频' : '图片' }}</span>
            </footer>
          </article>
        </div>

        <div v-else class="media-list">
          <article v-for="item in media" :key="item.id" :class="['media-row', { selected: selectedIds.has(item.id) }]">
            <el-checkbox :model-value="selectedIds.has(item.id)" @change="toggleSelected(item.id)" />
            <button class="row-thumb" @click="openDetail(item)">
              <img v-if="item.mediaType === 'IMAGE' && mediaUrls[item.id]" :src="mediaUrls[item.id]" :alt="item.displayName" />
              <el-icon v-else><VideoPlay /></el-icon>
            </button>
            <button class="row-name" @click="openDetail(item)"><strong>{{ item.displayName }}</strong><span>{{ item.relativePath || '直接上传' }}</span></button>
            <span>{{ item.mediaType === 'IMAGE' ? '图片' : '视频' }}</span>
            <span>{{ item.width && item.height ? `${item.width} × ${item.height}` : '-' }}</span>
            <span>{{ formatDuration(item.durationMs) }}</span>
            <span>{{ formatBytes(item.fileSize) }}</span>
            <span>{{ formatDate(item.capturedAt) }}</span>
          </article>
        </div>
      </section>

      <footer v-if="total > query.size" class="pagination-band">
        <el-pagination v-model:current-page="query.page" v-model:page-size="query.size" background layout="prev, pager, next" :total="total" @current-change="loadMedia" />
      </footer>

      <section v-if="uploadQueue.length" class="upload-queue">
        <div class="queue-header"><strong>上传任务</strong><span>{{ completedUploads }}/{{ uploadQueue.length }}</span></div>
        <div v-for="item in uploadQueue" :key="item.id" class="queue-item">
          <el-icon v-if="item.status === 'done'" class="success"><CircleCheck /></el-icon>
          <el-icon v-else-if="item.status === 'error'" class="error"><CircleClose /></el-icon>
          <el-icon v-else><Upload /></el-icon>
          <span class="ellipsis">{{ item.name }}</span>
          <el-progress :percentage="item.progress" :status="item.status === 'error' ? 'exception' : item.status === 'done' ? 'success' : undefined" />
        </div>
        <el-button v-if="completedUploads === uploadQueue.length" text @click="uploadQueue = []">清除记录</el-button>
      </section>
    </main>

    <el-dialog v-model="albumDialog.visible" :title="albumDialog.id ? '编辑相册' : '新建相册'" width="460px">
      <el-form label-position="top">
        <el-form-item label="相册名称" required><el-input v-model="albumDialog.form.name" maxlength="200" /></el-form-item>
        <el-form-item label="相册日期"><el-date-picker v-model="albumDialog.form.albumDate" type="date" value-format="YYYY-MM-DD" /></el-form-item>
        <el-form-item label="地点"><el-input v-model="albumDialog.form.locationName" maxlength="255" /></el-form-item>
        <el-form-item label="描述"><el-input v-model="albumDialog.form.description" type="textarea" :rows="3" maxlength="1000" show-word-limit /></el-form-item>
      </el-form>
      <template #footer><el-button @click="albumDialog.visible = false">取消</el-button><el-button type="primary" :loading="saving" @click="saveAlbum">保存</el-button></template>
    </el-dialog>

    <el-dialog v-model="transferDialog.visible" :title="transferDialog.mode === 'COPY' ? '复制到相册' : '移入相册'" width="420px">
      <el-select v-model="transferDialog.targetAlbumId" placeholder="选择目标相册" style="width: 100%">
        <el-option v-for="album in transferAlbums" :key="album.id" :label="album.name" :value="album.id" />
      </el-select>
      <template #footer><el-button @click="transferDialog.visible = false">取消</el-button><el-button type="primary" :loading="saving" @click="submitTransfer">确定</el-button></template>
    </el-dialog>

    <el-dialog v-model="tagDialog.visible" title="设置标签" width="460px">
      <el-select v-model="tagDialog.names" multiple filterable allow-create default-first-option placeholder="输入或选择标签" style="width: 100%">
        <el-option v-for="tag in tags" :key="tag.id" :label="tag.name" :value="tag.name" />
      </el-select>
      <template #footer><el-button @click="tagDialog.visible = false">取消</el-button><el-button type="primary" :loading="saving" @click="saveTags">保存</el-button></template>
    </el-dialog>

    <el-drawer v-model="detailVisible" size="min(760px, 94vw)" destroy-on-close @closed="closeDetail">
      <template #header><div class="drawer-title"><strong>{{ detail?.displayName }}</strong><el-tag size="small">{{ detail?.mediaType === 'VIDEO' ? '视频' : '图片' }}</el-tag></div></template>
      <div v-if="detail" class="detail-content">
        <div class="detail-stage">
          <img v-if="detail.mediaType === 'IMAGE' && detailUrl" :src="detailUrl" :alt="detail.displayName" />
          <video v-else-if="detail.mediaType === 'VIDEO' && detailUrl" :src="detailUrl" controls autoplay />
          <el-skeleton v-else animated />
        </div>
        <div class="detail-actions">
          <el-button :icon="Download" @click="downloadMedia(detail)">下载原文件</el-button>
          <el-button v-if="detail.mediaType === 'IMAGE'" :icon="Crop" type="primary" plain @click="openImageEditor">编辑图片</el-button>
          <el-button :icon="PriceTag" @click="openTag(detail)">标签</el-button>
        </div>
        <el-form label-position="top" class="detail-form">
          <el-form-item label="名称"><el-input v-model="detailForm.displayName" /></el-form-item>
          <el-form-item label="描述"><el-input v-model="detailForm.description" type="textarea" :rows="2" /></el-form-item>
          <el-form-item label="地点"><el-input v-model="detailForm.locationName" /></el-form-item>
          <el-form-item><el-checkbox v-model="detailForm.favorite">收藏</el-checkbox></el-form-item>
          <el-button type="primary" :loading="saving" @click="saveMediaDetail">保存修改</el-button>
        </el-form>
        <dl class="metadata-grid">
          <dt>拍摄时间</dt><dd>{{ formatDate(detail.capturedAt) }}</dd>
          <dt>尺寸</dt><dd>{{ detail.width && detail.height ? `${detail.width} × ${detail.height}` : '-' }}</dd>
          <dt>文件大小</dt><dd>{{ formatBytes(detail.fileSize) }}</dd>
          <dt>时长</dt><dd>{{ formatDuration(detail.durationMs) }}</dd>
          <dt>相机</dt><dd>{{ [detail.cameraMake, detail.cameraModel].filter(Boolean).join(' ') || '-' }}</dd>
          <dt>镜头</dt><dd>{{ detail.lensModel || '-' }}</dd>
          <dt>坐标</dt><dd>{{ detail.latitude != null ? `${detail.latitude}, ${detail.longitude}` : '-' }}</dd>
          <dt>处理状态</dt><dd>{{ detail.processStatus }}</dd>
        </dl>
      </div>
    </el-drawer>

    <el-dialog
      v-model="editorDialog.visible"
      title="编辑图片"
      width="min(1080px, 96vw)"
      :close-on-click-modal="false"
      :close-on-press-escape="!editorDialog.saving"
      :show-close="!editorDialog.saving"
      destroy-on-close
      @closed="closeImageEditor"
    >
      <div class="image-editor">
        <div class="editor-stage">
          <img ref="editorImageRef" :src="detailUrl" :alt="detail?.displayName || '待编辑图片'" />
        </div>
        <div class="editor-toolbar">
          <div class="editor-tool-group">
            <span>裁剪比例</span>
            <el-segmented v-model="aspectMode" :options="aspectOptions" @change="changeAspectRatio" />
          </div>
          <div class="editor-tool-group editor-transforms">
            <el-tooltip content="向左旋转 90°"><el-button :icon="RefreshLeft" circle aria-label="向左旋转 90°" @click="rotateImage(-90)" /></el-tooltip>
            <el-tooltip content="向右旋转 90°"><el-button :icon="RefreshRight" circle aria-label="向右旋转 90°" @click="rotateImage(90)" /></el-tooltip>
            <el-button @click="flipImage('horizontal')">水平翻转</el-button>
            <el-button @click="flipImage('vertical')">垂直翻转</el-button>
            <el-button :icon="Refresh" @click="resetImage">重置</el-button>
          </div>
          <div class="editor-tool-group output-format">
            <span>保存格式</span>
            <el-radio-group v-model="editorDialog.format">
              <el-radio-button value="image/jpeg">JPEG</el-radio-button>
              <el-radio-button value="image/png">PNG</el-radio-button>
            </el-radio-group>
          </div>
        </div>
      </div>
      <template #footer>
        <el-button :disabled="editorDialog.saving" @click="editorDialog.visible = false">取消</el-button>
        <el-button type="primary" :loading="editorDialog.saving" @click="saveEditedImage">保存图片</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import {
  CircleCheck, CircleClose, Collection, CopyDocument, Crop, Delete, Download, Edit, FolderAdd,
  FolderOpened, Grid, List, Menu, MoreFilled, PictureFilled, Plus, PriceTag, Rank, Refresh,
  RefreshLeft, RefreshRight, Search, StarFilled, Upload, VideoPlay
} from '@element-plus/icons-vue';
import Cropper from 'cropperjs';
import 'cropperjs/dist/cropper.css';
import { PhotoAPI, type PhotoAlbum, type PhotoMedia, type PhotoTag } from '@/api/photo';

defineOptions({ name: 'PhotoGallery' });

type UploadItem = { id: number; name: string; progress: number; status: 'waiting' | 'uploading' | 'done' | 'error'; error?: string };

const albums = ref<PhotoAlbum[]>([]);
const tags = ref<PhotoTag[]>([]);
const media = ref<PhotoMedia[]>([]);
const total = ref(0);
const loading = ref(false);
const saving = ref(false);
const selectedAlbumId = ref<number>();
const selectedIds = reactive(new Set<number>());
const viewMode = ref<'small' | 'medium' | 'detail'>('medium');
const mediaUrls = reactive<Record<number, string>>({});
const fileInput = ref<HTMLInputElement>();
const directoryInput = ref<HTMLInputElement>();
const uploadQueue = ref<UploadItem[]>([]);
const query = reactive({ keyword: '', mediaType: '', tagId: undefined as number | undefined, page: 1, size: 24 });

const albumDialog = reactive({ visible: false, id: undefined as number | undefined, form: { name: '', description: '', albumDate: '', locationName: '' } });
const transferDialog = reactive({ visible: false, mode: 'COPY' as 'COPY' | 'MOVE', targetAlbumId: undefined as number | undefined });
const tagDialog = reactive({ visible: false, mediaIds: [] as number[], names: [] as string[] });
const detailVisible = ref(false);
const detail = ref<PhotoMedia>();
const detailUrl = ref('');
const detailForm = reactive({ displayName: '', description: '', locationName: '', favorite: false });
const editorImageRef = ref<HTMLImageElement>();
const editorDialog = reactive({ visible: false, saving: false, format: 'image/jpeg' as 'image/jpeg' | 'image/png' });
const aspectMode = ref('free');
const aspectOptions = [
  { label: '自由', value: 'free' },
  { label: '原图', value: 'original' },
  { label: '1:1', value: '1:1' },
  { label: '4:3', value: '4:3' },
  { label: '16:9', value: '16:9' }
];
let cropper: Cropper | null = null;
let scaleX = 1;
let scaleY = 1;

const currentAlbum = computed(() => albums.value.find((item) => item.id === selectedAlbumId.value));
const transferAlbums = computed(() => albums.value.filter((item) => item.id !== selectedAlbumId.value));
const allSelected = computed(() => media.value.length > 0 && media.value.every((item) => selectedIds.has(item.id)));
const visibleTotalSize = computed(() => media.value.reduce((sum, item) => sum + (item.fileSize || 0), 0));
const completedUploads = computed(() => uploadQueue.value.filter((item) => item.status === 'done' || item.status === 'error').length);

onMounted(async () => {
  await Promise.all([loadAlbums(), loadTags()]);
  await loadMedia();
});

onBeforeUnmount(() => {
  cropper?.destroy();
  revokeMediaUrls();
  revokeDetailUrl();
});

async function loadAlbums() {
  albums.value = await PhotoAPI.listAlbums();
}

async function loadTags() {
  tags.value = await PhotoAPI.listTags();
}

async function loadMedia() {
  loading.value = true;
  selectedIds.clear();
  try {
    const result = await PhotoAPI.pageMedia({ ...query, albumId: selectedAlbumId.value });
    media.value = result.records;
    total.value = result.total;
    await loadMediaUrls();
  } finally {
    loading.value = false;
  }
}

async function loadMediaUrls() {
  revokeMediaUrls();
  const images = media.value.filter((item) => item.mediaType === 'IMAGE');
  await Promise.all(images.map(async (item) => {
    try {
      const response = await PhotoAPI.content(item.id);
      mediaUrls[item.id] = URL.createObjectURL(extractBlob(response));
    } catch {
      mediaUrls[item.id] = '';
    }
  }));
}

function revokeMediaUrls() {
  Object.values(mediaUrls).forEach((url) => url && URL.revokeObjectURL(url));
  Object.keys(mediaUrls).forEach((key) => delete mediaUrls[Number(key)]);
}

function selectAlbum(id?: number) {
  selectedAlbumId.value = id;
  query.page = 1;
  void loadMedia();
}

function selectTag(id?: number) {
  query.tagId = id;
  query.page = 1;
  void loadMedia();
}

function toggleSelected(id: number) {
  if (selectedIds.has(id)) {
    selectedIds.delete(id);
  } else {
    selectedIds.add(id);
  }
}

function toggleAll(value: unknown) {
  if (value) media.value.forEach((item) => selectedIds.add(item.id));
  else selectedIds.clear();
}

function openAlbumDialog(album?: PhotoAlbum) {
  albumDialog.id = album?.id;
  Object.assign(albumDialog.form, {
    name: album?.name || '', description: album?.description || '', albumDate: album?.albumDate || '', locationName: album?.locationName || ''
  });
  albumDialog.visible = true;
}

async function saveAlbum() {
  if (!albumDialog.form.name.trim()) return ElMessage.warning('请输入相册名称');
  saving.value = true;
  try {
    if (albumDialog.id) await PhotoAPI.updateAlbum(albumDialog.id, albumDialog.form);
    else await PhotoAPI.createAlbum(albumDialog.form);
    albumDialog.visible = false;
    await loadAlbums();
    ElMessage.success('相册已保存');
  } finally {
    saving.value = false;
  }
}

async function removeAlbum() {
  if (!currentAlbum.value) return;
  await ElMessageBox.confirm(`删除相册“${currentAlbum.value.name}”？其中的媒体仍保留在全部媒体中。`, '删除相册', { type: 'warning' });
  await PhotoAPI.deleteAlbum(currentAlbum.value.id);
  selectedAlbumId.value = undefined;
  await Promise.all([loadAlbums(), loadMedia()]);
  ElMessage.success('相册已删除');
}

async function exportCurrentAlbum() {
  if (!currentAlbum.value) return;
  const response = await PhotoAPI.exportAlbum(currentAlbum.value.id);
  const url = URL.createObjectURL(extractBlob(response));
  const link = document.createElement('a');
  link.href = url;
  link.download = `${currentAlbum.value.name}.zip`;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function onFileChange(event: Event) {
  const input = event.target as HTMLInputElement;
  if (input.files?.length) void uploadFiles(Array.from(input.files));
  input.value = '';
}

async function uploadFiles(files: File[]) {
  const startId = Date.now();
  const items = files.map((file, index): UploadItem => ({ id: startId + index, name: file.webkitRelativePath || file.name, progress: 0, status: 'waiting' }));
  uploadQueue.value.push(...items);
  for (let index = 0; index < files.length; index += 1) {
    const file = files[index];
    const item = items[index];
    item.status = 'uploading';
    try {
      await PhotoAPI.uploadMedia(file, selectedAlbumId.value, file.webkitRelativePath || undefined, (event) => {
        item.progress = event.total ? Math.round((event.loaded / event.total) * 100) : 0;
      });
      item.progress = 100;
      item.status = 'done';
    } catch (error: unknown) {
      item.status = 'error';
      item.error = error instanceof Error ? error.message : '上传失败';
    }
  }
  await Promise.all([loadAlbums(), loadTags(), loadMedia()]);
}

function openTransfer(mode: 'COPY' | 'MOVE') {
  if (!albums.value.length) return ElMessage.warning('请先创建相册');
  transferDialog.mode = mode;
  transferDialog.targetAlbumId = transferAlbums.value[0]?.id;
  transferDialog.visible = true;
}

async function submitTransfer() {
  if (!transferDialog.targetAlbumId) return ElMessage.warning('请选择目标相册');
  saving.value = true;
  try {
    await PhotoAPI.transfer({ sourceAlbumId: selectedAlbumId.value, targetAlbumId: transferDialog.targetAlbumId, mediaIds: [...selectedIds], mode: transferDialog.mode });
    transferDialog.visible = false;
    await Promise.all([loadAlbums(), loadMedia()]);
    ElMessage.success(transferDialog.mode === 'COPY' ? '已复制到目标相册' : '已移入目标相册');
  } finally {
    saving.value = false;
  }
}

function openTag(item: PhotoMedia) {
  tagDialog.mediaIds = [item.id];
  tagDialog.names = item.tags.map((tag) => tag.name);
  tagDialog.visible = true;
}

function openBulkTag() {
  tagDialog.mediaIds = [...selectedIds];
  tagDialog.names = [];
  tagDialog.visible = true;
}

async function saveTags() {
  saving.value = true;
  try {
    await Promise.all(tagDialog.mediaIds.map((id) => PhotoAPI.setTags(id, tagDialog.names)));
    tagDialog.visible = false;
    await Promise.all([loadTags(), loadMedia()]);
    if (detail.value) detail.value = await PhotoAPI.getMedia(detail.value.id);
    ElMessage.success('标签已保存');
  } finally {
    saving.value = false;
  }
}

async function removeSelected() {
  await ElMessageBox.confirm(`确定删除选中的 ${selectedIds.size} 项媒体？`, '删除媒体', { type: 'warning' });
  await PhotoAPI.deleteMedia([...selectedIds]);
  await Promise.all([loadAlbums(), loadTags(), loadMedia()]);
  ElMessage.success('已删除');
}

async function openDetail(item: PhotoMedia) {
  revokeDetailUrl();
  detail.value = await PhotoAPI.getMedia(item.id);
  Object.assign(detailForm, {
    displayName: detail.value.displayName, description: detail.value.description || '', locationName: detail.value.locationName || '', favorite: Boolean(detail.value.favorite)
  });
  detailVisible.value = true;
  await loadDetailContent(item.id);
}

async function saveMediaDetail() {
  if (!detail.value) return;
  saving.value = true;
  try {
    detail.value = await PhotoAPI.updateMedia(detail.value.id, detailForm);
    await loadMedia();
    ElMessage.success('媒体信息已更新');
  } finally {
    saving.value = false;
  }
}

async function downloadMedia(item: PhotoMedia) {
  const response = await PhotoAPI.download(item.id);
  const url = URL.createObjectURL(extractBlob(response));
  const link = document.createElement('a');
  link.href = url;
  link.download = item.fileName || item.displayName;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function openImageEditor() {
  if (!detail.value || detail.value.mediaType !== 'IMAGE' || !detailUrl.value) return;
  aspectMode.value = 'free';
  editorDialog.format = detail.value.contentType === 'image/png' ? 'image/png' : 'image/jpeg';
  editorDialog.visible = true;
  await nextTick();
  if (!editorImageRef.value) return;
  cropper?.destroy();
  cropper = new Cropper(editorImageRef.value, {
    viewMode: 1,
    dragMode: 'move',
    autoCropArea: 0.9,
    background: false,
    responsive: true,
    restore: false,
    checkOrientation: true
  });
  scaleX = 1;
  scaleY = 1;
}

function changeAspectRatio(value: string | number | boolean) {
  if (!cropper) return;
  const mode = String(value);
  const image = cropper.getImageData();
  const ratios: Record<string, number> = {
    original: image.naturalWidth / image.naturalHeight,
    '1:1': 1,
    '4:3': 4 / 3,
    '16:9': 16 / 9
  };
  cropper.setAspectRatio(ratios[mode] ?? Number.NaN);
}

function rotateImage(degrees: number) {
  cropper?.rotate(degrees);
}

function flipImage(direction: 'horizontal' | 'vertical') {
  if (!cropper) return;
  if (direction === 'horizontal') {
    scaleX *= -1;
    cropper.scaleX(scaleX);
  } else {
    scaleY *= -1;
    cropper.scaleY(scaleY);
  }
}

function resetImage() {
  cropper?.reset();
  aspectMode.value = 'free';
  scaleX = 1;
  scaleY = 1;
}

async function saveEditedImage() {
  if (!cropper || !detail.value) return;
  const mediaId = detail.value.id;
  const type = editorDialog.format;
  const canvas = cropper.getCroppedCanvas({
    maxWidth: 8192,
    maxHeight: 8192,
    imageSmoothingEnabled: true,
    imageSmoothingQuality: 'high',
    ...(type === 'image/jpeg' ? { fillColor: '#ffffff' } : {})
  });
  if (!canvas) return ElMessage.error('无法生成编辑后的图片');

  editorDialog.saving = true;
  try {
    const blob = await canvasToBlob(canvas, type);
    const sourceName = detail.value.fileName || detail.value.displayName || 'image';
    const baseName = sourceName.replace(/\.[^.]+$/, '');
    const extension = type === 'image/png' ? 'png' : 'jpg';
    const file = new File([blob], `${baseName}-edited.${extension}`, { type });
    detail.value = await PhotoAPI.replaceImage(mediaId, file);
    editorDialog.visible = false;
    await Promise.all([loadDetailContent(mediaId), loadAlbums(), loadMedia()]);
    ElMessage.success('图片内容已更新');
  } finally {
    editorDialog.saving = false;
  }
}

function closeImageEditor() {
  cropper?.destroy();
  cropper = null;
  scaleX = 1;
  scaleY = 1;
}

async function loadDetailContent(mediaId: number) {
  revokeDetailUrl();
  const response = await PhotoAPI.content(mediaId);
  detailUrl.value = URL.createObjectURL(extractBlob(response));
}

function canvasToBlob(canvas: HTMLCanvasElement, type: 'image/jpeg' | 'image/png') {
  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error('图片导出失败')), type, type === 'image/jpeg' ? 0.92 : undefined);
  });
}

function closeDetail() {
  detail.value = undefined;
  revokeDetailUrl();
}

function revokeDetailUrl() {
  if (detailUrl.value) URL.revokeObjectURL(detailUrl.value);
  detailUrl.value = '';
}

function extractBlob(response: unknown): Blob {
  if (response instanceof Blob) return response;
  if (typeof response === 'object' && response !== null && 'data' in response) {
    const data = (response as { data?: unknown }).data;
    if (data instanceof Blob) return data;
  }
  throw new Error('响应中没有可用的文件内容');
}

function formatBytes(value?: number) {
  if (!value) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  const index = Math.min(Math.floor(Math.log(value) / Math.log(1024)), units.length - 1);
  return `${(value / 1024 ** index).toFixed(index ? 1 : 0)} ${units[index]}`;
}

function formatDuration(value?: number) {
  if (!value) return '-';
  const seconds = Math.floor(value / 1000);
  const minutes = Math.floor(seconds / 60);
  return `${minutes}:${String(seconds % 60).padStart(2, '0')}`;
}

function formatDate(value?: string) {
  return value ? value.replace('T', ' ').slice(0, 19) : '-';
}
</script>

<style scoped>
.photo-page { display: grid; grid-template-columns: 232px minmax(0, 1fr); min-height: calc(100vh - 84px); background: #f5f6f8; color: #20242b; }
.photo-sidebar { border-right: 1px solid #dfe3e8; background: #fff; padding: 20px 12px; overflow-y: auto; }
.sidebar-title { display: flex; align-items: center; gap: 10px; padding: 0 10px 18px; font-size: 18px; font-weight: 700; }
.sidebar-title .el-icon { color: #d44f39; font-size: 22px; }
.album-nav, .tag-filter { display: flex; flex-direction: column; gap: 3px; }
.tag-filter { margin-top: 22px; }
.nav-section-title { display: flex; align-items: center; justify-content: space-between; height: 36px; padding: 0 8px; color: #69717d; font-size: 12px; font-weight: 700; text-transform: uppercase; }
.nav-item, .tag-item { width: 100%; border: 0; background: transparent; color: #3e4651; cursor: pointer; text-align: left; }
.nav-item { display: grid; grid-template-columns: 20px minmax(0, 1fr) auto; align-items: center; gap: 8px; min-height: 40px; padding: 8px 10px; border-radius: 6px; }
.tag-item { display: flex; justify-content: space-between; padding: 7px 10px; border-radius: 5px; }
.nav-item:hover, .tag-item:hover { background: #f1f3f5; }
.nav-item.active, .tag-item.active { background: #edf4f1; color: #176b52; font-weight: 700; }
.nav-item strong, .tag-item strong { color: #8a929d; font-size: 12px; }
.photo-main { min-width: 0; position: relative; }
.main-header { display: flex; justify-content: space-between; gap: 24px; padding: 22px 28px 18px; border-bottom: 1px solid #dfe3e8; background: #fff; }
.heading-block h1 { margin: 0; font-size: 23px; line-height: 1.25; letter-spacing: 0; }
.heading-block p { margin: 5px 0; color: #616975; }
.heading-block span { color: #858d98; font-size: 13px; }
.header-actions { display: flex; align-items: center; gap: 8px; }
.toolbar-band { display: grid; grid-template-columns: minmax(260px, 480px) 140px auto; gap: 10px; align-items: center; padding: 14px 28px; border-bottom: 1px solid #e3e6ea; background: #fafbfc; }
.view-switch { display: flex; justify-self: end; border: 1px solid #d8dde3; border-radius: 6px; overflow: hidden; background: #fff; }
.view-switch button { display: grid; place-items: center; width: 36px; height: 32px; border: 0; border-right: 1px solid #e2e5e9; background: #fff; color: #626b77; cursor: pointer; }
.view-switch button:last-child { border-right: 0; }
.view-switch button.active { background: #176b52; color: #fff; }
.selection-band { display: flex; justify-content: space-between; align-items: center; gap: 16px; min-height: 54px; padding: 8px 28px; border-bottom: 1px solid #cdded8; background: #edf4f1; }
.media-area { min-height: 420px; padding: 22px 28px; }
.media-grid { display: grid; align-items: start; gap: 14px; }
.media-grid.small { grid-template-columns: repeat(auto-fill, minmax(132px, 1fr)); }
.media-grid.medium { grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 18px; }
.media-tile { position: relative; overflow: hidden; border: 1px solid #dde1e6; border-radius: 6px; background: #fff; transition: border-color .15s, box-shadow .15s; }
.media-tile:hover { border-color: #a8b0ba; box-shadow: 0 4px 14px rgba(31, 39, 48, .09); }
.media-tile.selected { border-color: #176b52; box-shadow: 0 0 0 2px rgba(23, 107, 82, .15); }
.media-preview { display: block; width: 100%; aspect-ratio: 4 / 3; border: 0; padding: 0; background: #e9ecef; cursor: zoom-in; overflow: hidden; }
.media-preview img, .row-thumb img { width: 100%; height: 100%; object-fit: cover; }
.video-placeholder { display: grid; place-content: center; gap: 6px; width: 100%; height: 100%; color: #fff; background: #343a40; }
.video-placeholder .el-icon { margin: auto; font-size: 34px; }
.image-skeleton { width: 100%; height: 100%; }
.media-tile footer { display: flex; flex-direction: column; gap: 3px; padding: 10px 11px; }
.media-tile footer strong { font-size: 13px; }
.media-tile footer span { color: #7c8490; font-size: 12px; }
.tile-check { position: absolute; top: 8px; left: 8px; padding: 3px 5px; border-radius: 4px; background: rgba(255, 255, 255, .9); }
.favorite { position: absolute; top: 8px; right: 8px; color: #f0a020; }
.media-list { overflow-x: auto; border-top: 1px solid #dfe3e8; }
.media-row { display: grid; grid-template-columns: 30px 56px minmax(180px, 1fr) 70px 110px 70px 90px 150px; align-items: center; gap: 12px; min-width: 860px; padding: 9px 10px; border-bottom: 1px solid #e3e6ea; background: #fff; font-size: 13px; }
.media-row.selected { background: #edf4f1; }
.row-thumb { display: grid; place-items: center; width: 52px; height: 42px; border: 0; padding: 0; overflow: hidden; background: #343a40; color: #fff; cursor: pointer; }
.row-name { display: flex; flex-direction: column; gap: 3px; min-width: 0; border: 0; padding: 0; background: transparent; text-align: left; cursor: pointer; }
.row-name strong, .row-name span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.row-name span { color: #858d98; font-size: 12px; }
.pagination-band { display: flex; justify-content: center; padding: 8px 28px 26px; }
.upload-queue { position: fixed; right: 24px; bottom: 24px; z-index: 20; width: min(390px, calc(100vw - 40px)); max-height: 330px; overflow: auto; border: 1px solid #d8dde3; border-radius: 7px; background: #fff; box-shadow: 0 10px 30px rgba(21, 29, 38, .18); padding: 14px; }
.queue-header, .queue-item { display: flex; align-items: center; gap: 10px; }
.queue-header { justify-content: space-between; margin-bottom: 10px; }
.queue-item { min-height: 36px; }
.queue-item > span { width: 130px; }
.queue-item .el-progress { flex: 1; }
.success { color: #2b8a5f; }.error { color: #d64545; }
.drawer-title { display: flex; align-items: center; gap: 10px; min-width: 0; }
.detail-stage { display: grid; place-items: center; min-height: 280px; max-height: 60vh; overflow: hidden; background: #171a1f; }
.detail-stage img, .detail-stage video { max-width: 100%; max-height: 60vh; object-fit: contain; }
.detail-actions { display: flex; gap: 8px; margin: 16px 0; }
.detail-form { padding: 16px 0; border-top: 1px solid #e1e4e8; border-bottom: 1px solid #e1e4e8; }
.metadata-grid { display: grid; grid-template-columns: 100px minmax(0, 1fr); row-gap: 10px; margin-top: 18px; font-size: 13px; }
.metadata-grid dt { color: #7a838e; }.metadata-grid dd { margin: 0; overflow-wrap: anywhere; }
.image-editor { display: grid; gap: 14px; }
.editor-stage { height: min(62vh, 620px); min-height: 360px; overflow: hidden; background: #171a1f; }
.editor-stage img { display: block; max-width: 100%; }
.editor-toolbar { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 12px 20px; padding: 12px; border: 1px solid #dfe3e8; background: #fafbfc; }
.editor-tool-group { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.editor-tool-group > span { color: #69717d; font-size: 12px; font-weight: 700; }
.editor-transforms { justify-content: center; }
.ellipsis { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
@media (max-width: 820px) {
  .photo-page { grid-template-columns: 1fr; }
  .photo-sidebar { border-right: 0; border-bottom: 1px solid #dfe3e8; padding: 12px; }
  .sidebar-title { padding-bottom: 10px; }
  .album-nav { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(150px, 1fr); overflow-x: auto; }
  .nav-section-title, .tag-filter { display: none; }
  .main-header { align-items: flex-start; padding: 18px 16px; }
  .header-actions { flex-wrap: wrap; justify-content: flex-end; }
  .toolbar-band { grid-template-columns: 1fr 120px; padding: 12px 16px; }
  .view-switch { grid-column: 1 / -1; justify-self: start; }
  .selection-band { align-items: flex-start; padding: 10px 16px; }
  .selection-band > div { display: flex; flex-wrap: wrap; gap: 6px; }
  .media-area { padding: 16px; }
  .media-grid.medium { grid-template-columns: repeat(auto-fill, minmax(155px, 1fr)); gap: 10px; }
  .editor-stage { height: 52vh; min-height: 280px; }
  .editor-toolbar { align-items: stretch; }
  .editor-tool-group { width: 100%; }
}
</style>
