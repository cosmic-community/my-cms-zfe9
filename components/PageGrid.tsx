import Link from 'next/link';
import { Page } from '@/types';

export default function PageGrid({ pages }: { pages: Page[] }) {
  if (!pages || pages.length === 0) return null;

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {pages.map((page) => {
        const heroImage = page.metadata?.hero_image;
        const title = page.metadata?.page_title || page.title;
        const subtitle = page.metadata?.subtitle;

        return (
          <Link
            key={page.id}
            href={`/pages/${page.slug}`}
            className="cosmic-card rounded-lg overflow-hidden block group"
          >
            {heroImage ? (
              <div className="h-48 overflow-hidden">
                <img
                  src={`${heroImage.imgix_url}?w=800&h=400&fit=crop&auto=format,compress`}
                  alt={title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            ) : (
              <div className="h-48 bg-cosmic-gradient flex items-center justify-center">
                <span className="text-6xl">✨</span>
              </div>
            )}
            <div className="p-6">
              <h3 className="text-2xl font-serif text-gold-400 mb-2 group-hover:text-gold-500 transition-colors">
                {title}
              </h3>
              {subtitle && (
                <p className="text-cosmic-200 line-clamp-2">{subtitle}</p>
              )}
              <div className="mt-4 text-cosmic-300 text-sm group-hover:text-cosmic-100 transition-colors">
                Explore →
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}