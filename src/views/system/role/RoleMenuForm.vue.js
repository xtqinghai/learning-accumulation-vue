import { ref, nextTick } from 'vue';
import { ElMessage } from 'element-plus';
import { getRoleMenuIds, saveRoleMenus } from '@/api/sys/role';
import { getMenuTree } from '@/api/sys/menu';
/* =========================
   state
========================= */
const visible = ref(false);
const roleId = ref();
const menuTree = ref([]);
const treeRef = ref();
const treeProps = {
    label: 'name',
    children: 'children'
};
const emit = defineEmits(['refresh']);
/* =========================
   工具方法：只取叶子节点
========================= */
function getLeafIds(tree, checkedIds) {
    const result = [];
    const dfs = (nodes) => {
        nodes.forEach(node => {
            const hasChildren = node.children && node.children.length > 0;
            if (checkedIds.includes(node.id) && !hasChildren) {
                result.push(node.id);
            }
            if (hasChildren) {
                dfs(node.children);
            }
        });
    };
    dfs(tree);
    return result;
}
/* =========================
   打开弹窗 & 回显
========================= */
async function open(id) {
    visible.value = true;
    roleId.value = id;
    // 1. 获取菜单树
    menuTree.value = await getMenuTree();
    // 2. 获取角色已有权限
    const checkedIds = await getRoleMenuIds(id);
    // 3. 等待 Tree 渲染完成
    await nextTick();
    // 4. 只勾选叶子节点，避免“全选”
    const leafIds = getLeafIds(menuTree.value, checkedIds);
    treeRef.value.setCheckedKeys(leafIds);
}
/* =========================
   保存权限
========================= */
async function submitMenus() {
    const checkedKeys = treeRef.value.getCheckedKeys();
    const halfCheckedKeys = treeRef.value.getHalfCheckedKeys();
    // 全量权限（父 + 子）
    const menuIds = [...checkedKeys, ...halfCheckedKeys];
    await saveRoleMenus(roleId.value, menuIds);
    ElMessage.success('保存成功');
    visible.value = false;
    emit('refresh');
}
/* =========================
   对外暴露
========================= */
const __VLS_exposed = { open };
defineExpose(__VLS_exposed);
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
    title: "分配权限",
    modelValue: (__VLS_ctx.visible),
    width: "500px",
}));
const __VLS_2 = __VLS_1({
    title: "分配权限",
    modelValue: (__VLS_ctx.visible),
    width: "500px",
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
var __VLS_5 = {};
const { default: __VLS_6 } = __VLS_3.slots;
const __VLS_7 = {}.ElTree;
/** @type {[typeof ___VLS_components.ElTree, typeof ___VLS_components.elTree, ]} */ ;
// @ts-ignore
ElTree;
// @ts-ignore
const __VLS_8 = __VLS_asFunctionalComponent(__VLS_7, new __VLS_7({
    ref: "treeRef",
    data: (__VLS_ctx.menuTree),
    nodeKey: "id",
    showCheckbox: true,
    defaultExpandAll: true,
    props: (__VLS_ctx.treeProps),
}));
const __VLS_9 = __VLS_8({
    ref: "treeRef",
    data: (__VLS_ctx.menuTree),
    nodeKey: "id",
    showCheckbox: true,
    defaultExpandAll: true,
    props: (__VLS_ctx.treeProps),
}, ...__VLS_functionalComponentArgsRest(__VLS_8));
var __VLS_12 = {};
// @ts-ignore
[visible, menuTree, treeProps,];
var __VLS_10;
{
    const { footer: __VLS_15 } = __VLS_3.slots;
    const __VLS_16 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_17 = __VLS_asFunctionalComponent(__VLS_16, new __VLS_16({
        ...{ 'onClick': {} },
    }));
    const __VLS_18 = __VLS_17({
        ...{ 'onClick': {} },
    }, ...__VLS_functionalComponentArgsRest(__VLS_17));
    let __VLS_21;
    const __VLS_22 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.visible = false;
                // @ts-ignore
                [visible,];
            } });
    const { default: __VLS_23 } = __VLS_19.slots;
    // @ts-ignore
    [];
    var __VLS_19;
    var __VLS_20;
    const __VLS_24 = {}.ElButton;
    /** @type {[typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, typeof ___VLS_components.ElButton, typeof ___VLS_components.elButton, ]} */ ;
    // @ts-ignore
    ElButton;
    // @ts-ignore
    const __VLS_25 = __VLS_asFunctionalComponent(__VLS_24, new __VLS_24({
        ...{ 'onClick': {} },
        type: "primary",
    }));
    const __VLS_26 = __VLS_25({
        ...{ 'onClick': {} },
        type: "primary",
    }, ...__VLS_functionalComponentArgsRest(__VLS_25));
    let __VLS_29;
    const __VLS_30 = ({ click: {} },
        { onClick: (__VLS_ctx.submitMenus) });
    const { default: __VLS_31 } = __VLS_27.slots;
    // @ts-ignore
    [submitMenus,];
    var __VLS_27;
    var __VLS_28;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
var __VLS_3;
// @ts-ignore
var __VLS_13 = __VLS_12;
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({
    setup: () => (__VLS_exposed),
    emits: {},
});
export default {};
