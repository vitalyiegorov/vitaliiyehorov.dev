import type { FleetStop } from '../type/fleet-stop.type';
import type { Vector2 } from 'three';

const NOWHERE = -99;
const MARGIN = 28;

interface View {
    readonly unit: number;
    readonly middle: number;
    readonly stacked: boolean;
}

export const clearCopy = ({ section, copy }: FleetStop, { unit, middle, stacked }: View, band: Vector2): void => {
    if (!stacked) {
        band.set(NOWHERE, NOWHERE);

        return;
    }
    band.set(
        (middle - section.getBoundingClientRect().bottom - MARGIN) * unit,
        (middle - copy.getBoundingClientRect().top + MARGIN) * unit
    );
};
