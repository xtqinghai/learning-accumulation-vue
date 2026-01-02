/**
 * @file 权限指令
 * @description 基于权限控制 DOM 元素的显示/隐藏
 * @usage
 * ```vue
 * <!-- 单个权限 -->
 * <el-button v-permission="'sys:user:add'">新增</el-button>
 * 
 * <!-- 多个权限（满足任一即可） -->
 * <el-button v-permission="['sys:user:edit', 'sys:user:add']">编辑</el-button>
 * 
 * <!-- 配合修饰符使用 -->
 * <el-button v-permission.all="['sys:user:edit', 'sys:user:del']">批量操作</el-button>
 * ```
 */
import type { Directive, DirectiveBinding } from 'vue';
import { useUserStore } from '@/store/user';

// ==================== 类型定义 ====================
/** 权限值类型：单个权限字符串或权限数组 */
type PermissionValue = string | string[];

/** 指令绑定类型 */
interface PermissionBinding extends DirectiveBinding {
  value: PermissionValue;
  modifiers: {
    /** 需要满足所有权限 */
    all?: boolean;
    /** 无权限时禁用而非隐藏 */
    disabled?: boolean;
  };
}

// ==================== 权限检查函数 ====================
/**
 * 检查权限
 * @param value - 权限值
 * @param requireAll - 是否需要满足所有权限
 * @returns 是否拥有权限
 */
function checkPermission(value: PermissionValue, requireAll = false): boolean {
  const store = useUserStore();

  if (!value) {
    console.warn('[Permission] 指令值为空');
    return true;
  }

  // 单个权限
  if (typeof value === 'string') {
    return store.hasPermission(value);
  }

  // 多个权限
  if (Array.isArray(value)) {
    if (value.length === 0) {
      return true;
    }
    return requireAll
      ? store.hasAllPermissions(value)
      : store.hasAnyPermission(value);
  }

  console.warn('[Permission] 无效的权限值:', value);
  return true;
}

// ==================== 指令定义 ====================
/**
 * 权限指令
 * @description 根据用户权限控制元素的显示状态
 */
const permissionDirective: Directive<HTMLElement, PermissionValue> = {
  /**
   * 元素挂载时检查权限
   */
  mounted(el: HTMLElement, binding: PermissionBinding) {
    const { value, modifiers } = binding;
    const hasPermission = checkPermission(value, modifiers.all);

    if (!hasPermission) {
      if (modifiers.disabled) {
        // 禁用模式：添加禁用样式和属性
        el.setAttribute('disabled', 'disabled');
        el.classList.add('is-disabled');
        el.style.pointerEvents = 'none';
        el.style.opacity = '0.5';
      } else {
        // 隐藏模式：移除元素
        el.parentNode?.removeChild(el);
      }
    }
  },

  /**
   * 元素更新时重新检查权限
   * @description 支持动态权限变更
   */
  updated(el: HTMLElement, binding: PermissionBinding) {
    const { value, modifiers, oldValue } = binding;

    // 值未变化时跳过
    if (JSON.stringify(value) === JSON.stringify(oldValue)) {
      return;
    }

    const hasPermission = checkPermission(value, modifiers.all);

    if (modifiers.disabled) {
      if (hasPermission) {
        el.removeAttribute('disabled');
        el.classList.remove('is-disabled');
        el.style.pointerEvents = '';
        el.style.opacity = '';
      } else {
        el.setAttribute('disabled', 'disabled');
        el.classList.add('is-disabled');
        el.style.pointerEvents = 'none';
        el.style.opacity = '0.5';
      }
    }
    // 注意：隐藏模式下，元素已被移除，无法在 updated 中恢复
  }
};

export default permissionDirective;

// ==================== 辅助函数 ====================
/**
 * 函数式权限检查
 * @description 在非模板场景下使用
 * @param permission - 权限标识
 * @returns 是否拥有权限
 * @example
 * ```ts
 * import { hasPermission } from '@/directives/permission';
 * 
 * if (hasPermission('sys:user:add')) {
 *   // 执行操作
 * }
 * ```
 */
export function hasPermission(permission: string): boolean {
  const store = useUserStore();
  return store.hasPermission(permission);
}

/**
 * 函数式权限检查（任一）
 * @param permissions - 权限标识数组
 */
export function hasAnyPermission(permissions: string[]): boolean {
  const store = useUserStore();
  return store.hasAnyPermission(permissions);
}

/**
 * 函数式权限检查（全部）
 * @param permissions - 权限标识数组
 */
export function hasAllPermissions(permissions: string[]): boolean {
  const store = useUserStore();
  return store.hasAllPermissions(permissions);
}
