import type { Vector4 } from 'three';

const REACH = 0.5;

interface Frame {
    readonly delta: number;
    readonly unit: number;
    readonly middle: number;
    readonly center: number;
    readonly paused: boolean;
}

export const listenPointer = (signal: AbortSignal) => {
    const state = { x: 0, y: 0, near: 0, power: 0, wave: 0, waveX: 0, waveY: 0 };
    const tilt: [number, number] = [0, 0];
    window.addEventListener(
        'pointermove',
        event => {
            if (event.pointerType === 'mouse') {
                state.x = event.clientX;
                state.y = event.clientY;
                state.near = 1;
            }
        },
        { passive: true, signal }
    );
    document.documentElement.addEventListener(
        'pointerleave',
        () => {
            state.near = 0;
        },
        { signal }
    );
    window.addEventListener(
        'click',
        event => {
            state.waveX = event.clientX;
            state.waveY = event.clientY;
            state.wave = 0.001;
        },
        { passive: true, signal }
    );

    return {
        tilt,
        greet: (x: number, y: number): void => {
            state.waveX = x;
            state.waveY = y;
            state.wave = 0.001;
        },
        update: ({ delta, unit, middle, center, paused }: Frame, pointer: Vector4, wave: Vector4): void => {
            const near = paused ? 0 : state.near;
            const ease = 1 - Math.exp(-delta * 8);
            const x = (state.x - center) * unit;
            const y = (middle - state.y) * unit;
            state.power += (near - state.power) * ease;
            pointer.set(pointer.x + (x - pointer.x) * ease, pointer.y + (y - pointer.y) * ease, REACH, state.power);
            tilt[0] += ((state.x / window.innerWidth - 0.5) * 0.3 * near - tilt[0]) * ease * 0.5;
            tilt[1] += ((state.y / window.innerHeight - 0.5) * 0.18 * near - tilt[1]) * ease * 0.5;
            if (state.wave > 0) {
                state.wave = paused || state.wave > 3 ? 0 : state.wave + delta;
            }
            wave.set((state.waveX - center) * unit, (middle - state.waveY) * unit, REACH, state.wave);
        }
    };
};
