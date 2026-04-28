import { ref, watch } from 'vue';
import { getRoleList as listRole, saveRoleMenus as assignUserRoles, getRoleMenuIds as getUserRoleIds } from '@/api/sys/role';
const props = defineProps({
    visible: Boolean,
    userId: Number
});
const emits = defineEmits(['update:visible', 'success']);
// eslint-disable-next-line vue/no-dupe-keys
const visible = ref(false);
const roleOptions = ref([]);
const selectedRoleIds = ref([]);
watch(() => props.visible, async (v) => {
    visible.value = v;
    if (v) {
        roleOptions.value = (await listRole()).data;
        selectedRoleIds.value = (await getUserRoleIds(props.userId)).data;
    }
});
const saveAssign = async () => {
    await assignUserRoles(props.userId, selectedRoleIds.value);
    emits('success');
    close();
};
const close = () => {
    visible.value = false;
    emits('update:visible', false);
};
const __VLS_ctx = {
    ...{},
    ...{},
    ...{},
    ...{},
    ...{},
};
let ___VLS_components;
let ___VLS_directives;
const __VLS_0 = {}.ElDialog;
/** @type {[typeof ___VLS_components.ElDialog, typeof ___VLS_components.elDialog, typeof ___VLS_components.ElDialog, typeof ___VLS_components.elDialog, ]} */ ;
// @ts-ignore
ElDialog;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    modelValue: (__VLS_ctx.visible),
    title: "分配角色",
    width: "500px",
}));
const __VLS_2 = __VLS_1({
    modelValue: (__VLS_ctx.visible),
    title: "分配角色",
    width: "500px",
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
var __VLS_5 = {};
const { default: __VLS_6 } = __VLS_3.slots;
const __VLS_7 = {}.ElTransfer;
/** @type {[typeof ___VLS_components.ElTransfer, typeof ___VLS_components.elTransfer, ]} */ ;
// @ts-ignore
ElTransfer;
// @ts-ignore
const __VLS_8 = __VLS_asFunctionalComponent(__VLS_7, new __VLS_7({
    modelValue: (__VLS_ctx.selectedRoleIds),
    data: (__VLS_ctx.roleOptions),
    filterable: true,
    props: ({ key: 'id', label: 'name' }),
}));
const __VLS_9 = __VLS_8({
    modelValue: (__VLS_ctx.selectedRoleIds),
    data: (__VLS_ctx.roleOptions),
    filterable: true,
    props: ({ key: 'id', label: 'name' }),
}, ...__VLS_functionalComponentArgsRest(__VLS_8));
// @ts-ignore
[visible, selectedRoleIds, roleOptions,];
{
    const { footer: __VLS_13 } = __VLS_3.slots;
    const __VLS_14 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_15 = __VLS_asFunctionalComponent(__VLS_14, new __VLS_14({
        ...{ 'onClick': {} },
    }));
    const __VLS_16 = __VLS_15({
        ...{ 'onClick': {} },
    }, ...__VLS_functionalComponentArgsRest(__VLS_15));
    let __VLS_19;
    const __VLS_20 = ({ click: {} },
        { onClick: (__VLS_ctx.close) });
    const { default: __VLS_21 } = __VLS_17.slots;
    // @ts-ignore
    [close,];
    var __VLS_17;
    var __VLS_18;
    const __VLS_22 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_23 = __VLS_asFunctionalComponent(__VLS_22, new __VLS_22({
        ...{ 'onClick': {} },
        type: "primary",
    }));
    const __VLS_24 = __VLS_23({
        ...{ 'onClick': {} },
        type: "primary",
    }, ...__VLS_functionalComponentArgsRest(__VLS_23));
    let __VLS_27;
    const __VLS_28 = ({ click: {} },
        { onClick: (__VLS_ctx.saveAssign) });
    const { default: __VLS_29 } = __VLS_25.slots;
    // @ts-ignore
    [saveAssign,];
    var __VLS_25;
    var __VLS_26;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_3;
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({
    emits: {},
    props: {
        visible: Boolean,
        userId: Number
    },
});
export default {};
