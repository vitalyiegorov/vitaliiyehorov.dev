import { site } from '@/site/constant/site.constant';

export function SiteFooter() {
    return (
        <footer className="site-footer">
            <p>Vienna, Austria</p>
            <p>
                © 2026 Vitalii Yehorov. Updated{' '}
                <time dateTime={site.updated}>
                    {new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
                        new Date(site.updated)
                    )}
                </time>
            </p>
            <a className="text-link" href="#top">
                Back to top
            </a>
        </footer>
    );
}
