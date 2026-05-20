const trim = (s) => (typeof s === "string" ? s.replace(/\/+$/, "") : "");

/**
 * Production me `VITE_API_BASE` set karein (jaise https://api.aapka-domain.com).
 * Local dev me Vite proxy `/api` ko backend par bhejta hai.
 */
export function getApiBase() {
  const fromEnv = trim(import.meta.env.VITE_API_BASE);
  if (fromEnv) return fromEnv;
  return "";
}

export function apiUrl(path) {
  const base = getApiBase();
  const p = path.startsWith("/") ? path : `/${path}`;
  if (base) return `${base}${p}`;
  return p;
}
