/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'tres-caminos.com',
        pathname: '/picts/**',
      },
      {
        protocol: 'https',
        hostname: 'tres-caminos.com',
        pathname: '/header-icons/**',
      },
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
