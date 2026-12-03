// Prefixes files in /public with the site's base path, so images and the
// résumé keep working when the site is hosted in a sub-folder
// (for example GitHub Pages at https://user.github.io/repo-name/).
export function asset(path) {
  const base = import.meta.env.BASE_URL || '/';
  return base.replace(/\/$/, '') + (path.startsWith('/') ? path : `/${path}`);
}