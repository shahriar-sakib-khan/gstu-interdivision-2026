/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  basePath: process.env.GITHUB_ACTIONS ? '/football1' : '',
};

export default nextConfig;
