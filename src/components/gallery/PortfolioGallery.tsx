import { motion, useReducedMotion } from 'motion/react';
import { photoSrcSet, type PortfolioItem } from '../../data/portfolio';

interface PortfolioGalleryProps {
  items: PortfolioItem[];
  onSelect: (item: PortfolioItem) => void;
}

/**
 * Masonry gallery: every photo at its natural aspect ratio, nothing cropped.
 * Titles appear on hover/focus; clicking opens the lightbox.
 */
export function PortfolioGallery({ items, onSelect }: PortfolioGalleryProps) {
  const reduce = useReducedMotion();

  return (
    <div className="columns-1 gap-3 sm:columns-2 lg:columns-3 2xl:columns-4">
      {items.map((item, index) => (
        <motion.figure
          key={item.id}
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, delay: (index % 4) * 0.05 }}
          className="group mb-3 break-inside-avoid"
        >
          <button
            type="button"
            onClick={() => onSelect(item)}
            aria-label={`View ${item.title}`}
            className="relative block w-full cursor-zoom-in overflow-hidden rounded-xl bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
            <img
              src={item.thumbImage}
              srcSet={photoSrcSet(item)}
              sizes="(min-width: 1536px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              width={item.width}
              height={item.height}
              alt={item.alt}
              loading={index < 4 ? 'eager' : 'lazy'}
              decoding="async"
              className="block h-auto w-full transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <figcaption className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-navy/85 via-navy/10 to-transparent p-4 text-left opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-aqua-light">
                {item.category} · {item.subcategory}
              </span>
              <span className="mt-1 text-lg font-semibold text-white">{item.title}</span>
            </figcaption>
          </button>
        </motion.figure>
      ))}
    </div>
  );
}
