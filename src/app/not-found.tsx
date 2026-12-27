import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Page not found · Vitalii Yehorov',
    description: 'There is no page at this address. Head back to the home page of Vitalii Yehorov, Engineering Manager in Vienna.',
    robots: { index: false, follow: true }
};

export default function NotFound() {
    return (
        <main>
            <h1>Not here</h1>
            <p>There is no page at this address. The link may be old, or the page never existed.</p>
            <a href="/">Go to the home page</a>
        </main>
    );
}
