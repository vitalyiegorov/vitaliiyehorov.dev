import Link from 'next/link';

import type { Metadata } from 'next';

import { FleetSlot } from '@/fleet/component/fleet-slot.component';
import { FleetStage } from '@/fleet/component/fleet-stage.component';

export const metadata: Metadata = {
    title: 'Page not found · Vitalii Yehorov',
    description: 'There is no page at this address. Head back to the home page of Vitalii Yehorov, Engineering Manager in Vienna.',
    alternates: { canonical: null },
    robots: { index: false, follow: true }
};

export default function NotFound() {
    return (
        <main id="main" className="fleet-page">
            <FleetStage />
            <section id="top" data-fleet="fan" aria-labelledby="lost-title" className="world world-lost">
                <div className="pane pane-back">
                    <h1 id="lost-title" className="poster">
                        Not built
                    </h1>
                </div>
                <div className="pane pane-front">
                    <FleetSlot scene="fan" />
                    <div className="world-copy">
                        <p className="lead">There is no page at this address. The link may be old, or the page never existed.</p>
                        <ul className="pills">
                            <li>
                                <Link className="pill pill-solid" href="/">
                                    Go to the home page
                                </Link>
                            </li>
                            <li>
                                <Link className="pill pill-quiet" href="/#work">
                                    See the work
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </section>
        </main>
    );
}
