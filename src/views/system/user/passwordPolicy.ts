export const PASSWORD_POLICY_MESSAGE =
  '密码至少8位，且需包含大写字母、小写字母、数字和特殊字符';

const PASSWORD_POLICY_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

export function isStrongPassword(password?: string) {
  return Boolean(password && PASSWORD_POLICY_REGEX.test(password));
}
