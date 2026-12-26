import { ProjectIndex } from './project-index.component';

import { FleetSlot } from '@/fleet/component/fleet-slot.component';

export function HeroSection() {
    return (
        <section id="top" data-fleet="hand" aria-labelledby="hero-title" className="world world-hand">
            <div className="pane pane-back">
                <h1 translate="no" id="hero-title" className="poster hero-poster">
                    <span>Vitalii</span> <span>Yehorov</span>
                </h1>
            </div>
            <div className="pane pane-front">
                <FleetSlot scene="hand" />
                <div className="world-copy hero-copy">
                    <p className="lead">I lead engineers and a fleet of AI agents. Both ship to production.</p>
                    <p className="fine">
                        Engineering Manager at{' '}
                        <a className="text-link" href="https://toolsense.io">
                            ToolSense
                        </a>
                        , Vienna. 15+ years in software, ex‑founder, ex‑CTO.
                    </p>
                    <ul className="pills">
                        <li>
                            <a className="pill pill-solid" href="#work">
                                See the work
                            </a>
                        </li>
                        <li>
                            <a className="pill pill-quiet" href="#contact">
                                Say hello
                            </a>
                        </li>
                    </ul>
                </div>
                <ProjectIndex />
            </div>
        </section>
    );
}
