import { Euler, MathUtils, Quaternion, Vector3 } from 'three';

import type { FleetStop } from '../type/fleet-stop.type';
import type { Matrix4, Vector4 } from 'three';

const STEPS = 5;
const STEP_TURN = 1.082;
const FIRST_TURN = -3.93;
const CLIMB = 0.354;

const euler = new Euler(0, 0, 0, 'XYZ');
const quaternion = new Quaternion();
const position = new Vector3();
const scale = new Vector3();

interface Placement {
    readonly matrix: Matrix4;
    readonly turn: Vector4;
    readonly unit: number;
    readonly middle: number;
    readonly center: number;
    readonly stacked: boolean;
    readonly tilt: readonly [number, number];
}

export const placeStop = (
    stop: FleetStop,
    { matrix, turn, unit, middle, center, stacked, tilt }: Placement
): { readonly size: number; readonly step: number } => {
    const { scene, section, slot } = stop;
    const rect = slot.getBoundingClientRect();
    const box = section.getBoundingClientRect();
    const height = window.innerHeight;
    const pane = slot.parentElement?.getBoundingClientRect().top ?? 0;
    const [arriving, leaving] = (stacked ? undefined : scene.pin) ?? [false, false];
    const held = (arriving && pane > 0) || (leaving && pane < 0) ? pane : 0;
    const travel = MathUtils.clamp((height - box.top) / (box.height + height), 0, 1) - 0.5;
    let yaw = scene.yaw + scene.swing * travel;
    let step = -1;
    if (scene.lit) {
        const dwell = MathUtils.clamp(travel / CLIMB + 0.5, 0, 0.999);
        step = Math.floor(dwell * STEPS);
        yaw = MathUtils.clamp(dwell * STEPS - 0.5, 0, STEPS - 1) * STEP_TURN + FIRST_TURN;
    }
    const size = Math.min(rect.width / 2 / scene.half[0], rect.height / 2 / scene.half[1]) * unit;
    euler.set(scene.pitch + tilt[1], yaw + tilt[0], 0);
    quaternion.setFromEuler(euler);
    position.set((rect.left + rect.width / 2 - center) * unit, (middle - rect.top + held - rect.height / 2) * unit, 0);
    matrix.compose(position, quaternion, scale.setScalar(size));
    turn.set(quaternion.x, quaternion.y, quaternion.z, quaternion.w);

    return { size, step };
};
