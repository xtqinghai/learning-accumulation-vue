import type { PropType } from 'vue';

function createPropType<T>(type: PropType<T>) {
  return {
    type,
    def(defaultValue?: T) {
      return {
        type,
        default: defaultValue
      };
    }
  };
}

export const propTypes = {
  string: createPropType<string>(String as PropType<string>),
  bool: createPropType<boolean>(Boolean as PropType<boolean>),
  number: createPropType<number>(Number as PropType<number>),
  object: createPropType<Record<string, any>>(Object as PropType<Record<string, any>>),
  array: createPropType<any[]>(Array as PropType<any[]>)
};
