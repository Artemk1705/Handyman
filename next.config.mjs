
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'handyman-99bnl8.amplify.app',
          },
        ],
        destination: 'https://hrtisevremodel.com/:path*',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'www.hrtisevremodel.com',
          },
        ],
        destination: 'https://hrtisevremodel.com/:path*',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'hritsevremodel.com',
          },
        ],
        destination: 'https://hrtisevremodel.com/:path*',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'www.hritsevremodel.com',
          },
        ],
        destination: 'https://hrtisevremodel.com/:path*',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
