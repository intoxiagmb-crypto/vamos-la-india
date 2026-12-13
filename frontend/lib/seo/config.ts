export const BRAND = "Vamos a La India";

function configuredOrigin() {
  const value = process.env.NEXT_PUBLIC_SITE_URL?.trim();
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
const configuredIndexing = process.env.SEO_INDEXABLE?.trim();
if (configuredIndexing && !["true", "false"].includes(configuredIndexing)) {
  throw new Error("SEO_INDEXABLE must be true or false when provided.");
}
// The confirmed public site works without manual SEO setup on Vercel production.
// Explicit opt-out wins; local, preview and custom staging environments stay protected.
const productionDeployment = process.env.VERCEL_ENV === "production";
const requestedIndexing = configuredIndexing ? configuredIndexing === "true" : productionDeployment;
const allowedEnvironment = (!process.env.VERCEL_ENV || productionDeployment)
  && (!process.env.VERCEL_TARGET_ENV || process.env.VERCEL_TARGET_ENV === "production");
export const INDEXABLE = publicHost && requestedIndexing && allowedEnvironment;

export function absoluteUrl(path: string) {
  return new URL(path, `${SITE_URL}/`).toString();
}
