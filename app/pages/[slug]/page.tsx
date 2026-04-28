// app/pages/[slug]/page.tsx
import { getPageBySlug } from '@/lib/cosmic';
import { notFound } from 'next/navigation';
import ContentBlockRenderer from '@/components/ContentBlockRenderer';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = await getPageBySlug(slug);
  if (!page) return { title: 'Page Not Found' };
  return {
    title: page.metadata?.seo_title || page.metadata?.page_title || page.title,
    description: page.metadata?.seo_description || '',
  };
}

export default async function PageDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = await getPageBySlug(slug);

  if (!page) {
    notFound();
  }

  const heroImage = page.metadata?.hero_image;
  const title = page.metadata?.page_title || page.title;
  const subtitle = page.metadata?.subtitle;
  const bodyContent = page.metadata?.body_content;
  const contentBlocks = page.metadata?.content_blocks || [];

  return (
    <article>
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        {heroImage && (
          <div className="absolute inset-0">
            <img
              src={`${heroImage.imgix_url}?w=2400&h=1200&fit=crop&auto=format,compress`}
              alt={title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-midnight-950/70 via-midnight-950/50 to-midnight-950" />
          </div>
        )}
        {!heroImage && (
          <div className="absolute inset-0 bg-cosmic-gradient" />
        )}
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-gold-400 glow-text mb-4">
            {title}
          </h1>
          {subtitle && (
            <p className="text-xl md:text-2xl text-cosmic-100 max-w-3xl mx-auto">
              {subtitle}
            </p>
          )}
        </div>
      </section>

      {/* Body Content */}
      {bodyContent && (
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <div
              className="prose prose-cosmic prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: bodyContent }}
            />
          </div>
        </section>
      )}

      {/* Content Blocks */}
      {contentBlocks.length > 0 && (
        <section>
          {contentBlocks.map((block) => (
            <ContentBlockRenderer key={block.id} block={block} />
          ))}
        </section>
      )}
    </article>
  );
}