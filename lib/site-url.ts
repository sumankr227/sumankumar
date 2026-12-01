/**
 * Absolute site URL used for metadata, sitemap and robots.
 * Set NEXT_PUBLIC_SITE_URL once the final domain is connected; on Vercel the production
 * URL is used automatically. DNS for sumandesigns.online is NOT changed by this project.
 */
export function siteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "http://localhost:3000";
}
