/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [{ source: "/pasang-iklan", destination: "/kontak", permanent: true }];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
      },
    ],
  },
};

export default nextConfig;