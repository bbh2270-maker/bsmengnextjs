import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Optimize production output & trailing slashes
  trailingSlash: false,
  poweredByHeader: false,
  compress: true,

  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.r2.cloudflarestorage.com',
      },
      {
        protocol: 'https',
        hostname: '**.r2.dev',
      },
      {
        protocol: 'https',
        hostname: 'cdn.bsmengg.com',
      },
      {
        protocol: 'https',
        hostname: '**.supabase.co',
      },
      {
        protocol: 'https',
        hostname: 'bsmengg.com',
      },
    ],
  },

  async rewrites() {
    return [
      {
        source: '/__l5e/:path*',
        destination: 'https://bsmeng.lovable.app/__l5e/:path*',
      },
    ];
  },

  async redirects() {
    return [
      // 1. Service Pages 301 Migration from Old WordPress
      {
        source: '/reinstatement-works',
        destination: '/reinstatement-hacking-work',
        permanent: true,
      },
      {
        source: '/reinstatement-work',
        destination: '/reinstatement-hacking-work',
        permanent: true,
      },
      {
        source: '/reinstatement',
        destination: '/reinstatement-hacking-work',
        permanent: true,
      },
      {
        source: '/commercial-reinstatement',
        destination: '/reinstatement-hacking-work',
        permanent: true,
      },
      {
        source: '/office-reinstatement',
        destination: '/reinstatement-hacking-work',
        permanent: true,
      },
      {
        source: '/hacking-work',
        destination: '/reinstatement-hacking-work',
        permanent: true,
      },
      {
        source: '/awning-works',
        destination: '/awning-work',
        permanent: true,
      },
      {
        source: '/awning',
        destination: '/awning-work',
        permanent: true,
      },
      {
        source: '/electrical-works',
        destination: '/electrical-work',
        permanent: true,
      },
      {
        source: '/ceiling-works',
        destination: '/ceiling-work',
        permanent: true,
      },
      {
        source: '/false-ceiling',
        destination: '/ceiling-work',
        permanent: true,
      },
      {
        source: '/plumbing-works',
        destination: '/plumbing-work',
        permanent: true,
      },
      {
        source: '/drywall-partition',
        destination: '/drywall-partition-work',
        permanent: true,
      },
      {
        source: '/drywall-works',
        destination: '/drywall-partition-work',
        permanent: true,
      },
      {
        source: '/painting-works',
        destination: '/painting-work',
        permanent: true,
      },
      {
        source: '/bus-duct-works',
        destination: '/bus-duct-work',
        permanent: true,
      },
      {
        source: '/bus-duct',
        destination: '/bus-duct-work',
        permanent: true,
      },
      {
        source: '/waterproofing-work',
        destination: '/waterproofing-works',
        permanent: true,
      },
      {
        source: '/waterproofing',
        destination: '/waterproofing-works',
        permanent: true,
      },
      {
        source: '/technical-manpower-supply',
        destination: '/manpower-supply',
        permanent: true,
      },
      {
        source: '/manpower',
        destination: '/manpower-supply',
        permanent: true,
      },

      // 2. Core Pages 301 Migration
      {
        source: '/contact',
        destination: '/contact-us',
        permanent: true,
      },
      {
        source: '/about-us',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/our-services',
        destination: '/services',
        permanent: true,
      },
      {
        source: '/our-projects',
        destination: '/projects',
        permanent: true,
      },
      {
        source: '/quote',
        destination: '/get-a-quote',
        permanent: true,
      },
      {
        source: '/request-quote',
        destination: '/get-a-quote',
        permanent: true,
      },
      {
        source: '/request-a-quote',
        destination: '/get-a-quote',
        permanent: true,
      },

      // 3. WordPress Legacy System URLs
      {
        source: '/feed',
        destination: '/',
        permanent: true,
      },
      {
        source: '/feed/:path*',
        destination: '/',
        permanent: true,
      },
      {
        source: '/rss',
        destination: '/',
        permanent: true,
      },
      {
        source: '/wp-login.php',
        destination: '/',
        permanent: true,
      },
      {
        source: '/category/:slug*',
        destination: '/services',
        permanent: true,
      },
      {
        source: '/tag/:slug*',
        destination: '/services',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
