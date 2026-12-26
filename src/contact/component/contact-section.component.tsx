import { FleetSlot } from '@/fleet/component/fleet-slot.component';
import { ContactLinks } from '@/shared/component/contact-links.component';

export function ContactSection() {
    return (
        <section id="contact" data-fleet="hello" aria-labelledby="contact-title" className="world world-hand world-contact">
            <div className="pane pane-back">
                <h2 translate="no" id="contact-title" className="poster">
                    Say hello
                </h2>
            </div>
            <div className="pane pane-front" data-title="Say hello">
                <FleetSlot scene="hello" />
                <div className="world-copy">
                    <p className="lead">Building with AI agents, or leading a team that does? Write to me.</p>
                    <ContactLinks />
                </div>
            </div>
        </section>
    );
}
