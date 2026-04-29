export function required(value, label) {
  if (value === null || value === undefined || value === '') {
    return `${label} khong duoc de trong`;
  }
  return '';
}

export function minLength(value, min, label) {
  if ((value || '').length < min) {
    return `${label} phai co it nhat ${min} ky tu`;
  }
  return '';
}