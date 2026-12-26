import { ArrowIcon } from './arrow-icon.component';

import { site } from '@/site/constant/site.constant';

export function ContactLinks() {
    return (
        <ul className="pills">
            <li>
                <a className="pill pill-solid group" href={site.emailHref}>
                    {site.email}
                    <ArrowIcon className="link-arrow" />
                </a>
            </li>
            <li>
                <a className="pill pill-quiet group" href={site.linkedin} target="_blank" rel="noopener noreferrer me">
                    LinkedIn
                    <ArrowIcon className="link-arrow" />
                </a>
            </li>
            <li>
                <a className="pill pill-quiet group" href={site.x} target="_blank" rel="noopener noreferrer me">
                    X
                    <ArrowIcon className="link-arrow" />
                </a>
            </li>
            <li>
                <a className="pill pill-quiet group" href={site.github} target="_blank" rel="noopener noreferrer me">
                    GitHub
                    <ArrowIcon className="link-arrow" />
                </a>
            </li>
        </ul>
    );
}
