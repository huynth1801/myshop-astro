export function isCartEnabled(): boolean {
  if (typeof import.meta.env !== 'undefined') {
    return import.meta.env.PUBLIC_CART_ENABLED === 'true';
  }
  return false;
}
