import { RouterJumpVo } from '@/api/workflow/workflowCommon/types';

/**
 * Warm-Flow 动态表单约定：formPath=form:FORM_CODE 时，跳转到通用动态表单办理页。
 */
const normalizeDynamicFormPath = (formPath: string): string => {
  const match = /^form:([A-Za-z][A-Za-z0-9_]*)$/.exec(formPath || '');
  return match ? '/workflow/generic/index' : formPath;
};

export default {
  routerJump(routerJumpVo: RouterJumpVo, proxy) {
    proxy.$router.push({
      path: normalizeDynamicFormPath(routerJumpVo.formPath),
      query: {
        id: routerJumpVo.businessId,
        businessId: routerJumpVo.businessId,
        type: routerJumpVo.type,
        taskId: routerJumpVo.taskId,
        returnPath: proxy.$route.fullPath,
        tabTitle: routerJumpVo.tabTitle || `${routerJumpVo.type === 'approval' ? '审批' : '查看'}-${routerJumpVo.businessId}`
      }
    });
  }
};
