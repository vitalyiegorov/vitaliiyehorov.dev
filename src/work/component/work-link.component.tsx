import type { ReactNode } from 'react';

import { ArrowIcon } from '@/shared/component/arrow-icon.component';

interface Props {
    readonly href: string;
    readonly label: string;
    readonly context?: string;
    readonly glyph?: ReactNode;
}

export function WorkLink({ href, label, context, glyph }: Props) {
    return (
        <li>
            <a
                className={`pill group ${glyph === undefined ? 'pill-quiet' : 'pill-solid'}`}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
            >
                {context === undefined ? null : <span className="sr-only">{context} </span>}
                {glyph}
                {label}
                {glyph === undefined ? <ArrowIcon className="link-arrow" /> : null}
            </a>
        </li>
    );
}
