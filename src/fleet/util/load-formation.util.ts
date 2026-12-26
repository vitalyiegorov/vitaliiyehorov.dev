import { readFormation } from './read-formation.util';

import type { Formation } from '../type/formation.type';

export const loadFormation = async (file: string, signal: AbortSignal): Promise<Formation> => {
    const response = await fetch(`/fleet/${file}.bin`, { signal });
    if (!response.ok || !response.body) {
        throw new Error(`fleet ${file}: ${response.status}`);
    }

    return readFormation(await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
};
