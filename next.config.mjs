/** @type {import('next').NextConfig} */
const nextConfig = {
  compress: true,
  poweredByHeader: false,
  reactStrictMode: true,
  async redirects() {
    return [
      // Star Battle (Chinese UI, keyboard-only) was replaced by the
      // English touch-friendly Evade and Destroy on 2026-12-16.
      { source: "/game/star-battle", destination: "/game/evade-and-destroy", permanent: false },
    ];
  },
};
export default nextConfig;
