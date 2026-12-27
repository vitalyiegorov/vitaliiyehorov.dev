import { NextResponse } from 'next/server';

import type { NextRequest } from 'next/server';

import { worlds } from '@/world/constant/worlds.constant';

function wantsMarkdown(accept: string): boolean {
    return accept.split(',').some(range => {
        const [type, ...params] = range.split(';').map(part => part.trim().toLowerCase());
        return type === 'text/markdown' && !params.some(param => /^q=0(?:\.0*)?$/u.test(param));
    });
}

export function proxy(request: NextRequest): NextResponse {
    const world = worlds[Math.floor(Math.random() * worlds.length)] ?? 'flight';
    const target = wantsMarkdown(request.headers.get('accept') ?? '') ? 'index.md' : world;
    return NextResponse.rewrite(new URL(`/${target}`, request.url));
}

export const config = { matcher: '/' };
