import type { NextConfig } from "next";

function wpImagePatterns(): NonNullable<NextConfig["images"]>["remotePatterns"] {
  const url = process.env.WORDPRESS_URL ?? "http://localhost:8080";
  try {
    const { hostname } = new URL(url);
    return [
      { protocol: "http", hostname },
      { protocol: "https", hostname },
    ];
  } catch {
    return [{ protocol: "http", hostname: "localhost" }];
  }
}

const nextConfig: NextConfig = {
  images: {
    remotePatterns: wpImagePatterns(),
  },
};

export default nextConfig;
