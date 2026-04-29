import { DEMO_BRAND } from "@/data/bcpRegistry";

export function brandSlugFromName(name: string): string {
  return name.trim().toLowerCase().replace(/\s+/g, "-");
}

/** Demo API only serves the configured brand. */
export function isDemoBrandSupported(routeSlug: string): boolean {
  return routeSlug.trim().toLowerCase() === brandSlugFromName(DEMO_BRAND);
}
