/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
  images: {
    minimumCacheTTL: 3600,
    remotePatterns: [
      // {
      //   protocol:"https",
      //   hostname:"**"
      // },
      {
        protocol: "https",
        hostname: "toplearn.com",
        pathname: "/img/course/**",
      },
    ],
  },
};

export default nextConfig;
