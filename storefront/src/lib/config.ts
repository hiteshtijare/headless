export function getWordPressUrl(): string {
  const url = process.env.WORDPRESS_URL;
  if (!url) {
    throw new Error("WORDPRESS_URL is not configured");
  }
  return url.replace(/\/$/, "");
}

export function hasWcCredentials(): boolean {
  const key = process.env.WC_CONSUMER_KEY?.trim();
  const secret = process.env.WC_CONSUMER_SECRET?.trim();
  return Boolean(key && secret);
}

export function getWcCredentials(): { key: string; secret: string } {
  const key = process.env.WC_CONSUMER_KEY?.trim();
  const secret = process.env.WC_CONSUMER_SECRET?.trim();
  if (!key || !secret) {
    throw new Error("WC_CONSUMER_KEY and WC_CONSUMER_SECRET must be set");
  }
  return { key, secret };
}

export function getJwtSecret(): string | undefined {
  return process.env.JWT_AUTH_SECRET;
}
