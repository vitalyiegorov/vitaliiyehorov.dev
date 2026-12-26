import type { FleetStop } from './fleet-stop.type';

export interface FleetView {
    at: number;
    unit: number;
    middle: number;
    center: number;
    ratio: number;
    time: number;
    last: number;
    slow: number;
    stuck: number;
    rest: number;
    scroll: number;
    stacked: boolean;
    frame: number;
    worn: string;
    under: FleetStop;
    tinted: FleetStop | undefined;
    live: boolean;
    greeted: boolean;
}
