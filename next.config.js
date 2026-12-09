/** @type {import('next').NextConfig} */
const nextConfig = { images: { remotePatterns: [{ protocol: 'images', hostname: '**' }] } };
module.exports = nextConfig;