// client/src/utils/media.js
export const imgUrl = (src) => {
    if (!src) return '/pwa-512.png';        // local fallback
    if (/^https?:\/\//i.test(src)) return src; // already absolute
    const base = import.meta.env.VITE_API_URL || '';
    return `${base}${src}`;                  // e.g. http://localhost:5051 + /assets/...
  };
  