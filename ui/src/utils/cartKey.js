export function createCartKey(item) {
  const optionIds = (item.options || []).map((o) => o.id).sort().join(',');
  return `${item.menuId}-${optionIds}`;
}
