/** @type {import('next').NextConfig} */

// Enforce required environment variables on startup
const requiredEnvs = [
    'NEXT_PUBLIC_SUPABASE_URL',
    'NEXT_PUBLIC_SUPABASE_ANON_KEY',
    'NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY',
    'CLERK_SECRET_KEY',
    'ZAPIER_API_KEY',
];

for (const env of requiredEnvs) {
    if (!process.env[env]) {
        console.warn(`[WARNING] Missing required environment variable: ${env}. The application might not work correctly.`);
    }
}

const nextConfig = {
    // Production image optimization
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'ewkjitsmwpdxwomjzqwn.supabase.co',
                pathname: '/storage/v1/object/public/**',
            },
        ],
    },

    // Enable Vercel Analytics via @vercel/analytics
    // (add import { Analytics } from '@vercel/analytics/react' in layout.tsx after installing)

    webpack: (config, { dev }) => {
        if (dev) {
            config.cache = false;
        }
        // Fix for blocknote ESM-only packages
        config.resolve.extensionAlias = {
            '.js': ['.ts', '.tsx', '.js', '.jsx'],
        };
        return config;
    },

    // Reduce noisy build warnings from blocknote and optimize large packages
    experimental: {
        serverComponentsExternalPackages: ['@blocknote/core', '@blocknote/react', '@blocknote/mantine'],
        optimizePackageImports: ['lucide-react', 'date-fns', 'framer-motion'],
    },
};

export default nextConfig;
