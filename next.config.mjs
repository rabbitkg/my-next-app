/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  // https://plus.unsplash.com/premium_photo-1774271492663-a7d50adbed56
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'plus.unsplash.com',
        port: '',
        pathname: '**',
        search: '',
      },
      // https://i.ibb.co.com/GfDp2Pww/x.jpg
      {
        protocol: 'https',
        hostname: 'i.ibb.co.com',
        port: '',
        pathname: '/GfDp2Pww/**',
        search: '',
      },
    ],
  },
};

export default nextConfig;
