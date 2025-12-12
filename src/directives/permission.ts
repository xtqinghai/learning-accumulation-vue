import type { DirectiveBinding } from 'vue';
import { useUserStore } from '@/store/user';

export default {
  mounted(el: HTMLElement, binding: DirectiveBinding) {
    const { value } = binding;
    if (!value) return;
    const store = useUserStore();
    const perm = value as string;
    if (!store.hasPermission(perm)) {
      el.parentNode?.removeChild(el); // 或者 el.style.display = 'none'
    }
  }
};
