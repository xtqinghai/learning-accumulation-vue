export default {
    routerJump(routerJumpVo, proxy) {
        proxy.$tab.closePage(proxy.$route);
        proxy.$router.push({
            path: routerJumpVo.formPath,
            query: {
                id: routerJumpVo.businessId,
                type: routerJumpVo.type,
                taskId: routerJumpVo.taskId
            }
        });
    }
};
