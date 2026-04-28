import type { Metadata } from 'next';
import './globals.css';
import { getSiteSettings, getNavigationByLocation } from '@/lib/cosmic';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CosmicBadge from '@/components/CosmicBadge';

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return {
    title: settings?.metadata?.site_name || 'Celestial CMS',
    description: settings?.metadata?.tagline || 'Astrology Content Platform',
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [settings, headerNav, footerNav] = await Promise.all([
    getSiteSettings(),
    getNavigationByLocation('header'),
    getNavigationByLocation('footer'),
  ]);

  const bucketSlug = process.env.COSMIC_BUCKET_SLUG as string;

  return (
    <html lang="en">
      <head>
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>✨</text></svg>" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
        <script src="/dashboard-console-capture.js" />
      </head>
      <body>
        <div className="min-h-screen flex flex-col starry-bg">
          <Header settings={settings} navigation={headerNav} />
          <main className="flex-grow">{children}</main>
          <Footer settings={settings} navigation={footerNav} />
        </div>
        <CosmicBadge bucketSlug={bucketSlug} />
      </body>
    </html>
  );
}