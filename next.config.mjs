/** @type {import('next').NextConfig} */
const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
  {
    key: 'Content-Security-Policy-Report-Only',
    value: [
      "default-src 'self'",
      "img-src 'self' data: https:",
      "style-src 'self' 'unsafe-inline' https://cdn.voiceflow.com",
      "script-src 'self' 'unsafe-inline' https://cdn.voiceflow.com",
      "font-src 'self' data: https://cdn.voiceflow.com",
      "media-src 'self' blob: data: https://cdn.voiceflow.com",
      "frame-src https://cdn.voiceflow.com https://general-runtime.voiceflow.com",
      "connect-src 'self' https://vitals.vercel-insights.com https://general-runtime.voiceflow.com https://runtime-api.voiceflow.com https://cdn.voiceflow.com wss://general-runtime.voiceflow.com",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join('; '),
  },
]

const nextConfig = {
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders,
      },
      {
        source: '/images/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ]
  },
}

export default nextConfig
