import { getNavigationMenus, getMetafieldValue } from '@/lib/cosmic';

export const metadata = {
  title: 'Navigation Menus',
  description: 'View all navigation menus',
};

export default async function NavigationMenusPage() {
  const menus = await getNavigationMenus();

  return (
    <div className="py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-serif text-gold-400 glow-text mb-4">
            ✦ Navigation Menus ✦
          </h1>
          <p className="text-xl text-cosmic-200">All configured menus</p>
        </div>

        {menus.length > 0 ? (
          <div className="space-y-6">
            {menus.map((menu) => {
              const location = getMetafieldValue(menu.metadata?.menu_location);
              const items = menu.metadata?.menu_items || [];
              return (
                <div key={menu.id} className="cosmic-card rounded-lg p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h2 className="text-2xl font-serif text-gold-400">{menu.title}</h2>
                      {menu.metadata?.menu_name && (
                        <p className="text-cosmic-200">{menu.metadata.menu_name}</p>
                      )}
                    </div>
                    {location && (
                      <span className="px-3 py-1 bg-cosmic-700 text-cosmic-100 text-xs rounded-full uppercase">
                        {location}
                      </span>
                    )}
                  </div>

                  {items.length > 0 && (
                    <div className="mt-4">
                      <h3 className="text-cosmic-300 text-sm uppercase tracking-wider mb-2">Menu Items</h3>
                      <ul className="space-y-2">
                        {items.map((item, idx) => (
                          <li key={idx} className="flex items-center gap-3 text-cosmic-100">
                            <span className="text-cosmic-400">→</span>
                            <span className="font-medium">{item.label}</span>
                            <span className="text-cosmic-300 text-sm font-mono">{item.url}</span>
                            {item.external && (
                              <span className="text-xs text-gold-400">(external)</span>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-cosmic-300 text-xl">No navigation menus configured.</p>
          </div>
        )}
      </div>
    </div>
  );
}