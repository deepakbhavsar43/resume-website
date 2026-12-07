/** Base path with a trailing slash, e.g. "/" or "/resume-website/". */
export const BASE = import.meta.env.BASE_URL.replace(/\/?$/, "/");

/** Absolute URL for a site path, honouring the deploy base path. `site` comes from Astro.site / context.site. */
export function absUrl(site: URL | undefined, path = ""): string {
  const origin = site ?? new URL("http://localhost:4321");
  return new URL(BASE + path.replace(/^\//, ""), origin).href;
}
