/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['images.unsplash.com'], // For placeholder images
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.supabase.co', // For Supabase storage
      },
    ],
  },
}

module.exports = nextConfig
