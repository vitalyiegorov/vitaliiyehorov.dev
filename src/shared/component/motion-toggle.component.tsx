'use client';

import { useState } from 'react';

export function MotionToggle() {
    const [paused, setPaused] = useState(false);

    const toggle = (): void => {
        const next = !paused;
        setPaused(next);
        document.documentElement.dataset.motion = next ? 'paused' : 'running';
    };

    return (
        <button type="button" className="motion-toggle" aria-pressed={paused} aria-label="Pause motion" onClick={toggle}>
            <svg viewBox="0 0 12 12" aria-hidden="true">
                <path d={paused ? 'M3 1.5 10.5 6 3 10.5Z' : 'M2.5 1.5h2.4v9H2.5zM7.1 1.5h2.4v9H7.1z'} fill="currentColor" />
            </svg>
        </button>
    );
}
