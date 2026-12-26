import Image from 'next/image';

interface Props {
    readonly scene: string;
}

export function FleetSlot({ scene }: Props) {
    return (
        <div data-fleet-slot className="slot" aria-hidden="true">
            <Image className="slot-still" src={`/fleet/${scene}.avif`} alt="" fill unoptimized preload={scene === 'hand'} />
        </div>
    );
}
