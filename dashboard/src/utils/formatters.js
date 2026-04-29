export function formatDate(value) {
  if (!value) return '--';
  return new Date(value).toLocaleString('vi-VN');
}

export function formatNumber(value) {
  return new Intl.NumberFormat('vi-VN').format(Number(value || 0));
}

export function formatCurrency(value) {
  if (!value) return '--';
  return `${formatNumber(value)} VND`;
}