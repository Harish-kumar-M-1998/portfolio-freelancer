import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Transpile Three.js and R3F packages for Next.js compatibility
  transpilePackages: ["three", "@react-three/fiber", "@react-three/drei"],
  // Optimize images
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
