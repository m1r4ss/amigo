import type { NextConfig } from "next";

// Статический экспорт: `npm run build` собирает готовый сайт в папку out/,
// которую Cloudflare раздаёт как обычные файлы.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // Чтобы `npm run dev` открывался с телефона по адресу компьютера в Wi-Fi (192.168.x.x)
  allowedDevOrigins: ["192.168.*.*"],
};

export default nextConfig;
