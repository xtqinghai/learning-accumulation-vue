export function toDataResult(data) {
    return {
        code: 200,
        message: 'success',
        data
    };
}
export function toTableResult(data) {
    return {
        code: 200,
        message: 'success',
        data,
        rows: Array.isArray(data?.records) ? data.records : [],
        total: Number(data?.total ?? 0)
    };
}
