import { SiteSettings, NavigationMenu } from '@/types';

interface FooterProps {
  settings: SiteSettings | null;
  navigation: NavigationMenu | null;
}

export default function Footer({ settings, navigation }: FooterProps) {
  const siteName = settings?.metadata?.site_name || 'Celestial CMS';
  const footerText = settings?.metadata?.footer_text;
  const socialLinks = settings?.metadata?.social_links;
  const menuItems = navigation?.metadata?.menu_items || [];
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t border-cosmic-800 bg-midnight-950/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-serif text-gold-400 mb-3">{siteName}</h3>
            {settings?.metadata?.tagline && (
              <p className="text-cosmic-200">{settings.metadata.tagline}</p>
            )}
          </div>

          {menuItems.length > 0 && (
            <div>
              <h4 className="text-gold-400 font-semibold mb-3 uppercase tracking-wider text-sm">
                Navigation
              </h4>
              <ul className="space-y-2">
                {menuItems.map((item, idx) => (
                  <li key={idx}>
                    <a
                      href={item.url}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      className="text-cosmic-200 hover:text-gold-400 transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {socialLinks && Object.keys(socialLinks).length > 0 && (
            <div>
              <h4 className="text-gold-400 font-semibold mb-3 uppercase tracking-wider text-sm">
                Connect
              </h4>
              <div className="flex flex-wrap gap-2">
                {Object.entries(socialLinks).map(([key, value]) => {
                  if (!value) return null;
                  return (
                    <a
                      key={key}
                      href={value}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1 bg-cosmic-800 hover:bg-cosmic-700 text-cosmic-100 rounded-full text-sm capitalize transition-colors"
                    >
                      {key}
                    </a>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <div className="pt-8 border-t border-cosmic-800 text-center text-cosmic-300 text-sm">
          {footerText ? (
            <p>{footerText}</p>
          ) : (
            <p>© {year} {siteName}. Guided by the stars.</p>
          )}
        </div>
      </div>
    </footer>
  );
}