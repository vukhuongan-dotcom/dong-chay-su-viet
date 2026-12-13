const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/\/$/, '');

/**
 * Chuẩn hóa đường dẫn tài nguyên tĩnh theo NEXT_PUBLIC_BASE_PATH
 * để chạy đúng cả ở root `/` lẫn subpath GitHub Pages `/dong-chay-su-viet/`.
 */
export function withBasePath(path: string): string {
  if (!path) return path;
  if (/^(https?:|data:|blob:)/.test(path)) return path;
  if (BASE_PATH && (path === BASE_PATH || path.startsWith(`${BASE_PATH}/`))) {
    return path;
  }
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${BASE_PATH}${normalized}`;
}
