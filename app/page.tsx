import { getPageBySlug, getAllPages, getAllContentBlocks } from '@/lib/cosmic';
import HomeHero from '@/components/HomeHero';
import ContentBlockRenderer from '@/components/ContentBlockRenderer';
import PageGrid from '@/components/PageGrid';
import Link from 'next/link';

export default async function HomePage() {
  const [homePage, allPages, allBlocks] = await Promise.all([
    getPageBySlug('home'),
    getAllPages(),
    getAllContentBlocks(),
  ]);

  // If a home page exists in CMS, render it
  if (homePage) {
    const contentBlocks = homePage.metadata?.content_blocks || [];
    return (
      <div>
        <HomeHero page={homePage} />
        {homePage.metadata?.body_content && (
          <section className="py-16 px-4">
            <div className="max-w-4xl mx-auto">
              <div
                className="prose prose-cosmic prose-lg max-w-none"
                dangerouslySetInnerHTML={{ __html: homePage.metadata.body_content }}
              />
            </div>
          </section>
        )}
        {contentBlocks.length > 0 && (
          <section className="py-8">
            {contentBlocks.map((block) => (
              <ContentBlockRenderer key={block.id} block={block} />
            ))}
          </section>
        )}
      </div>
    );
  }

  // Default homepage when no 'home' page exists
  return (
    <div>
      <section className="relative py-32 px-4 text-center">
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="inline-block mb-6">
            <span className="text-6xl">✨</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-gold-400 glow-text mb-6">
            Welcome to the Cosmos
          </h1>
          <p className="text-xl md:text-2xl text-cosmic-100 mb-8 max-w-3xl mx-auto">
            Explore the mystical realms of astrology, celestial wisdom, and cosmic insights guided by the stars.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/pages" className="cosmic-button px-8 py-3 rounded-full text-white font-semibold inline-block">
              Explore Pages
            </Link>
            <Link href="/content-blocks" className="px-8 py-3 rounded-full border-2 border-cosmic-400 text-cosmic-200 hover:bg-cosmic-800 transition-colors inline-block">
              View Content Blocks
            </Link>
          </div>
        </div>
      </section>

      {allPages.length > 0 && (
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-serif text-center text-gold-400 mb-12 glow-text">
              ✦ Explore Our Pages ✦
            </h2>
            <PageGrid pages={allPages} />
          </div>
        </section>
      )}

      {allBlocks.length > 0 && (
        <section className="py-16 px-4 bg-midnight-950/50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-serif text-center text-gold-400 mb-12">
              Featured Content
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {allBlocks.slice(0, 6).map((block) => (
                <div key={block.id} className="cosmic-card p-6 rounded-lg">
                  <h3 className="text-2xl font-serif text-gold-400 mb-2">{block.title}</h3>
                  {block.metadata?.heading && (
                    <p className="text-cosmic-200 mb-2">{block.metadata.heading}</p>
                  )}
                  {block.metadata?.subheading && (
                    <p className="text-cosmic-300 text-sm">{block.metadata.subheading}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}