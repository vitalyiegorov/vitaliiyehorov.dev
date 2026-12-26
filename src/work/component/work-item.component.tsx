import type { ReactNode } from 'react';

import { FleetSlot } from '@/fleet/component/fleet-slot.component';

interface Props {
    readonly scene: string;
    readonly title: string;
    readonly kind: string;
    readonly links: ReactNode;
    readonly children: ReactNode;
}

export function WorkItem({ scene, title, kind, links, children }: Props) {
    return (
        <li id={scene} data-fleet={scene} className={`world world-${scene}`}>
            <div className="pane pane-back">
                <h3 translate="no" className="poster">
                    {title}
                </h3>
            </div>
            <div className="pane pane-front" data-title={title}>
                <FleetSlot scene={scene} />
                <div className="world-copy">
                    <p className="kind">{kind}</p>
                    <p className="lead">{children}</p>
                    <ul className="pills">{links}</ul>
                </div>
            </div>
        </li>
    );
}
