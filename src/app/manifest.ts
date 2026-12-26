import type { MetadataRoute } from 'next';

import { site } from '@/site/constant/site.constant';

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: site.name,
        short_name: 'VY',
        description: site.description,
        id: '/',
        start_url: '/',
        scope: '/',
        lang: 'en',
        dir: 'ltr',
        display: 'browser',
        background_color: '#c8ef3c',
        theme_color: '#c8ef3c',
        icons: [
            { src: '/icon.svg', type: 'image/svg+xml', sizes: 'any' },
            { src: '/apple-icon.png', type: 'image/png', sizes: '180x180' }
        ]
    };
}
