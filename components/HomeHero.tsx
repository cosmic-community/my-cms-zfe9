import { Page } from '@/types';

export default function HomeHero({ page }: { page: Page }) {
  const heroImage = page.metadata?.hero_image;
  const title = page.metadata?.page_title || page.title;
  const subtitle = page.metadata?.subtitle;

  return (
    <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
      {heroImage ? (
        <div className="absolute inset-0">
          <img
            src={`${heroImage.imgix_url}?w=2400&h=1400&fit=crop&auto=format,compress`}
            alt={title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-midnight-950/60 via-midnight-950/40 to-midnight-950" />
        </div>
      ) : (
        <div className="absolute inset-0 bg-cosmic-gradient" />
      )}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <div className="text-5xl mb-4">✨</div>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-gold-400 glow-text mb-6">
          {title}
        </h1>
        {subtitle && (
          <p className="text-xl md:text-2xl lg:text-3xl text-cosmic-100 max-w-3xl mx-auto">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}