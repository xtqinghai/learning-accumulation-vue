import { ref, computed, onUnmounted } from 'vue';
import SparkMD5 from 'spark-md5';
import { upload as directUpload, uploadChunk } from '@/utils/request/upload.ts';
import FileAPI from '@/api/sys/file-api.ts';
import { ElMessage } from 'element-plus';
const emit = defineEmits(['success']);
// 配置常量
const CHUNK_SIZE = 5 * 1024 * 1024; // 5MB
const DIRECT_UPLOAD_LIMIT = 50 * 1024 * 1024; // 50MB
const MAX_CONCURRENT_UPLOADS = 3; // 最大并发上传数
// 文件状态枚举
var FileStatus;
(function (FileStatus) {
    FileStatus["WAITING"] = "waiting";
    FileStatus["UPLOADING"] = "uploading";
    FileStatus["SUCCESS"] = "success";
    FileStatus["ERROR"] = "error";
    FileStatus["PAUSED"] = "paused";
})(FileStatus || (FileStatus = {}));
// 状态数据
const fileList = ref([]);
const isUploading = ref(false);
const uploadQueue = ref([]);
const activeUploads = ref(0);
const uploadRef = ref(); // 添加 upload 组件引用
// 计算统计数据
const stats = computed(() => {
    const total = fileList.value.length;
    const success = fileList.value.filter(f => f.status === FileStatus.SUCCESS).length;
    const error = fileList.value.filter(f => f.status === FileStatus.ERROR).length;
    const uploading = fileList.value.filter(f => f.status === FileStatus.UPLOADING).length;
    const waiting = fileList.value.filter(f => f.status === FileStatus.WAITING).length;
    return { total, success, error, uploading, waiting };
});
// 总体进度
const totalProgress = computed(() => {
    if (fileList.value.length === 0)
        return 0;
    const sum = fileList.value.reduce((acc, file) => acc + file.progress, 0);
    return Math.round(sum / fileList.value.length);
});
// ✅ 修复：文件选择处理 - 只处理新增的文件
const handleFileChange = (uploadFile, uploadFiles) => {
    // 从上传组件的文件列表中找出新增的文件（还不在 fileList 中的）
    const newFile = uploadFile.raw;
    // 检查是否已存在（基于文件名、大小和最后修改时间）
    const exists = fileList.value.some(existing => existing.name === newFile.name &&
        existing.size === newFile.size &&
        existing.file.lastModified === newFile.lastModified);
    if (exists) {
        console.log('文件已存在，跳过:', newFile.name);
        return;
    }
    // 添加新文件
    const newItem = {
        uid: `${Date.now()}-${Math.random()}`,
        file: newFile,
        name: newFile.name,
        size: newFile.size,
        status: FileStatus.WAITING,
        progress: 0
    };
    fileList.value.push(newItem);
};
// 移除文件
const handleRemove = (uid) => {
    const index = fileList.value.findIndex(f => f.uid === uid);
    if (index > -1) {
        fileList.value.splice(index, 1);
    }
};
// ✅ 新增：重置组件状态
const resetComponent = () => {
    if (isUploading.value) {
        ElMessage.warning('正在上传中，无法重置');
        return;
    }
    fileList.value = [];
    uploadQueue.value = [];
    activeUploads.value = 0;
    isUploading.value = false;
    // 清空 el-upload 组件的内部状态
    if (uploadRef.value) {
        uploadRef.value.clearFiles();
    }
};
// ✅ 修改：清空列表时同时清理 el-upload
const handleClearList = () => {
    if (isUploading.value) {
        ElMessage.warning('正在上传中，请等待完成后再清空');
        return;
    }
    resetComponent();
};
// 重试失败的文件
const handleRetry = (uid) => {
    const file = fileList.value.find(f => f.uid === uid);
    if (file && file.status === FileStatus.ERROR) {
        file.status = FileStatus.WAITING;
        file.progress = 0;
        file.error = undefined;
        uploadQueue.value.push(file);
        processQueue();
    }
};
// 开始批量上传
const handleStartUpload = async () => {
    const waitingFiles = fileList.value.filter(f => f.status === FileStatus.WAITING || f.status === FileStatus.ERROR);
    if (waitingFiles.length === 0) {
        ElMessage.warning('没有待上传的文件');
        return;
    }
    isUploading.value = true;
    uploadQueue.value = [...waitingFiles];
    // 启动并发上传
    for (let i = 0; i < Math.min(MAX_CONCURRENT_UPLOADS, uploadQueue.value.length); i++) {
        processQueue();
    }
};
// 处理上传队列
const processQueue = async () => {
    if (uploadQueue.value.length === 0) {
        if (activeUploads.value === 0) {
            isUploading.value = false;
            const errorCount = fileList.value.filter(f => f.status === FileStatus.ERROR).length;
            if (errorCount === 0) {
                ElMessage.success('全部上传完成！');
                emit('success');
            }
            else {
                ElMessage.warning(`上传完成，${errorCount} 个文件失败`);
            }
        }
        return;
    }
    const fileItem = uploadQueue.value.shift();
    if (!fileItem)
        return;
    activeUploads.value++;
    try {
        await uploadSingleFile(fileItem);
    }
    catch (error) {
        console.error('上传失败:', error);
    }
    finally {
        activeUploads.value--;
        processQueue();
    }
};
// 上传单个文件
const uploadSingleFile = async (fileItem) => {
    fileItem.status = FileStatus.UPLOADING;
    fileItem.progress = 0;
    try {
        const file = fileItem.file;
        // 判断文件大小
        if (file.size < DIRECT_UPLOAD_LIMIT) {
            // 小文件直接上传
            await uploadSmallFile(fileItem);
        }
        else {
            // 大文件分片上传
            await uploadLargeFile(fileItem);
        }
        fileItem.status = FileStatus.SUCCESS;
        fileItem.progress = 100;
    }
    catch (error) {
        fileItem.status = FileStatus.ERROR;
        fileItem.error = error.message || '上传失败';
        fileItem.progress = 0;
        console.error('文件上传失败:', fileItem.name, error);
    }
};
// 上传小文件
const uploadSmallFile = async (fileItem) => {
    const file = fileItem.file;
    // 计算hash
    fileItem.progress = 10;
    const hash = await calcHash(file);
    fileItem.hash = hash;
    // 秒传判断
    fileItem.progress = 20;
    const exists = await FileAPI.checkFile(hash);
    if (exists) {
        fileItem.progress = 100;
        return;
    }
    // 直接上传
    fileItem.progress = 30;
    const form = new FormData();
    form.append('file', file);
    form.append('fileHash', hash);
    form.append('fileName', file.name);
    await directUpload('/v1/file/upload', form);
    fileItem.progress = 100;
};
// 上传大文件（分片）
const uploadLargeFile = async (fileItem) => {
    const file = fileItem.file;
    // 1. 计算 hash
    fileItem.progress = 5;
    const hash = await calcHash(file);
    fileItem.hash = hash;
    // 2. 秒传判断
    fileItem.progress = 10;
    const exists = await FileAPI.checkFile(hash);
    if (exists) {
        fileItem.progress = 100;
        return;
    }
    // 3. 分片上传
    const chunks = Math.ceil(file.size / CHUNK_SIZE);
    const progressPerChunk = 80 / chunks; // 10-90% 用于分片上传
    for (let i = 0; i < chunks; i++) {
        const chunk = file.slice(i * CHUNK_SIZE, (i + 1) * CHUNK_SIZE);
        const form = new FormData();
        form.append('file', chunk);
        form.append('fileHash', hash);
        form.append('chunkIndex', String(i));
        form.append('totalChunks', String(chunks));
        form.append('fileName', file.name);
        await uploadChunk('/v1/file/upload/chunk', form);
        fileItem.progress = 10 + Math.round((i + 1) * progressPerChunk);
    }
    // 4. 合并
    fileItem.progress = 90;
    await FileAPI.mergeChunk({
        fileHash: hash,
        fileName: file.name,
        totalChunks: chunks
    });
    fileItem.progress = 100;
};
// 计算文件hash
const calcHash = (file) => new Promise((resolve, reject) => {
    const spark = new SparkMD5.ArrayBuffer();
    const reader = new FileReader();
    reader.onload = e => {
        try {
            spark.append(e.target.result);
            resolve(spark.end());
        }
        catch (error) {
            reject(error);
        }
    };
    reader.onerror = () => {
        reject(new Error('FileReader error'));
    };
    if (!(file instanceof Blob)) {
        reject(new Error('Invalid file type'));
        return;
    }
    reader.readAsArrayBuffer(file);
});
// 格式化文件大小
const formatFileSize = (bytes) => {
    if (!bytes || bytes === 0)
        return '0 B';
    const units = ['B', 'KB', 'MB', 'GB', 'TB'];
    const k = 1024;
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + units[i];
};
// 获取状态标签类型
const getStatusType = (status) => {
    switch (status) {
        case FileStatus.SUCCESS:
            return 'success';
        case FileStatus.ERROR:
            return 'danger';
        case FileStatus.UPLOADING:
            return 'primary';
        case FileStatus.WAITING:
            return 'info';
        default:
            return 'info';
    }
};
// 获取状态文本
const getStatusText = (status) => {
    switch (status) {
        case FileStatus.SUCCESS:
            return '成功';
        case FileStatus.ERROR:
            return '失败';
        case FileStatus.UPLOADING:
            return '上传中';
        case FileStatus.WAITING:
            return '等待中';
        default:
            return '未知';
    }
};
// ✅ 暴露重置方法供父组件调用
const __VLS_exposed = {
    resetComponent
};
defineExpose(__VLS_exposed);
// ✅ 组件卸载时清理
onUnmounted(() => {
    // 如果正在上传，给出警告
    if (isUploading.value) {
        console.warn('组件卸载时仍有文件正在上传');
    }
});
const __VLS_ctx = {
    ...{},
    ...{},
    ...{},
    ...{},
    ...{},
};
let ___VLS_components;
let ___VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "file-upload-batch" },
});
/** @type {__VLS_StyleScopedClasses['file-upload-batch']} */ ;
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "upload-actions" },
});
/** @type {__VLS_StyleScopedClasses['upload-actions']} */ ;
const __VLS_0 = {}.ElUpload;
/** @type {[typeof ___VLS_components.ElUpload, typeof ___VLS_components.elUpload, typeof ___VLS_components.ElUpload, typeof ___VLS_components.elUpload, ]} */ ;
// @ts-ignore
ElUpload;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    ref: "uploadRef",
    multiple: true,
    showFileList: (false),
    autoUpload: (false),
    onChange: (__VLS_ctx.handleFileChange),
}));
const __VLS_2 = __VLS_1({
    ref: "uploadRef",
    multiple: true,
    showFileList: (false),
    autoUpload: (false),
    onChange: (__VLS_ctx.handleFileChange),
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
var __VLS_5 = {};
const { default: __VLS_7 } = __VLS_3.slots;
const __VLS_8 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_9 = __VLS_asFunctionalComponent(__VLS_8, new __VLS_8({
    type: "primary",
    icon: "Upload",
}));
const __VLS_10 = __VLS_9({
    type: "primary",
    icon: "Upload",
}, ...__VLS_functionalComponentArgsRest(__VLS_9));
const { default: __VLS_13 } = __VLS_11.slots;
// @ts-ignore
[handleFileChange,];
var __VLS_11;
// @ts-ignore
[];
var __VLS_3;
const __VLS_14 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_15 = __VLS_asFunctionalComponent(__VLS_14, new __VLS_14({
    ...{ 'onClick': {} },
    type: "success",
    icon: "VideoPlay",
    disabled: (__VLS_ctx.fileList.length === 0 || __VLS_ctx.isUploading),
}));
const __VLS_16 = __VLS_15({
    ...{ 'onClick': {} },
    type: "success",
    icon: "VideoPlay",
    disabled: (__VLS_ctx.fileList.length === 0 || __VLS_ctx.isUploading),
}, ...__VLS_functionalComponentArgsRest(__VLS_15));
let __VLS_19;
const __VLS_20 = ({ click: {} },
    { onClick: (__VLS_ctx.handleStartUpload) });
const { default: __VLS_21 } = __VLS_17.slots;
// @ts-ignore
[fileList, isUploading, handleStartUpload,];
var __VLS_17;
var __VLS_18;
const __VLS_22 = {}.ElButton;
/** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
// @ts-ignore
ElButton;
// @ts-ignore
const __VLS_23 = __VLS_asFunctionalComponent(__VLS_22, new __VLS_22({
    ...{ 'onClick': {} },
    icon: "Delete",
    disabled: (__VLS_ctx.fileList.length === 0 || __VLS_ctx.isUploading),
}));
const __VLS_24 = __VLS_23({
    ...{ 'onClick': {} },
    icon: "Delete",
    disabled: (__VLS_ctx.fileList.length === 0 || __VLS_ctx.isUploading),
}, ...__VLS_functionalComponentArgsRest(__VLS_23));
let __VLS_27;
const __VLS_28 = ({ click: {} },
    { onClick: (__VLS_ctx.handleClearList) });
const { default: __VLS_29 } = __VLS_25.slots;
// @ts-ignore
[fileList, isUploading, handleClearList,];
var __VLS_25;
var __VLS_26;
if (__VLS_ctx.fileList.length > 0) {
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "upload-stats" },
    });
    /** @type {__VLS_StyleScopedClasses['upload-stats']} */ ;
    const __VLS_30 = {}.ElTag;
    /** @type {[typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, ]} */ ;
    // @ts-ignore
    ElTag;
    // @ts-ignore
    const __VLS_31 = __VLS_asFunctionalComponent(__VLS_30, new __VLS_30({
        type: "info",
    }));
    const __VLS_32 = __VLS_31({
        type: "info",
    }, ...__VLS_functionalComponentArgsRest(__VLS_31));
    const { default: __VLS_35 } = __VLS_33.slots;
    (__VLS_ctx.stats.total);
    // @ts-ignore
    [fileList, stats,];
    var __VLS_33;
    if (__VLS_ctx.stats.success > 0) {
        const __VLS_36 = {}.ElTag;
        /** @type {[typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, ]} */ ;
        // @ts-ignore
        ElTag;
        // @ts-ignore
        const __VLS_37 = __VLS_asFunctionalComponent(__VLS_36, new __VLS_36({
            type: "success",
        }));
        const __VLS_38 = __VLS_37({
            type: "success",
        }, ...__VLS_functionalComponentArgsRest(__VLS_37));
        const { default: __VLS_41 } = __VLS_39.slots;
        (__VLS_ctx.stats.success);
        // @ts-ignore
        [stats, stats,];
        var __VLS_39;
    }
    if (__VLS_ctx.stats.error > 0) {
        const __VLS_42 = {}.ElTag;
        /** @type {[typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, ]} */ ;
        // @ts-ignore
        ElTag;
        // @ts-ignore
        const __VLS_43 = __VLS_asFunctionalComponent(__VLS_42, new __VLS_42({
            type: "danger",
        }));
        const __VLS_44 = __VLS_43({
            type: "danger",
        }, ...__VLS_functionalComponentArgsRest(__VLS_43));
        const { default: __VLS_47 } = __VLS_45.slots;
        (__VLS_ctx.stats.error);
        // @ts-ignore
        [stats, stats,];
        var __VLS_45;
    }
    if (__VLS_ctx.stats.uploading > 0) {
        const __VLS_48 = {}.ElTag;
        /** @type {[typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, ]} */ ;
        // @ts-ignore
        ElTag;
        // @ts-ignore
        const __VLS_49 = __VLS_asFunctionalComponent(__VLS_48, new __VLS_48({
            type: "primary",
        }));
        const __VLS_50 = __VLS_49({
            type: "primary",
        }, ...__VLS_functionalComponentArgsRest(__VLS_49));
        const { default: __VLS_53 } = __VLS_51.slots;
        (__VLS_ctx.stats.uploading);
        // @ts-ignore
        [stats, stats,];
        var __VLS_51;
    }
    if (__VLS_ctx.stats.waiting > 0) {
        const __VLS_54 = {}.ElTag;
        /** @type {[typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, ]} */ ;
        // @ts-ignore
        ElTag;
        // @ts-ignore
        const __VLS_55 = __VLS_asFunctionalComponent(__VLS_54, new __VLS_54({}));
        const __VLS_56 = __VLS_55({}, ...__VLS_functionalComponentArgsRest(__VLS_55));
        const { default: __VLS_59 } = __VLS_57.slots;
        (__VLS_ctx.stats.waiting);
        // @ts-ignore
        [stats, stats,];
        var __VLS_57;
    }
}
if (__VLS_ctx.isUploading && __VLS_ctx.fileList.length > 0) {
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "total-progress" },
    });
    /** @type {__VLS_StyleScopedClasses['total-progress']} */ ;
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "progress-label" },
    });
    /** @type {__VLS_StyleScopedClasses['progress-label']} */ ;
    (__VLS_ctx.totalProgress);
    const __VLS_60 = {}.ElProgress;
    /** @type {[typeof ___VLS_components.ElProgress, typeof ___VLS_components.elProgress, ]} */ ;
    // @ts-ignore
    ElProgress;
    // @ts-ignore
    const __VLS_61 = __VLS_asFunctionalComponent(__VLS_60, new __VLS_60({
        percentage: (__VLS_ctx.totalProgress),
        strokeWidth: (6),
    }));
    const __VLS_62 = __VLS_61({
        percentage: (__VLS_ctx.totalProgress),
        strokeWidth: (6),
    }, ...__VLS_functionalComponentArgsRest(__VLS_61));
    // @ts-ignore
    [fileList, isUploading, totalProgress, totalProgress,];
}
if (__VLS_ctx.fileList.length > 0) {
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "file-list" },
    });
    /** @type {__VLS_StyleScopedClasses['file-list']} */ ;
    for (const [fileItem] of __VLS_getVForSourceType((__VLS_ctx.fileList))) {
        const __VLS_66 = {}.ElCard;
        /** @type {[typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, ]} */ ;
        // @ts-ignore
        ElCard;
        // @ts-ignore
        const __VLS_67 = __VLS_asFunctionalComponent(__VLS_66, new __VLS_66({
            key: (fileItem.uid),
            ...{ class: "file-item" },
            ...{ class: (`status-${fileItem.status}`) },
        }));
        const __VLS_68 = __VLS_67({
            key: (fileItem.uid),
            ...{ class: "file-item" },
            ...{ class: (`status-${fileItem.status}`) },
        }, ...__VLS_functionalComponentArgsRest(__VLS_67));
        /** @type {__VLS_StyleScopedClasses['file-item']} */ ;
        const { default: __VLS_71 } = __VLS_69.slots;
        __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ class: "file-info" },
        });
        /** @type {__VLS_StyleScopedClasses['file-info']} */ ;
        __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ class: "file-main" },
        });
        /** @type {__VLS_StyleScopedClasses['file-main']} */ ;
        const __VLS_72 = {}.ElIcon;
        /** @type {[typeof ___VLS_components.ElIcon, typeof ___VLS_components.elIcon, typeof ___VLS_components.ElIcon, typeof ___VLS_components.elIcon, ]} */ ;
        // @ts-ignore
        ElIcon;
        // @ts-ignore
        const __VLS_73 = __VLS_asFunctionalComponent(__VLS_72, new __VLS_72({
            ...{ class: "file-icon" },
            size: (24),
        }));
        const __VLS_74 = __VLS_73({
            ...{ class: "file-icon" },
            size: (24),
        }, ...__VLS_functionalComponentArgsRest(__VLS_73));
        /** @type {__VLS_StyleScopedClasses['file-icon']} */ ;
        const { default: __VLS_77 } = __VLS_75.slots;
        const __VLS_78 = {}.Document;
        /** @type {[typeof ___VLS_components.Document, ]} */ ;
        // @ts-ignore
        Document;
        // @ts-ignore
        const __VLS_79 = __VLS_asFunctionalComponent(__VLS_78, new __VLS_78({}));
        const __VLS_80 = __VLS_79({}, ...__VLS_functionalComponentArgsRest(__VLS_79));
        // @ts-ignore
        [fileList, fileList,];
        // @ts-ignore
        [];
        var __VLS_75;
        __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ class: "file-details" },
        });
        /** @type {__VLS_StyleScopedClasses['file-details']} */ ;
        __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ class: "file-name" },
            title: (fileItem.name),
        });
        /** @type {__VLS_StyleScopedClasses['file-name']} */ ;
        (fileItem.name);
        __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ class: "file-meta" },
        });
        /** @type {__VLS_StyleScopedClasses['file-meta']} */ ;
        __VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({
            ...{ class: "file-size" },
        });
        /** @type {__VLS_StyleScopedClasses['file-size']} */ ;
        (__VLS_ctx.formatFileSize(fileItem.size));
        const __VLS_84 = {}.ElTag;
        /** @type {[typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, typeof ___VLS_components.ElTag, typeof ___VLS_components.elTag, ]} */ ;
        // @ts-ignore
        ElTag;
        // @ts-ignore
        const __VLS_85 = __VLS_asFunctionalComponent(__VLS_84, new __VLS_84({
            type: (__VLS_ctx.getStatusType(fileItem.status)),
            size: "small",
        }));
        const __VLS_86 = __VLS_85({
            type: (__VLS_ctx.getStatusType(fileItem.status)),
            size: "small",
        }, ...__VLS_functionalComponentArgsRest(__VLS_85));
        const { default: __VLS_89 } = __VLS_87.slots;
        (__VLS_ctx.getStatusText(fileItem.status));
        // @ts-ignore
        [formatFileSize, getStatusType, getStatusText,];
        var __VLS_87;
        __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ class: "file-actions" },
        });
        /** @type {__VLS_StyleScopedClasses['file-actions']} */ ;
        if (fileItem.status === __VLS_ctx.FileStatus.ERROR) {
            const __VLS_90 = {}.ElButton;
            /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
            // @ts-ignore
            ElButton;
            // @ts-ignore
            const __VLS_91 = __VLS_asFunctionalComponent(__VLS_90, new __VLS_90({
                ...{ 'onClick': {} },
                type: "warning",
                size: "small",
                icon: "Refresh",
            }));
            const __VLS_92 = __VLS_91({
                ...{ 'onClick': {} },
                type: "warning",
                size: "small",
                icon: "Refresh",
            }, ...__VLS_functionalComponentArgsRest(__VLS_91));
            let __VLS_95;
            const __VLS_96 = ({ click: {} },
                { onClick: (...[$event]) => {
                        if (!(__VLS_ctx.fileList.length > 0))
                            return;
                        if (!(fileItem.status === __VLS_ctx.FileStatus.ERROR))
                            return;
                        __VLS_ctx.handleRetry(fileItem.uid);
                        // @ts-ignore
                        [FileStatus, handleRetry,];
                    } });
            const { default: __VLS_97 } = __VLS_93.slots;
            // @ts-ignore
            [];
            var __VLS_93;
            var __VLS_94;
        }
        if (fileItem.status !== __VLS_ctx.FileStatus.UPLOADING) {
            const __VLS_98 = {}.ElButton;
            /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
            // @ts-ignore
            ElButton;
            // @ts-ignore
            const __VLS_99 = __VLS_asFunctionalComponent(__VLS_98, new __VLS_98({
                ...{ 'onClick': {} },
                type: "danger",
                size: "small",
                icon: "Delete",
            }));
            const __VLS_100 = __VLS_99({
                ...{ 'onClick': {} },
                type: "danger",
                size: "small",
                icon: "Delete",
            }, ...__VLS_functionalComponentArgsRest(__VLS_99));
            let __VLS_103;
            const __VLS_104 = ({ click: {} },
                { onClick: (...[$event]) => {
                        if (!(__VLS_ctx.fileList.length > 0))
                            return;
                        if (!(fileItem.status !== __VLS_ctx.FileStatus.UPLOADING))
                            return;
                        __VLS_ctx.handleRemove(fileItem.uid);
                        // @ts-ignore
                        [FileStatus, handleRemove,];
                    } });
            const { default: __VLS_105 } = __VLS_101.slots;
            // @ts-ignore
            [];
            var __VLS_101;
            var __VLS_102;
        }
        if (fileItem.status === __VLS_ctx.FileStatus.UPLOADING || fileItem.progress > 0) {
            __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
                ...{ class: "file-progress" },
            });
            /** @type {__VLS_StyleScopedClasses['file-progress']} */ ;
            const __VLS_106 = {}.ElProgress;
            /** @type {[typeof ___VLS_components.ElProgress, typeof ___VLS_components.elProgress, ]} */ ;
            // @ts-ignore
            ElProgress;
            // @ts-ignore
            const __VLS_107 = __VLS_asFunctionalComponent(__VLS_106, new __VLS_106({
                percentage: (fileItem.progress),
                strokeWidth: (6),
                status: (fileItem.status === __VLS_ctx.FileStatus.SUCCESS ? 'success' : undefined),
            }));
            const __VLS_108 = __VLS_107({
                percentage: (fileItem.progress),
                strokeWidth: (6),
                status: (fileItem.status === __VLS_ctx.FileStatus.SUCCESS ? 'success' : undefined),
            }, ...__VLS_functionalComponentArgsRest(__VLS_107));
            // @ts-ignore
            [FileStatus, FileStatus,];
        }
        if (fileItem.error) {
            __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
                ...{ class: "file-error" },
            });
            /** @type {__VLS_StyleScopedClasses['file-error']} */ ;
            const __VLS_112 = {}.ElAlert;
            /** @type {[typeof ___VLS_components.ElAlert, typeof ___VLS_components.elAlert, typeof ___VLS_components.ElAlert, typeof ___VLS_components.elAlert, ]} */ ;
            // @ts-ignore
            ElAlert;
            // @ts-ignore
            const __VLS_113 = __VLS_asFunctionalComponent(__VLS_112, new __VLS_112({
                type: "error",
                closable: (false),
                showIcon: true,
            }));
            const __VLS_114 = __VLS_113({
                type: "error",
                closable: (false),
                showIcon: true,
            }, ...__VLS_functionalComponentArgsRest(__VLS_113));
            const { default: __VLS_117 } = __VLS_115.slots;
            (fileItem.error);
            // @ts-ignore
            [];
            var __VLS_115;
        }
        // @ts-ignore
        [];
        var __VLS_69;
        // @ts-ignore
        [];
    }
}
else {
    const __VLS_118 = {}.ElEmpty;
    /** @type {[typeof ___VLS_components.ElEmpty, typeof ___VLS_components.elEmpty, ]} */ ;
    // @ts-ignore
    ElEmpty;
    // @ts-ignore
    const __VLS_119 = __VLS_asFunctionalComponent(__VLS_118, new __VLS_118({
        description: "请选择要上传的文件",
        imageSize: (100),
    }));
    const __VLS_120 = __VLS_119({
        description: "请选择要上传的文件",
        imageSize: (100),
    }, ...__VLS_functionalComponentArgsRest(__VLS_119));
    // @ts-ignore
    [];
}
// @ts-ignore
var __VLS_6 = __VLS_5;
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({
    setup: () => (__VLS_exposed),
    emits: {},
});
export default {};
