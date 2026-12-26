import { MotionToggle } from './motion-toggle.component';

export function SiteHeader() {
    return (
        <header>
            <div className="site-header">
                <a className="chip" href="/#top" aria-label="Vitalii Yehorov, back to top">
                    VY
                </a>
                <div className="chip chip-group">
                    <nav aria-label="Primary" className="flex">
                        <a href="/#work">Work</a>
                        <a href="/#method">Method</a>
                        <a href="/#contact">Contact</a>
                    </nav>
                    <MotionToggle />
                </div>
            </div>
        </header>
    );
}
