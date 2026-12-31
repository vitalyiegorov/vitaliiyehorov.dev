import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import type { World } from '@/world/type/world.type';

import { worldHead } from '@/world/constant/world-head.constant';
import { worldProjects } from '@/world/util/world-projects.util';
import { withWorldSupport } from '@/world/util/world-support.util';

const ownHead = /<title>[^<]*<\/title>|<meta name="description"[^>]*>|<meta property="og:[^>]*>|<link rel="icon"[^>]*>/gu;

export function serveWorld(world: World): Response {
    const page = readFileSync(join(process.cwd(), 'src/world/html', `${world}.html`), 'utf8');
    const html = withWorldSupport(page, world)
        .replaceAll(ownHead, '')
        .replace('<meta charset="utf-8">', head => `${head}\n<base href="/${world}/">${worldHead}`)
        .replace('</body>', end => `${worldProjects(world)}\n${end}`);
    return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}
