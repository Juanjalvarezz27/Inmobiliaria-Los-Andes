// Determina si una imagen ya está optimizada en origen o CDN externo para evitar transformaciones en Vercel
export function shouldSkipVercelOptimization(src?: string | null): boolean {
  if (!src) return true;
  return (
    src.includes("images.unsplash.com") ||
    src.includes("plus.unsplash.com") ||
    src.startsWith("/images/") ||
    src.startsWith("data:") ||
    src.startsWith("blob:")
  );
}
