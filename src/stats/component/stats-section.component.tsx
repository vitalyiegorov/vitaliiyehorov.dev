import { Stat } from './stat.component';

import { FleetSlot } from '@/fleet/component/fleet-slot.component';

export function StatsSection() {
    return (
        <section id="numbers" data-fleet="year" aria-labelledby="numbers-title" className="world world-year">
            <div className="pane pane-back">
                <h2 translate="no" id="numbers-title" className="poster">
                    One year
                </h2>
            </div>
            <div className="pane pane-front" data-title="One year">
                <FleetSlot scene="year" />
                <div className="world-copy">
                    <p className="lead">My GitHub year, day by day. Each brick is about six contributions.</p>
                    <dl className="stats">
                        <Stat value={41_327} label="contributions" />
                        <Stat value={2753} label="pull requests" />
                    </dl>
                    <p className="fine">12 months to 26 December 2026</p>
                </div>
            </div>
        </section>
    );
}
