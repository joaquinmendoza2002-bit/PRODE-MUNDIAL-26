/** @type {import('next').NextConfig} */
const nextConfig = {
  // Treat Prisma as an external package so Next.js doesn't try to bundle its
  // native binary — this is required for the Vercel build to succeed.
  experimental: {
    serverComponentsExternalPackages: ['@prisma/client', 'prisma'],
  },
}

export default nextConfig
