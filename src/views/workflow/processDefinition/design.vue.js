const { proxy } = getCurrentInstance();
import { onMounted } from 'vue';
import { getToken } from '@/utils/auth';
// definitionId为需要查询的流程定义id，
// disabled为是否可编辑, 例如：查看的时候不可编辑，不可保存
const iframeUrl = ref('');
const baseUrl = import.meta.env.VITE_APP_BASE_API;
const iframeLoaded = () => {
    // iframe监听组件内设计器保存事件
    window.onmessage = (event) => {
        switch (event.data.method) {
            case 'close':
                close();
                break;
        }
    };
};
const open = async (definitionId, disabled) => {
    const url = baseUrl + `/warm-flow-ui/index.html?id=${definitionId}&onlyDesignShow=true`;
    iframeUrl.value = url + '&Authorization=Bearer ' + getToken() + '&clientid=' + import.meta.env.VITE_APP_CLIENT_ID;
};
/** 关闭按钮 */
function close() {
    const obj = { path: '/workflow/processDefinition', query: { activeName: proxy.$route.query.activeName } };
    proxy.$tab.closeOpenPage(obj);
}
onMounted(() => {
    iframeLoaded();
    open(proxy.$route.query.definitionId, proxy.$route.query.disabled);
});
/**
 * 对外暴露子组件方法
 */
const __VLS_exposed = {
    open
};
defineExpose(__VLS_exposed);
const __VLS_ctx = {
    ...{},
    ...{},
};
let ___VLS_components;
let ___VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ref: "container",
    ...{ class: "w-full h-[calc(100vh-88px)]" },
});
/** @type {__VLS_StyleScopedClasses['w-full']} */ ;
/** @type {__VLS_StyleScopedClasses['h-[calc(100vh-88px)]']} */ ;
__VLS_asFunctionalElement(__VLS_intrinsics.iframe, __VLS_intrinsics.iframe)({
    ref: "iframe",
    src: (__VLS_ctx.iframeUrl),
    frameborder: "0",
    height: "100%",
    ...{ style: {} },
});
// @ts-ignore
[iframeUrl,];
const __VLS_export = (await import('vue')).defineComponent({
    setup: () => (__VLS_exposed),
});
export default {};
