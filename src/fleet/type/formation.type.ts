import type { InterleavedBufferAttribute } from 'three';

export interface Formation {
    readonly place: InterleavedBufferAttribute;
    readonly kind: InterleavedBufferAttribute;
    readonly turn: InterleavedBufferAttribute;
    readonly look: InterleavedBufferAttribute;
}
