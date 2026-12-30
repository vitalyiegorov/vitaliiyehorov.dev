import type { NextConfig } from 'next';

const securityHeaders = [
    { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
    { key: 'X-Content-Type-Options', value: 'nosniff' },
    { key: 'X-Frame-Options', value: 'DENY' },
    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
    { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()' }
];

const nextConfig: NextConfig = {
    cacheComponents: true,
    partialPrefetching: true,
    poweredByHeader: false,
    rewrites: async () => [
        {
            source: '/both/fonts/Tanker.woff2',
            destination:
                'https://cdn.fontshare.com/wf/ATKS7EHYU4PKFTXRA4UFAHPY7XS75QMY/OYTCFLQCR7FVKK7FIO7TCJPY4YG22I3S/GKSURDSYOFIC3Y6F5SMWSENDSAB2YMKC.woff2'
        }
    ],
    headers: async () => [
        { source: '/:path*', headers: securityHeaders },
        {
            source: '/:world(flight|globe|orchestra|railway|ship)/:file+',
            has: [{ type: 'query', key: 'v' }],
            headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }]
        },
        {
            source: '/',
            headers: [
                { key: 'Vary', value: 'Accept' },
                {
                    key: 'Link',
                    value: '</llms.txt>; rel="alternate"; type="text/plain", </index.md>; rel="alternate"; type="text/markdown"'
                }
            ]
        }
    ]
};

export default nextConfig;
