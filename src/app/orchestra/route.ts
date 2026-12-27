import { serveWorld } from '@/world/util/serve-world.util';

export function GET(): Response {
    return serveWorld('orchestra');
}
