import type { NextConfig } from "next";

// Test comment to trigger remote push and verify connections
const isGithubActions = process.env.GITHUB_ACTIONS === 'true';

// Clerk's Frontend API host is base64-encoded in the publishable key, so the
// CSP follows the key: dev (*.clerk.accounts.dev) today, clerk.<your-domain>
// once production keys are set in Vercel. No manual CSP edit needed then.
function clerkHost(): string {
  const key = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY || '';
  try {
    const host = Buffer.from(key.split('_')[2] || '', 'base64').toString().replace(/\$$/, '');
    if (/^[a-z0-9.-]+$/i.test(host)) return `https://${host}`;
  } catch {}
  return 'https://*.clerk.accounts.dev';
}

const clerk = clerkHost();
const supabase = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, '') || 'https://*.supabase.co';
const isDev = process.env.NODE_ENV !== 'production';

// ponytail: 'unsafe-inline' scripts because Next's inline bootstrap needs it
// without per-request nonces (nonces force every page dynamic). Upgrade path:
// nonce in proxy.ts + 'strict-dynamic'. External script hosts are still locked.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''} ${clerk} https://challenges.cloudflare.com https://va.vercel-scripts.com`,
  // GrapesJS (report builder) pulls its icon font from cdnjs.
  "style-src 'self' 'unsafe-inline' https://cdnjs.cloudflare.com",
  "font-src 'self' data: https://cdnjs.cloudflare.com",
  "img-src 'self' data: blob: https:",
  "media-src 'self' blob:",
  `connect-src 'self' ${clerk} https://clerk-telemetry.com ${supabase} ${supabase.replace('https://', 'wss://')} https://www.googleapis.com https://va.vercel-scripts.com`,
  // Drive / storage previews of certificates and resumes, Clerk's captcha.
  "frame-src 'self' blob: data: https:",
  "worker-src 'self' blob:",
  "manifest-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'none'",
].join('; ');

const nextConfig: NextConfig = {
  trailingSlash: true,
  basePath: isGithubActions ? '/FrontendProject' : '',
  images: {
    unoptimized: true,
  },
  experimental: {
    serverActions: {
      bodySizeLimit: '10mb',
    },
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
          { key: 'Content-Security-Policy', value: csp },
          // Keeps Google sign-in popups working while isolating the window.
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin-allow-popups' },
        ],
      },
      {
        // Vercel serves static pages with `Access-Control-Allow-Origin: *`.
        // Pin it to our own origin everywhere except the extension API, which
        // is bearer-token only (no cookies) and must answer the extension.
        source: '/((?!api/extension/).*)',
        headers: [{ key: 'Access-Control-Allow-Origin', value: 'https://club-crumbs.vercel.app' }],
      },
    ];
  },
};

export default nextConfig;
