/** @type {import('next').NextConfig} */
const nextConfig = {
  serverExternalPackages: ['highlight.js', 'gray-matter', 'marked'],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
