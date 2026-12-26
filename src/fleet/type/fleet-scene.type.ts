export interface FleetScene {
    readonly half: readonly [number, number];
    readonly pitch: number;
    readonly yaw: number;
    readonly swing: number;
    readonly gloss: readonly [shine: number, metal: number, rim: number];
    readonly sky: string;
    readonly ground: string;
    readonly key: string;
    readonly palette: readonly [string, string, string, string, string, string, string, string];
    readonly lit?: string;
    readonly floor?: number;
    readonly flight?: number;
    readonly pin?: readonly [arriving: boolean, leaving: boolean];
}
