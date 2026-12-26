import { Color, MathUtils, PerspectiveCamera, Scene, Vector3, WebGLRenderer } from 'three';

import { clearCopy } from './clear-copy.util';
import { createBricks } from './create-bricks.util';
import { createShadow } from './create-shadow.util';
import { findPair } from './find-pair.util';
import { findStops } from './find-stops.util';
import { listenPointer } from './listen-pointer.util';
import { loadFormation } from './load-formation.util';
import { markStep } from './mark-step.util';
import { placeStop } from './place-stop.util';
import { veilTitle } from './veil-title.util';

import type { FleetScene } from '../type/fleet-scene.type';
import type { FleetStop } from '../type/fleet-stop.type';
import type { FleetView } from '../type/fleet-view.type';
import type { Formation } from '../type/formation.type';

const DISTANCE = 9;
const FIELD = 28;
const MAX_RATIO = 2;
const FLIGHT = 0.8;
const GLIDE = 9;
const REST = 1.5;
const BAR = 40;

interface Options {
    readonly onReady: () => void;
    readonly onLost: () => void;
}

const isPaused = (): boolean => document.documentElement.dataset.motion === 'paused';

export const startFleet = async (canvas: HTMLCanvasElement, signal: AbortSignal, { onReady, onLost }: Options): Promise<void> => {
    const stops = findStops(canvas);
    const first = stops[0];
    if (!first) {
        return;
    }
    const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setClearColor(0x000000, 0);
    const scene = new Scene();
    const camera = new PerspectiveCamera(FIELD, 1, 1, 30);
    camera.position.z = DISTANCE;
    const bricks = createBricks();
    scene.add(bricks.mesh);
    const { uniforms } = bricks;
    const formations = new Map<string, Formation>();
    const shadow = createShadow();
    scene.add(shadow.mesh);
    const pointer = listenPointer(signal);
    const halt = new AbortController();
    const mix = new Color();
    const shine = new Vector3();
    const view: FleetView = {
        at: 0,
        unit: 1,
        middle: 0,
        center: 0,
        ratio: Math.min(window.devicePixelRatio, MAX_RATIO),
        time: 0,
        last: 0,
        slow: 0,
        stuck: 0,
        rest: 0,
        scroll: 0,
        stacked: false,
        frame: 0,
        worn: '',
        under: first,
        tinted: undefined,
        live: false,
        greeted: false
    };

    const resize = (): void => {
        const width = canvas.clientWidth;
        const height = canvas.clientHeight;
        if (width === 0 || height === 0) {
            return;
        }
        view.stacked = getComputedStyle(first.slot).position === 'relative';
        view.rest = 0;
        renderer.setDrawingBufferSize(width, height, view.ratio);
        camera.aspect = width / height;
        const span = 2 * Math.tan((FIELD * Math.PI) / 360) * DISTANCE;
        view.unit = span / height;
        view.center = width / 2;
        view.middle = canvas.offsetTop + height / 2;
        camera.updateProjectionMatrix();
    };

    const readTarget = (): number => {
        const height = window.innerHeight;
        const start = view.stacked ? 0.94 : 0.8;
        let at = 0;
        view.under = first;
        for (const [index, stop] of stops.entries()) {
            const { top } = stop.section.getBoundingClientRect();
            if (top >= height) {
                break;
            }
            view.under = top <= BAR ? stop : view.under;
            at = index === 0 ? 0 : index - 1 + MathUtils.clamp((start - top / height) / 0.6, 0, 1);
        }

        return at;
    };

    const paint = (target: Color[], { palette, lit }: FleetScene, step: number, amount: number): void => {
        palette.forEach((value, index) => {
            const color = mix.set(index === step && lit ? lit : value);
            target[index]?.lerp(color, amount);
        });
    };

    const light = (from: FleetScene, to: FleetScene, amount: number): void => {
        uniforms.uSky.value.set(from.sky).lerp(mix.set(to.sky), amount);
        uniforms.uGround.value.set(from.ground).lerp(mix.set(to.ground), amount);
        uniforms.uKey.value.set(from.key).lerp(mix.set(to.key), amount).multiplyScalar(0.78);
        uniforms.uGloss.value.set(...from.gloss).lerp(shine.set(...to.gloss), amount);
    };

    const dress = (morph: number, from?: FleetStop, to?: FleetStop): void => {
        if (view.under !== view.tinted) {
            view.tinted = view.under;
            document.documentElement.style.backgroundColor = getComputedStyle(view.under.section).backgroundColor;
        }
        for (const stop of stops) {
            const amount = stop === from ? morph * 12 : (1 - morph) * 8;
            veilTitle(stop.section, stop === from || stop === to ? amount : 0);
        }
    };

    const draw = (delta: number): void => {
        const goal = readTarget();
        const glide = delta === 0 ? 1 : 1 - Math.exp(-delta * GLIDE);
        view.at = Math.abs(goal - view.at) > 1.4 ? goal - Math.sign(goal - view.at) * 0.9 : view.at + (goal - view.at) * glide;
        const index = Math.min(Math.floor(view.at + 0.0005), stops.length - 1);
        const [from, to] = findPair(stops, index, formations);
        const a = from && formations.get(from.name);
        const b = to && formations.get(to.name);
        if (!a || !b) {
            renderer.clear();
            dress(0);

            return;
        }
        const morph = from === to ? 0 : Math.max(view.at - index, 0);
        const fresh = view.worn !== `${from.name}>${to.name}`;
        if (fresh) {
            view.worn = `${from.name}>${to.name}`;
            bricks.wear(a, b);
        }
        const shared = { ...view, tilt: pointer.tilt };
        const start = placeStop(from, { ...shared, matrix: uniforms.uPlaceA.value, turn: uniforms.uTurnA.value });
        const end = placeStop(to, { ...shared, matrix: uniforms.uPlaceB.value, turn: uniforms.uTurnB.value });
        uniforms.uSizeA.value = start.size;
        uniforms.uSizeB.value = end.size;
        clearCopy(from, view, uniforms.uCopyA.value);
        clearCopy(to, view, uniforms.uCopyB.value);
        paint(uniforms.uPaletteA.value, from.scene, start.step, fresh ? 1 : 0.14);
        paint(uniforms.uPaletteB.value, to.scene, end.step, fresh ? 1 : 0.14);
        light(from.scene, to.scene, morph);
        uniforms.uMorph.value = morph;
        uniforms.uLift.value = to.scene.flight ?? FLIGHT;
        uniforms.uTime.value = view.time;
        const leaving = morph < 0.5;
        shadow.cast(
            leaving ? from.scene : to.scene,
            leaving ? uniforms.uPlaceA.value : uniforms.uPlaceB.value,
            Math.max(leaving ? 1 - morph * 4 : morph * 4 - 3, 0)
        );
        pointer.update({ ...view, delta, paused: isPaused() }, uniforms.uPointer.value, uniforms.uWave.value);
        dress(morph, from, to);
        markStep(from.section, start.step);
        markStep(to.section, end.step);
        renderer.render(scene, camera);
        if (!view.greeted) {
            view.greeted = true;
            const { left, top, width, height } = from.slot.getBoundingClientRect();
            pointer.greet(left + width / 2, top + height * 0.14);
        }
    };

    const lose = (): void => {
        halt.abort();
        onLost();
    };

    const pace = (delta: number): void => {
        view.slow = delta > 0.036 ? view.slow + 1 : Math.max(0, view.slow - 2);
        view.stuck = delta >= 0.05 ? view.stuck + 1 : Math.max(0, view.stuck - 3);
        if (view.stuck > 70) {
            lose();
        } else if (view.slow > 40 && view.ratio > 1) {
            view.ratio = Math.max(1, view.ratio * 0.7);
            view.slow = 0;
            resize();
        }
    };

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    const tick = (now: number): void => {
        view.frame = 0;
        if (calm.matches) {
            return;
        }
        const delta = Math.min(Math.max((now - view.last) / 1000, 0.001), 0.05);
        view.last = now;
        const resting = isPaused() && window.scrollY === view.scroll;
        view.rest = resting ? view.rest + delta : 0;
        view.scroll = window.scrollY;
        view.time += isPaused() ? 0 : delta;
        pace(delta);
        if (view.live && view.rest < REST) {
            view.frame = requestAnimationFrame(tick);
            draw(delta);
        }
    };
    const run = (): void => {
        cancelAnimationFrame(view.frame);
        view.rest = 0;
        if (view.live && !document.hidden) {
            view.last = performance.now();
            view.frame = requestAnimationFrame(tick);
        }
    };

    const wake = (): void => {
        if (view.frame === 0) {
            run();
        }
    };
    const toggled = new MutationObserver(wake);
    toggled.observe(document.documentElement, { attributeFilter: ['data-motion'] });
    window.addEventListener('scroll', wake, { passive: true, signal });

    halt.signal.addEventListener('abort', () => {
        view.live = false;
        cancelAnimationFrame(view.frame);
    });
    signal.addEventListener('abort', () => {
        halt.abort();
        toggled.disconnect();
        for (const { section } of stops) {
            delete section.dataset.built;
            delete section.dataset.step;
            section.style.removeProperty('--fly');
        }
        document.documentElement.style.removeProperty('background-color');
        sizes.disconnect();
        bricks.dispose(formations.values());
        shadow.dispose();
        renderer.dispose();
    });
    canvas.addEventListener('webglcontextlost', lose, { signal });
    document.addEventListener('visibilitychange', run, { signal });
    const sizes = new ResizeObserver(() => {
        resize();
        if (view.live) {
            draw(0);
        }
    });
    sizes.observe(canvas);
    resize();
    view.at = readTarget();

    const open = async (): Promise<void> => {
        await renderer.compileAsync(scene, camera);
        halt.signal.throwIfAborted();
        view.live = true;
        draw(0);
        onReady();
        run();
    };
    const waiting = new Set(stops);
    let opening: Promise<void> | undefined;
    const loadNext = async (): Promise<void> => {
        const at = readTarget();
        const [next] = [...waiting].toSorted((x, y) => Math.abs(stops.indexOf(x) - at) - Math.abs(stops.indexOf(y) - at));
        if (!next) {
            return;
        }
        waiting.delete(next);
        const formation = await loadFormation(next.name, halt.signal).catch(() => undefined);
        halt.signal.throwIfAborted();
        if (!formation) {
            await loadNext();

            return;
        }
        formations.set(next.name, formation);
        opening ??= open();
        await opening;
        halt.signal.throwIfAborted();
        next.section.dataset.built = '';
        wake();
        await loadNext();
    };
    try {
        await Promise.all([loadNext(), loadNext()]);
        if (formations.size === 0) {
            throw new Error('fleet: no formation loaded');
        }
    } catch (error) {
        halt.abort();
        throw error;
    }
};
