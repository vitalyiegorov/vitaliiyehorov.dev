import type { FleetScene } from './fleet-scene.type';

export interface FleetStop {
    readonly name: string;
    readonly scene: FleetScene;
    readonly section: HTMLElement;
    readonly slot: HTMLElement;
    readonly copy: HTMLElement;
}
