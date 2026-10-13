/**
 * Helpers for generating unique test data values.
 */

export function generateRandomString(length = 8): string {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export function generateRandomEmail(domain = 'example.test'): string {
  const uniquePart = `${Date.now()}-${generateRandomString(6)}`;
  return `user-${uniquePart}@${domain}`;
}

export function generateUniqueLabel(prefix = 'item'): string {
  return `${prefix}-${Date.now()}-${generateRandomString(4)}`;
}

export function generateTimestamp(): string {
  return new Date().toISOString();
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
