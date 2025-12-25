/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [
      "res.cloudinary.com",
      "replicate.delivery",
      "pbxt.replicate.delivery",
    ],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.cloudinary.com",
      },
      {
        protocol: "https",
        hostname: "**.replicate.delivery",
      },
    ],
  },
};

module.exports = nextConfig;

