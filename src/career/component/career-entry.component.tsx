import type { ReactNode } from 'react';

interface Props {
    readonly years: string;
    readonly title: string;
    readonly company: string;
    readonly children: ReactNode;
}

export function CareerEntry({ years, title, company, children }: Props) {
    return (
        <li className="career-entry">
            <p>{years}</p>
            <div>
                <h3 className="career-title">{title}</h3>
                <p>{company}</p>
                <p>{children}</p>
            </div>
        </li>
    );
}
