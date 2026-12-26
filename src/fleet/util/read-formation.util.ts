import { InstancedInterleavedBuffer, InterleavedBufferAttribute } from 'three';

import type { Formation } from '../type/formation.type';

const STRIDE = 16;

export const readFormation = (data: ArrayBuffer): Formation => {
    const words = new InstancedInterleavedBuffer(new Int16Array(data), STRIDE / 2);
    const bytes = new InstancedInterleavedBuffer(new Uint8Array(data), STRIDE);
    const signed = new InstancedInterleavedBuffer(new Int8Array(data), STRIDE);

    return {
        place: new InterleavedBufferAttribute(words, 3, 0, true),
        kind: new InterleavedBufferAttribute(bytes, 2, 6, true),
        turn: new InterleavedBufferAttribute(signed, 4, 8, true),
        look: new InterleavedBufferAttribute(bytes, 4, 12, true)
    };
};
