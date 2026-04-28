function createPropType(type) {
    return {
        type,
        def(defaultValue) {
            return {
                type,
                default: defaultValue
            };
        }
    };
}
export const propTypes = {
    string: createPropType(String),
    bool: createPropType(Boolean),
    number: createPropType(Number),
    object: createPropType(Object),
    array: createPropType(Array)
};
