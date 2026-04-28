import service from './core';
export function rawRequest(config) {
    return service.request({
        ...config,
        transformResponse: r => r
    });
}
