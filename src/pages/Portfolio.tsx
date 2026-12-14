import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronDown, Folder, FolderOpen, Images } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { BOOKING_PATH, DISCOVERY_CALL_URL } from '../data/siteContent';
import {
  categoryBlurbs,
  coverFor,
  mainCategories,
  photosIn,
  photosInCategory,
  photoSrcSet,
  portfolioSubcategories,
  slugify,
  type PortfolioCategory
} from '../data/portfolio';
import { setPageMeta } from '../lib/pageMeta';

export default function PortfolioPage() {
  const reduce = useReducedMotion();
  // ?open=<category-slug> keeps the open folder when coming back from a gallery.
  const [params, setParams] = useSearchParams();
  const [open, setOpen] = useState<PortfolioCategory | null>(
    () => mainCategories.find((c) => slugify(c) === params.get('open')) ?? null
  );

  useEffect(() => {
    setPageMeta('Portfolio | Vividel Inc.', 'Browse recent work across corporate events, brand and product photography, and nightlife.');
  }, []);

  const toggle = (category: PortfolioCategory) => {
    const next = open === category ? null : category;
    setOpen(next);
    setParams(next ? { open: slugify(next) } : {}, { replace: true });
  };

  return (
    <div className="pb-16">
      <div className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-rust">Portfolio</p>
            <h1 className="mt-2 text-display text-navy">Recent work across corporate events, brand & product, and night life.</h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-on-surface-variant">
              Pick a category to open its folders, then step into a full gallery.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link to={BOOKING_PATH}>
              <Button variant="accent" size="md">
                Book Now
              </Button>
            </Link>
            <a href={DISCOVERY_CALL_URL} target="_blank" rel="noreferrer">
              <Button variant="outline" size="md">
                Book a Discovery Call
              </Button>
            </a>
          </div>
        </div>

        <div className="space-y-4">
          {mainCategories.map((category) => {
            const isOpen = open === category;
            const cover = coverFor(category);
            const panelId = `folders-${slugify(category)}`;
            return (
              <div key={category} className="overflow-hidden rounded-[2rem] bg-navy shadow-elevation-3">
                <button
                  type="button"
                  onClick={() => toggle(category)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="group relative block h-56 w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-accent sm:h-64"
                >
                  {cover && (
                    <img
                      src={cover.thumbImage}
                      srcSet={photoSrcSet(cover, { full: true })}
                      sizes="(min-width: 1280px) 1216px, 100vw"
                      alt=""
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover opacity-70 transition duration-700 group-hover:scale-[1.03] group-hover:opacity-80"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/70 to-transparent" />
                  <div className="relative flex h-full items-end justify-between gap-4 p-6 sm:p-8">
                    <div>
                      <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-aqua-light">
                        {isOpen ? <FolderOpen className="h-4 w-4" /> : <Folder className="h-4 w-4" />}
                        {portfolioSubcategories[category].length} folders · {photosInCategory(category).length} photos
                      </p>
                      <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">{category}</h2>
                      <p className="mt-2 max-w-lg text-sm text-white/85 sm:text-base">{categoryBlurbs[category]}</p>
                    </div>
                    <span
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    >
                      <ChevronDown className="h-5 w-5" />
                    </span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: reduce ? 0 : 0.4, ease: [0.2, 0.8, 0.2, 1] }}
                      className="overflow-hidden"
                    >
                      <ul className="grid gap-4 p-4 sm:grid-cols-2 sm:p-6 lg:grid-cols-4">
                        {portfolioSubcategories[category].map((sub) => {
                          const subCover = coverFor(sub);
                          const count = photosIn(sub).length;
                          return (
                            <li key={sub}>
                              <Link
                                to={`/portfolio/${slugify(category)}/${slugify(sub)}`}
                                className="group block rounded-2xl bg-white/5 p-2 transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                              >
                                {/* Folder tab */}
                                <span className="ml-3 block h-2.5 w-16 rounded-t-lg bg-turquoise" aria-hidden="true" />
                                <span className="relative block aspect-[4/3] overflow-hidden rounded-xl rounded-tl-none bg-ocean">
                                  {subCover && (
                                    <img
                                      src={subCover.smallImage}
                                      srcSet={photoSrcSet(subCover)}
                                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                                      alt=""
                                      loading="lazy"
                                      decoding="async"
                                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                    />
                                  )}
                                </span>
                                <span className="flex items-center justify-between gap-2 px-2 pb-1 pt-3">
                                  <span className="font-semibold text-white">{sub}</span>
                                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-accent px-2 py-0.5 text-xs font-semibold text-accent-foreground">
                                    <Images className="h-3 w-3" aria-hidden="true" />
                                    {count}
                                  </span>
                                </span>
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
