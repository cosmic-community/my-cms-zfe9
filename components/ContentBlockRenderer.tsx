import { ContentBlock } from '@/types';
import { getMetafieldValue } from '@/lib/cosmic';

export default function ContentBlockRenderer({ block }: { block: ContentBlock }) {
  const blockType = getMetafieldValue(block.metadata?.block_type).toLowerCase();
  const heading = block.metadata?.heading;
  const subheading = block.metadata?.subheading;
  const content = block.metadata?.content;
  const image = block.metadata?.image;
  const buttonText = block.metadata?.button_text;
  const buttonLink = block.metadata?.button_link;

  // Hero block
  if (blockType === 'hero') {
    return (
      <section className="relative py-24 px-4 overflow-hidden">
        {image && (
          <div className="absolute inset-0">
            <img
              src={`${image.imgix_url}?w=2400&h=1200&fit=crop&auto=format,compress`}
              alt={heading || block.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-midnight-950/70" />
          </div>
        )}
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          {heading && (
            <h2 className="text-4xl md:text-6xl font-serif text-gold-400 glow-text mb-4">
              {heading}
            </h2>
          )}
          {subheading && (
            <p className="text-xl md:text-2xl text-cosmic-100 mb-6">{subheading}</p>
          )}
          {content && (
            <div
              className="prose prose-cosmic mx-auto mb-6"
              dangerouslySetInnerHTML={{ __html: content }}
            />
          )}
          {buttonText && buttonLink && (
            <a href={buttonLink} className="cosmic-button px-8 py-3 rounded-full text-white font-semibold inline-block">
              {buttonText}
            </a>
          )}
        </div>
      </section>
    );
  }

  // CTA block
  if (blockType === 'cta') {
    return (
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto cosmic-card rounded-2xl p-12 text-center">
          {heading && (
            <h2 className="text-4xl md:text-5xl font-serif text-gold-400 mb-4">{heading}</h2>
          )}
          {subheading && (
            <p className="text-xl text-cosmic-100 mb-6">{subheading}</p>
          )}
          {content && (
            <div
              className="prose prose-cosmic mx-auto mb-6"
              dangerouslySetInnerHTML={{ __html: content }}
            />
          )}
          {buttonText && buttonLink && (
            <a href={buttonLink} className="cosmic-button px-8 py-3 rounded-full text-white font-semibold inline-block">
              {buttonText}
            </a>
          )}
        </div>
      </section>
    );
  }

  // Feature block
  if (blockType === 'feature') {
    return (
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {image && (
              <div className="order-2 md:order-1">
                <img
                  src={`${image.imgix_url}?w=1200&h=900&fit=crop&auto=format,compress`}
                  alt={heading || block.title}
                  className="w-full rounded-lg"
                />
              </div>
            )}
            <div className={image ? 'order-1 md:order-2' : ''}>
              {heading && (
                <h2 className="text-4xl font-serif text-gold-400 mb-4">{heading}</h2>
              )}
              {subheading && (
                <p className="text-xl text-cosmic-200 mb-4">{subheading}</p>
              )}
              {content && (
                <div
                  className="prose prose-cosmic mb-6"
                  dangerouslySetInnerHTML={{ __html: content }}
                />
              )}
              {buttonText && buttonLink && (
                <a href={buttonLink} className="cosmic-button px-6 py-2 rounded-full text-white font-semibold inline-block">
                  {buttonText}
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Testimonial block
  if (blockType === 'testimonial') {
    return (
      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto cosmic-card rounded-2xl p-12 text-center">
          <div className="text-5xl text-gold-400 mb-4">"</div>
          {content && (
            <div
              className="prose prose-cosmic mx-auto text-xl italic mb-6"
              dangerouslySetInnerHTML={{ __html: content }}
            />
          )}
          {heading && (
            <p className="text-gold-400 font-serif text-xl">— {heading}</p>
          )}
          {subheading && (
            <p className="text-cosmic-300 text-sm mt-1">{subheading}</p>
          )}
        </div>
      </section>
    );
  }

  // Image block
  if (blockType === 'image' && image) {
    return (
      <section className="py-12 px-4">
        <div className="max-w-5xl mx-auto">
          <img
            src={`${image.imgix_url}?w=2000&h=1000&fit=crop&auto=format,compress`}
            alt={heading || block.title}
            className="w-full rounded-lg"
          />
          {heading && (
            <p className="text-center text-cosmic-300 mt-3 italic">{heading}</p>
          )}
        </div>
      </section>
    );
  }

  // Default/text block
  return (
    <section className="py-12 px-4">
      <div className="max-w-4xl mx-auto cosmic-card rounded-lg p-8">
        {heading && (
          <h2 className="text-3xl font-serif text-gold-400 mb-3">{heading}</h2>
        )}
        {subheading && (
          <p className="text-xl text-cosmic-200 mb-4">{subheading}</p>
        )}
        {image && (
          <img
            src={`${image.imgix_url}?w=1600&h=800&fit=crop&auto=format,compress`}
            alt={heading || block.title}
            className="w-full rounded-lg mb-6"
          />
        )}
        {content && (
          <div
            className="prose prose-cosmic max-w-none"
            dangerouslySetInnerHTML={{ __html: content }}
          />
        )}
        {buttonText && buttonLink && (
          <div className="mt-6">
            <a href={buttonLink} className="cosmic-button px-6 py-2 rounded-full text-white font-semibold inline-block">
              {buttonText}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}