import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';

import { site } from '@/site/constant/site.constant';
import { displayFont } from '@/site/font/display.font';

import './globals.css';

export const metadata: Metadata = {
    metadataBase: new URL(site.url),
    title: site.title,
    description: site.description
};

export const viewport: Viewport = {
    width: 'device-width',
    initialScale: 1,
    colorScheme: 'light',
    viewportFit: 'cover'
};

interface Props {
    readonly children: ReactNode;
}

export default function RootLayout({ children }: Props) {
    return (
        <html lang="en" className={displayFont.variable}>
            <body>{children}</body>
        </html>
    );
}
