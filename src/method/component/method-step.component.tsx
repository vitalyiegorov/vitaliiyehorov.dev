import type { ReactNode } from 'react';

import { FleetSlot } from '@/fleet/component/fleet-slot.component';

interface Props {
    readonly scene: string;
    readonly label: string;
    readonly title: string;
    readonly children: ReactNode;
}

export function MethodStep({ scene, label, title, children }: Props) {
    return (
        <li data-fleet={scene} className={`world world-${scene}`}>
            <div translate="no" className="pane pane-back">
                <h3 className="poster">{title}</h3>
            </div>
            <div className="pane pane-front" data-title={title}>
                <FleetSlot scene={scene} />
                <div className="world-copy">
                    <p className="kind">{label}</p>
                    <p className="lead">{children}</p>
                </div>
            </div>
        </li>
    );
}
