export const LIMITS = { anonymous: 3, free: 10 } as const;

/** Returns today's date string in KST (Asia/Seoul) as YYYY-MM-DD */
export function today(): string {
  return new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Seoul' });
}
