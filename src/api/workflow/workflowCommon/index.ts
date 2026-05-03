import { RouterJumpVo } from '@/api/workflow/workflowCommon/types';

export default {
  routerJump(routerJumpVo: RouterJumpVo, proxy) {
    proxy.$router.push({
      path: routerJumpVo.formPath,
      query: {
        id: routerJumpVo.businessId,
        type: routerJumpVo.type,
        taskId: routerJumpVo.taskId,
        returnPath: proxy.$route.fullPath,
        tabTitle: routerJumpVo.tabTitle || `${routerJumpVo.type === 'approval' ? '审批' : '查看'}-${routerJumpVo.businessId}`
      }
    });
  }
};
