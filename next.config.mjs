/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: '/jak-pracuji', destination: '/kontakt', permanent: true },
      { source: '/kalkulacka/web', destination: '/kontakt', permanent: true },
      {
        source: '/it-servis/:mesto(rozhovice|hrochuv-tynec|nove-mesto-nad-metuji)',
        destination: '/it-servis',
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'petrvurm.cz',
      },
      {
        protocol: 'https',
        hostname: 'upload.wikimedia.org',
        port: '',
        pathname: '/wikipedia/commons/**',
        search: '',
      },
    ],
  },
};

export default nextConfig;
