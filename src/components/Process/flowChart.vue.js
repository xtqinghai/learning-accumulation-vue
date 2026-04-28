import { getToken } from '@/utils/auth';
// Props 定义方式变化
const props = defineProps({
    insId: {
        type: [String, Number],
        default: null
    }
});
const iframeUrl = ref('');
const baseUrl = import.meta.env.VITE_APP_BASE_API;
onMounted(async () => {
    const url = baseUrl + `/warm-flow-ui/index.html?id=${props.insId}&type=FlowChart&t=${Date.now()}`;
    iframeUrl.value = url + '&Authorization=Bearer ' + getToken() + '&clientid=' + import.meta.env.VITE_APP_CLIENT_ID;
});
const __VLS_ctx = {
    ...{},
    ...{},
    ...{},
    ...{},
};
let ___VLS_components;
let ___VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ style: {} },
    ...{ class: "iframe-wrapper" },
});
/** @type {__VLS_StyleScopedClasses['iframe-wrapper']} */ ;
__VLS_asFunctionalElement(__VLS_intrinsics.iframe)({
    src: (__VLS_ctx.iframeUrl),
    ...{ style: {} },
    frameborder: "0",
    scrolling: "no",
    ...{ class: "custom-iframe" },
});
/** @type {__VLS_StyleScopedClasses['custom-iframe']} */ ;
// @ts-ignore
[iframeUrl,];
const __VLS_export = (await import('vue')).defineComponent({
    props: {
        insId: {
            type: [String, Number],
            default: null
        }
    },
});
export default {};
