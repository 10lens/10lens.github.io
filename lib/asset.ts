/**
 * Prefix a public path with NEXT_PUBLIC_BASE_PATH when the site is hosted
 * under a sub-path (GitHub Pages project sites: https://<user>.github.io/<repo>/).
 * next/image with `unoptimized` does not add basePath by itself.
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string): string {
  if (!path.startsWith("/")) return path;
  if (!BASE_PATH) return path;
  return `${BASE_PATH}${path}`;
}
