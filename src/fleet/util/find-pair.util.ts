import type { FleetStop } from '../type/fleet-stop.type';

export const findPair = (
    stops: readonly FleetStop[],
    index: number,
    ready: { readonly has: (name: string) => boolean }
): readonly [from: FleetStop | undefined, to: FleetStop | undefined] => {
    const [from, to] = [stops[index], stops[index + 1]].filter(stop => stop && ready.has(stop.name));

    return [from, to ?? from];
};
