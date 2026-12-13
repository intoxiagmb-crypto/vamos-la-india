export const BRAND = "Vamos a La India";

function configuredOrigin() {
  const value = process.env.NEXT_PUBLIC_SITE_URL;
  if (!value) return "https://www.vamosalaindia.com";
  const url = new URL(value);
  if (!["https:", "http:"].includes(url.protocol) || url.username || url.password || url.pathname !== "/" || url.search || url.hash) {
    throw new Error("NEXT_PUBLIC_SITE_URL must be an http(s) origin without a path, credentials, query or fragment.");
  }
  return url.origin;
}

export const SITE_URL = configuredOrigin();
const host = new URL(SITE_URL).hostname;
const publicHost = !["localhost", "127.0.0.1", "[::1]"].includes(host)
  && !host.endsWith(".local") && !host.endsWith(".test") && !host.endsWith(".invalid")
  && !/^(example\.(com|org|net)|.*\.example\.(com|org|net))$/.test(host);
// Explicit activation avoids indexing development or preview deployments.
export const INDEXABLE = publicHost && process.env.SEO_INDEXABLE === "true"
  && (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production");

export function absoluteUrl(path: string) {
  return new URL(path, `${SITE_URL}/`).toString();
}
