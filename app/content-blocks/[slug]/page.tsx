// app/content-blocks/[slug]/page.tsx
import { cosmic, getMetafieldValue } from '@/lib/cosmic';
import { ContentBlock, hasStatus } from '@/types';
import { notFound } from 'next/navigation';
import ContentBlockRenderer from '@/components/ContentBlockRenderer';

async function getBlockBySlug(slug: string): Promise<ContentBlock | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'content-blocks', slug })
      .depth(1);
    return response.object as ContentBlock;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null;
    throw new Error('Failed to fetch content block');
  }
}

export default async function ContentBlockDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const block = await getBlockBySlug(slug);

  if (!block) {
    notFound();
  }

  const blockType = getMetafieldValue(block.metadata?.block_type);

  return (
    <div className="py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8">
          {blockType && (
            <span className="inline-block px-4 py-1 bg-cosmic-700 text-cosmic-100 text-sm rounded-full mb-4 uppercase tracking-wider">
              {blockType}
            </span>
          )}
          <h1 className="text-4xl md:text-5xl font-serif text-gold-400 glow-text mb-4">
            {block.title}
          </h1>
        </div>

        <div className="cosmic-card rounded-lg overflow-hidden">
          <ContentBlockRenderer block={block} />
        </div>
      </div>
    </div>
  );
}