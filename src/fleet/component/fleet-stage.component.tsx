'use client';

import { useEffect, useRef } from 'react';

import { keepPlace } from '../util/keep-place.util';
import { loadStills } from '../util/load-stills.util';
import { supportsWebgl } from '../util/supports-webgl.util';
import { whenIdle } from '../util/when-idle.util';

export function FleetStage() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const still = window.matchMedia('(prefers-reduced-motion: reduce)');
        const root = document.documentElement;
        if (!canvas) {
            return undefined;
        }
        let controller = new AbortController();
        let lost = false;
        const stop = async (): Promise<void> => {
            const current = controller;
            await loadStills();
            if (!current.signal.aborted) {
                current.abort();
                root.dataset.scene = 'off';
            }
        };
        const onLost = (): void => {
            lost = true;
            void stop();
        };
        const onReady = (): void => {
            root.dataset.scene = 'live';
        };
        const start = async (signal: AbortSignal): Promise<void> => {
            const { startFleet } = await import('../util/start-fleet.util');
            if (!signal.aborted) {
                await startFleet(canvas, signal, { onReady, onLost });
            }
        };
        const begin = (): void => {
            if (still.matches || lost || !supportsWebgl()) {
                void stop();

                return;
            }
            controller.abort();
            controller = new AbortController();
            const { signal } = controller;
            start(signal).catch(() => (signal.aborted ? undefined : stop()));
        };
        const cancelIdle = whenIdle(begin);
        still.addEventListener('change', begin);

        return () => {
            cancelIdle();
            still.removeEventListener('change', begin);
            controller.abort();
            delete root.dataset.scene;
        };
    }, []);

    useEffect(() => {
        const controller = new AbortController();
        const sections = canvasRef.current?.parentElement?.querySelectorAll<HTMLElement>('[data-fleet]') ?? [];
        keepPlace([...sections], controller.signal);

        return () => {
            controller.abort();
        };
    }, []);

    return <canvas ref={canvasRef} className="fleet-canvas" aria-hidden="true" />;
}
