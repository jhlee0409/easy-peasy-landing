const DEFAULT_URL = 'https://easypeasylanding.com';

export function getBaseUrl(): string {
  const env = process.env.APP_URL;
  if (!env) return DEFAULT_URL;
  try {
    new URL(env);
    return env;
  } catch {
    return DEFAULT_URL;
  }
}
