import { CareerEntry } from './career-entry.component';

import { FleetSlot } from '@/fleet/component/fleet-slot.component';

export function CareerSection() {
    return (
        <section id="career" data-fleet="career" aria-labelledby="career-title" className="world world-career">
            <div className="pane pane-back">
                <h2 translate="no" id="career-title" className="poster">
                    15+ years up
                </h2>
            </div>
            <div className="pane pane-front" data-title="15+ years up">
                <FleetSlot scene="career" />
                <ol className="world-copy career-list" reversed>
                    <CareerEntry years="2023 to now" title="Engineering Manager" company="ToolSense, Vienna">
                        Product engineering for a B2B asset operations platform.
                    </CareerEntry>
                    <CareerEntry years="2021 to 2023" title="CTO" company="OnTheWay, Nürnberg">
                        A logistics marketplace, from MVP to production.
                    </CareerEntry>
                    <CareerEntry years="2019 to 2021" title="VP of Engineering" company="Clearmove, Kyiv and London">
                        Built R&amp;D from zero to 20+ engineers.
                    </CareerEntry>
                    <CareerEntry years="2017 to 2019" title="CTO" company="Omnivalor, Kyiv and Stockholm">
                        Two teams, one e‑commerce SaaS.
                    </CareerEntry>
                    <CareerEntry years="2010 to 2017" title="Founder and CEO" company="SamsonOS, Kyiv">
                        40+ projects for startups, with 20+ engineers.
                    </CareerEntry>
                </ol>
            </div>
        </section>
    );
}
