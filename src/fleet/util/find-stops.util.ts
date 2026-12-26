import { fleetScenes } from '../constant/fleet-scenes.constant';

import type { FleetStop } from '../type/fleet-stop.type';

export const findStops = (canvas: HTMLCanvasElement): FleetStop[] =>
    [...(canvas.parentElement?.querySelectorAll<HTMLElement>('[data-fleet]') ?? [])].flatMap(section => {
        const name = section.dataset.fleet ?? '';
        const scene = fleetScenes[name];
        const slot = section.querySelector<HTMLElement>('[data-fleet-slot]');
        const copy = section.querySelector<HTMLElement>('.world-copy');

        return scene && slot && copy ? [{ name, scene, section, slot, copy }] : [];
    });
