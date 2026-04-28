import { getAllPages } from '@/lib/cosmic';
import PageGrid from '@/components/PageGrid';

export const metadata = {
  title: 'All Pages',
  description: 'Browse all pages',
};

export default async function PagesIndex() {
  const pages = await getAllPages();

  return (
    <div className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-serif text-gold-400 glow-text mb-4">
            ✦ All Pages ✦
          </h1>
          <p className="text-xl text-cosmic-200">
            Explore our collection of celestial content
          </p>
        </div>

        {pages.length > 0 ? (
          <PageGrid pages={pages} />
        ) : (
          <div className="text-center py-16">
            <p className="text-cosmic-300 text-xl">No pages available yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}