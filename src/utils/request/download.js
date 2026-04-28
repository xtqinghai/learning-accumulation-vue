// utils/request/download.ts
import service from './core';
export function download(options) {
    const { url, method = 'get', params, data, fileName } = options;
    return service.request({
        url,
        method,
        params,
        data,
        responseType: 'blob'
    }).then((res) => {
        const disposition = res.headers['content-disposition'];
        const name = fileName ||
            (disposition
                ? decodeURIComponent(disposition.split('filename=')[1])
                : 'download.file');
        const blob = new Blob([res.data]);
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = name;
        link.click();
        URL.revokeObjectURL(link.href);
    });
}
