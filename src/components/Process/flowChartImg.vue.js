const props = defineProps({
    imgUrl: {
        type: String,
        default: () => ''
    }
});
const imageWrapperRef = ref(null);
const scale = ref(1); // 初始缩放比例
const maxScale = 3; // 最大缩放比例
const minScale = 0.5; // 最小缩放比例
let isDragging = false;
let startX = 0;
let startY = 0;
let currentTranslateX = 0;
let currentTranslateY = 0;
const handleMouseWheel = (event) => {
    event.preventDefault();
    let newScale = scale.value - event.deltaY / 1000;
    newScale = Math.max(minScale, Math.min(newScale, maxScale));
    if (newScale !== scale.value) {
        scale.value = newScale;
        resetDragPosition(); // 重置拖拽位置，使图片居中
    }
};
const handleMouseDown = (event) => {
    if (scale.value > 1) {
        event.preventDefault(); // 阻止默认行为，防止拖拽
        isDragging = true;
        startX = event.clientX;
        startY = event.clientY;
    }
};
const handleMouseMove = (event) => {
    if (!isDragging || !imageWrapperRef.value)
        return;
    const deltaX = event.clientX - startX;
    const deltaY = event.clientY - startY;
    startX = event.clientX;
    startY = event.clientY;
    currentTranslateX += deltaX;
    currentTranslateY += deltaY;
    // 边界检测，防止图片被拖出容器
    const bounds = getBounds();
    if (currentTranslateX > bounds.maxTranslateX) {
        currentTranslateX = bounds.maxTranslateX;
    }
    else if (currentTranslateX < bounds.minTranslateX) {
        currentTranslateX = bounds.minTranslateX;
    }
    if (currentTranslateY > bounds.maxTranslateY) {
        currentTranslateY = bounds.maxTranslateY;
    }
    else if (currentTranslateY < bounds.minTranslateY) {
        currentTranslateY = bounds.minTranslateY;
    }
    applyTransform();
};
const handleMouseUp = () => {
    isDragging = false;
};
const handleMouseLeave = () => {
    isDragging = false;
};
const resetTransform = () => {
    scale.value = 1;
    currentTranslateX = 0;
    currentTranslateY = 0;
    applyTransform();
};
const resetDragPosition = () => {
    currentTranslateX = 0;
    currentTranslateY = 0;
    applyTransform();
};
const applyTransform = () => {
    if (imageWrapperRef.value) {
        imageWrapperRef.value.style.transform = `translate(${currentTranslateX}px, ${currentTranslateY}px) scale(${scale.value})`;
    }
};
const getBounds = () => {
    if (!imageWrapperRef.value)
        return { minTranslateX: 0, maxTranslateX: 0, minTranslateY: 0, maxTranslateY: 0 };
    const imgRect = imageWrapperRef.value.getBoundingClientRect();
    const containerRect = imageWrapperRef.value.parentElement?.getBoundingClientRect() ?? imgRect;
    const minTranslateX = (containerRect.width - imgRect.width * scale.value) / 2;
    const maxTranslateX = -(containerRect.width - imgRect.width * scale.value) / 2;
    const minTranslateY = (containerRect.height - imgRect.height * scale.value) / 2;
    const maxTranslateY = -(containerRect.height - imgRect.height * scale.value) / 2;
    return { minTranslateX, maxTranslateX, minTranslateY, maxTranslateY };
};
const transformStyle = computed(() => ({
    transition: isDragging ? 'none' : 'transform 0.2s ease'
}));
const __VLS_ctx = {
    ...{},
    ...{},
    ...{},
    ...{},
};
let ___VLS_components;
let ___VLS_directives;
/** @type {__VLS_StyleScopedClasses['image-wrapper']} */ ;
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ onWheel: (__VLS_ctx.handleMouseWheel) },
    ...{ onMousedown: (__VLS_ctx.handleMouseDown) },
    ...{ onMousemove: (__VLS_ctx.handleMouseMove) },
    ...{ onMouseup: (__VLS_ctx.handleMouseUp) },
    ...{ onMouseleave: (__VLS_ctx.handleMouseLeave) },
    ...{ onDblclick: (__VLS_ctx.resetTransform) },
    ref: "imageWrapperRef",
    ...{ class: "image-wrapper" },
    ...{ style: (__VLS_ctx.transformStyle) },
});
/** @type {__VLS_StyleScopedClasses['image-wrapper']} */ ;
const __VLS_0 = {}.ElCard;
/** @type {[typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, typeof ___VLS_components.ElCard, typeof ___VLS_components.elCard, ]} */ ;
// @ts-ignore
ElCard;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    ...{ class: "box-card" },
}));
const __VLS_2 = __VLS_1({
    ...{ class: "box-card" },
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
/** @type {__VLS_StyleScopedClasses['box-card']} */ ;
const { default: __VLS_5 } = __VLS_3.slots;
const __VLS_6 = {}.ElImage;
/** @type {[typeof ___VLS_components.ElImage, typeof ___VLS_components.elImage, ]} */ ;
// @ts-ignore
ElImage;
// @ts-ignore
const __VLS_7 = __VLS_asFunctionalComponent(__VLS_6, new __VLS_6({
    src: (props.imgUrl),
    ...{ class: "scalable-image" },
}));
const __VLS_8 = __VLS_7({
    src: (props.imgUrl),
    ...{ class: "scalable-image" },
}, ...__VLS_functionalComponentArgsRest(__VLS_7));
/** @type {__VLS_StyleScopedClasses['scalable-image']} */ ;
// @ts-ignore
[handleMouseWheel, handleMouseDown, handleMouseMove, handleMouseUp, handleMouseLeave, resetTransform, transformStyle,];
// @ts-ignore
[];
var __VLS_3;
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({
    props: {
        imgUrl: {
            type: String,
            default: () => ''
        }
    },
});
export default {};
