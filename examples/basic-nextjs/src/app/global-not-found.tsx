import './globals.css';
import Link from 'next/link';
import type { Metadata } from 'next';

// There is no resolved site/locale for unmatched URLs. Site-specific 404 pages
// remain in the catch-all route; this document handles unmatched root routes.
export const metadata: Metadata = {
  title: 'Page Not Found',
  robots: { index: false, follow: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body>
        <main className="p-6">
          <h1>Page not found</h1>
          <p>This page does not exist.</p>
          <Link href="/">Go to the Home page</Link>
        </main>
      </body>
    </html>
  );
}
