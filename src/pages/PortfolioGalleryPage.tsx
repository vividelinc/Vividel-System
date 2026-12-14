import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, Images } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Lightbox } from '../components/gallery/Lightbox';
import { PortfolioGallery } from '../components/gallery/PortfolioGallery';
import { BOOKING_PATH } from '../data/siteContent';
import {
  coverFor,
  findCategoryBySlug,
  findSubcategoryBySlug,
  photosIn,
  photoSrcSet,
  portfolioSubcategories,
  slugify,
  type PortfolioItem
} from '../data/portfolio';
import { setPageMeta } from '../lib/pageMeta';

/** Full-page gallery for one sub-category: image hero, then every photo. */
export default function PortfolioGalleryPage() {
  const { category: categorySlug = '', sub: subSlug = '' } = useParams();
  const category = findCategoryBySlug(categorySlug);
  const sub = category ? findSubcategoryBySlug(category, subSlug) : undefined;
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  useEffect(() => {
    if (sub && category) {
      setPageMeta(`${sub} | Portfolio | Vividel Inc.`, `${sub} photography by Vividel Inc. Part of our ${category} work.`);
    }
  }, [sub, category]);

  if (!category || !sub) return <Navigate to="/portfolio" replace />;

  const photos = photosIn(sub);
  const cover = coverFor(sub);
  const backTo = `/portfolio?open=${slugify(category)}`;

  return (
    <div className="bg-navy">
      <Lightbox item={selectedItem} items={photos} onClose={() => setSelectedItem(null)} onSelect={setSelectedItem} />

      {/* Image hero */}
      <section className="relative flex min-h-[60vh] items-end overflow-hidden">
        {cover && (
          <img
            src={cover.image}
            srcSet={photoSrcSet(cover, { full: true })}
            sizes="100vw"
            alt=""
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/55 to-navy/10" />
        <div className="relative mx-auto w-full max-w-7xl px-4 pb-12 pt-32 sm:px-6 lg:px-8">
          <Link
            to={backTo}
            className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <ArrowLeft className="h-4 w-4" /> {category}
          </Link>
          <h1 className="mt-5 text-display text-white">{sub}</h1>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-turquoise px-3 py-1 text-sm font-semibold text-navy">
              <Images className="h-4 w-4" aria-hidden="true" /> {photos.length} photos
            </span>
            <Link to={BOOKING_PATH}>
              <Button variant="accent" size="md">
                Book Now
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Sibling folders */}
      <nav aria-label={`${category} folders`} className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <ul className="flex flex-wrap gap-2">
          {portfolioSubcategories[category].map((s) => {
            const active = s === sub;
            return (
              <li key={s}>
                <Link
                  to={`/portfolio/${slugify(category)}/${slugify(s)}`}
                  aria-current={active ? 'page' : undefined}
                  className={`inline-flex rounded-full px-4 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    active ? 'bg-accent text-accent-foreground' : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  {s}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Gallery */}
      <section className="px-2 pb-16 pt-6 sm:px-3">
        {photos.length > 0 ? (
          <div key={sub}>
            <PortfolioGallery items={photos} onSelect={setSelectedItem} />
          </div>
        ) : (
          <p className="py-20 text-center text-aqua-light">Photos for this folder are coming soon.</p>
        )}
      </section>
    </div>
  );
}
