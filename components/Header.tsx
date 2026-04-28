import Link from 'next/link';
import { SiteSettings, NavigationMenu } from '@/types';

interface HeaderProps {
  settings: SiteSettings | null;
  navigation: NavigationMenu | null;
}

export default function Header({ settings, navigation }: HeaderProps) {
  const siteName = settings?.metadata?.site_name || 'Celestial CMS';
  const logo = settings?.metadata?.logo;
  const menuItems = navigation?.metadata?.menu_items || [];

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-midnight-950/80 border-b border-cosmic-800">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          {logo ? (
            <img
              src={`${logo.imgix_url}?w=120&h=80&fit=max&auto=format,compress`}
              alt={siteName}
              className="h-10 w-auto"
            />
          ) : (
            <span className="text-3xl">✨</span>
          )}
          <span className="text-2xl font-serif text-gold-400 hidden sm:inline">
            {siteName}
          </span>
        </Link>

        <nav className="flex items-center gap-1 md:gap-2">
          {menuItems.length > 0 ? (
            menuItems.map((item, idx) => (
              <a
                key={idx}
                href={item.url}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                className="px-3 py-2 text-cosmic-100 hover:text-gold-400 transition-colors text-sm md:text-base"
              >
                {item.label}
              </a>
            ))
          ) : (
            <>
              <Link href="/" className="px-3 py-2 text-cosmic-100 hover:text-gold-400 transition-colors">
                Home
              </Link>
              <Link href="/pages" className="px-3 py-2 text-cosmic-100 hover:text-gold-400 transition-colors">
                Pages
              </Link>
              <Link href="/content-blocks" className="px-3 py-2 text-cosmic-100 hover:text-gold-400 transition-colors">
                Blocks
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}