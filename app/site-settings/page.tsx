import { getSiteSettings } from '@/lib/cosmic';

export const metadata = {
  title: 'Site Settings',
  description: 'View site configuration',
};

export default async function SiteSettingsPage() {
  const settings = await getSiteSettings();

  if (!settings) {
    return (
      <div className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-serif text-gold-400 mb-4">No Settings Configured</h1>
          <p className="text-cosmic-200">Site settings have not been configured yet.</p>
        </div>
      </div>
    );
  }

  const meta = settings.metadata;

  return (
    <div className="py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-serif text-gold-400 glow-text mb-4">
            ✦ Site Settings ✦
          </h1>
          <p className="text-xl text-cosmic-200">Global site configuration</p>
        </div>

        <div className="cosmic-card rounded-lg p-8 space-y-6">
          {meta?.logo && (
            <div className="text-center">
              <img
                src={`${meta.logo.imgix_url}?w=400&h=200&fit=max&auto=format,compress`}
                alt="Site Logo"
                className="max-h-32 mx-auto"
              />
            </div>
          )}

          <div className="grid md:grid-cols-2 gap-6">
            {meta?.site_name && (
              <SettingItem label="Site Name" value={meta.site_name} />
            )}
            {meta?.tagline && (
              <SettingItem label="Tagline" value={meta.tagline} />
            )}
            {meta?.contact_email && (
              <SettingItem label="Contact Email" value={meta.contact_email} />
            )}
            {meta?.primary_brand_color && (
              <div>
                <h3 className="text-cosmic-300 text-sm uppercase tracking-wider mb-1">Brand Color</h3>
                <div className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-full border-2 border-cosmic-400"
                    style={{ backgroundColor: meta.primary_brand_color }}
                  />
                  <span className="text-cosmic-100 font-mono">{meta.primary_brand_color}</span>
                </div>
              </div>
            )}
          </div>

          {meta?.footer_text && (
            <div>
              <h3 className="text-cosmic-300 text-sm uppercase tracking-wider mb-2">Footer Text</h3>
              <p className="text-cosmic-100">{meta.footer_text}</p>
            </div>
          )}

          {meta?.social_links && Object.keys(meta.social_links).length > 0 && (
            <div>
              <h3 className="text-cosmic-300 text-sm uppercase tracking-wider mb-3">Social Links</h3>
              <div className="flex flex-wrap gap-3">
                {Object.entries(meta.social_links).map(([key, value]) => {
                  if (!value) return null;
                  return (
                    <a
                      key={key}
                      href={value}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-cosmic-700 hover:bg-cosmic-600 text-cosmic-100 rounded-full text-sm capitalize transition-colors"
                    >
                      {key}
                    </a>
                  );
                })}
              </div>
            </div>
          )}

          {meta?.default_hero_image && (
            <div>
              <h3 className="text-cosmic-300 text-sm uppercase tracking-wider mb-3">Default Hero Image</h3>
              <img
                src={`${meta.default_hero_image.imgix_url}?w=1200&h=600&fit=crop&auto=format,compress`}
                alt="Default Hero"
                className="w-full rounded-lg"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function SettingItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <h3 className="text-cosmic-300 text-sm uppercase tracking-wider mb-1">{label}</h3>
      <p className="text-cosmic-100">{value}</p>
    </div>
  );
}