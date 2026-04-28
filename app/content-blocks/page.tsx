import { getAllContentBlocks } from '@/lib/cosmic';
import { getMetafieldValue } from '@/lib/cosmic';
import Link from 'next/link';

export const metadata = {
  title: 'Content Blocks',
  description: 'Reusable content blocks',
};

export default async function ContentBlocksPage() {
  const blocks = await getAllContentBlocks();

  return (
    <div className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-serif text-gold-400 glow-text mb-4">
            ✦ Content Blocks ✦
          </h1>
          <p className="text-xl text-cosmic-200">
            Reusable content components
          </p>
        </div>

        {blocks.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blocks.map((block) => {
              const blockType = getMetafieldValue(block.metadata?.block_type);
              return (
                <Link
                  key={block.id}
                  href={`/content-blocks/${block.slug}`}
                  className="cosmic-card rounded-lg overflow-hidden block"
                >
                  {block.metadata?.image && (
                    <div className="h-48 overflow-hidden">
                      <img
                        src={`${block.metadata.image.imgix_url}?w=800&h=400&fit=crop&auto=format,compress`}
                        alt={block.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    {blockType && (
                      <span className="inline-block px-3 py-1 bg-cosmic-700 text-cosmic-100 text-xs rounded-full mb-3 uppercase tracking-wider">
                        {blockType}
                      </span>
                    )}
                    <h3 className="text-2xl font-serif text-gold-400 mb-2">{block.title}</h3>
                    {block.metadata?.heading && (
                      <p className="text-cosmic-100 mb-2">{block.metadata.heading}</p>
                    )}
                    {block.metadata?.subheading && (
                      <p className="text-cosmic-300 text-sm">{block.metadata.subheading}</p>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-cosmic-300 text-xl">No content blocks available.</p>
          </div>
        )}
      </div>
    </div>
  );
}