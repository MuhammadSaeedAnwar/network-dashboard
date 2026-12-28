// Hosted builds must never silently connect to a visitor's own machine.
function local(host: string) {
  return host === "localhost" || host.endsWith(".localhost") ||
    host.startsWith("127.") || host === "[::1]" || host === "0.0.0.0";
}

export function apiBase(value: string | undefined, origin: string): string | null {
  const page = new URL(origin);
  const development = local(page.hostname);
  if (!value?.trim()) return development ? "http://localhost:8000" : null;
  try {
    const url = new URL(value);
    if (url.username || url.password || url.search || url.hash) return null;
    if (!development && local(url.hostname)) return null;
    if (url.protocol !== "https:" &&
        !(development && page.protocol === "http:" && url.protocol === "http:")) return null;
    return url.href.replace(/\/+$/, "");
  } catch {
    return null;
  }
}
