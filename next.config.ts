import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Optimizaciones de rendimiento y cuotas para Vercel Hobby + Neon */
  images: {
    formats: ["image/webp"],
    qualities: [75],
    minimumCacheTTL: 2678400, // 31 días en caché Edge CDN para minimizar re-transformaciones
    deviceSizes: [640, 1080], // Solo anchos necesarios para móvil y Hero sin variantes intermedias
    imageSizes: [384], // Ancho único para tarjetas del catálogo en escritorio
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "plus.unsplash.com" },
      { protocol: "https", hostname: "utfs.io" },
      { protocol: "https", hostname: "*.utfs.io" },
      { protocol: "https", hostname: "ufs.sh" },
      { protocol: "https", hostname: "*.ufs.sh" },
    ],
  },
  compress: true,
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
