/** @type {import('next').NextConfig} */
const nextConfig = {
  compress: true,
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    formats: ["image/webp"],
    deviceSizes: [64, 128, 256, 384, 512, 640, 828],
    imageSizes: [64, 128, 256],
    minimumCacheTTL: 2592000,
    remotePatterns: [{ protocol: "https", hostname: "img.gamemonetize.com" }],
  },
  async redirects() {
    return [
      // The original 20 open-source games were removed on 2026-12-16 at
      // the owner's order; old game URLs permanently redirect to the
      // matching category so shared/indexed links keep working.
      { source: "/game/2048", destination: "/category/puzzle", permanent: true },
      { source: "/game/clumsy-bird", destination: "/category/arcade", permanent: true },
      { source: "/game/hexgl", destination: "/category/racing", permanent: true },
      { source: "/game/classic-pool", destination: "/category/sports", permanent: true },
      { source: "/game/astray", destination: "/category/adventure", permanent: true },
      { source: "/game/dino-run", destination: "/category/arcade", permanent: true },
      { source: "/game/falling-blocks", destination: "/category/puzzle", permanent: true },
      { source: "/game/tower-building", destination: "/category/arcade", permanent: true },
      { source: "/game/hex-2048", destination: "/category/puzzle", permanent: true },
      { source: "/game/blockrain", destination: "/category/puzzle", permanent: true },
      { source: "/game/floppy-bird", destination: "/category/arcade", permanent: true },
      { source: "/game/chess", destination: "/category/board-card", permanent: true },
      { source: "/game/baghchal", destination: "/category/board-card", permanent: true },
      { source: "/game/untrusted", destination: "/category/adventure", permanent: true },
      { source: "/game/evade-and-destroy", destination: "/category/action-shooting", permanent: true },
      { source: "/game/civis", destination: "/category/tycoon-idle", permanent: true },
      { source: "/game/guitar-bro", destination: "/category/arcade", permanent: true },
      { source: "/game/beachy-ball", destination: "/category/sports", permanent: true },
      { source: "/game/darkstone", destination: "/category/adventure", permanent: true },
      { source: "/game/idle-rpg", destination: "/category/tycoon-idle", permanent: true },
      { source: "/game/star-battle", destination: "/category/action-shooting", permanent: true },
      { source: "/category/shooting", destination: "/category/action-shooting", permanent: true },
    ];
  },
};
export default nextConfig;
