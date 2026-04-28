import request from "@/utils/request";
import { download as downloadAPI } from "@/utils/request";
const GENERATOR_BASE_URL = "/v1/codegen";
const GeneratorAPI = {
    /** 获取数据表分页列表 */
    getTablePage(params) {
        return request({
            url: `${GENERATOR_BASE_URL}/table/page`,
            method: "get",
            params,
        });
    },
    /** 获取代码生成配置 */
    getGenConfig(tableName) {
        return request({
            url: `${GENERATOR_BASE_URL}/${tableName}/config`,
            method: "get",
        });
    },
    /** 获取代码生成配置 */
    saveGenConfig(tableName, data) {
        return request({
            url: `${GENERATOR_BASE_URL}/${tableName}/config`,
            method: "post",
            data,
        });
    },
    /** 获取代码生成预览数据 */
    getPreviewData(tableName, pageType) {
        return request({
            url: `${GENERATOR_BASE_URL}/${tableName}/preview`,
            method: "get",
            params: pageType ? { pageType } : undefined,
        });
    },
    /** 重置代码生成配置 */
    resetGenConfig(tableName) {
        return request({
            url: `${GENERATOR_BASE_URL}/${tableName}/config`,
            method: "delete",
        });
    },
    /**
     * 下载 ZIP 文件
     * @param url
     * @param fileName
     */
    download(tableName, pageType) {
        return downloadAPI({
            url: `${GENERATOR_BASE_URL}/${tableName}/download`,
            params: pageType ? { pageType } : undefined,
            fileName: tableName + '.zip'
        });
    }
};
export default GeneratorAPI;
