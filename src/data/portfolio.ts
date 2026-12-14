import { libraryPhotos } from './portfolioLibrary.generated';
import { imageDimensions } from './portfolioImages.generated';

// Each main category has its own sub-categories. The portfolio page lists
// the main categories; opening one shows its sub-category "folders", and
// each sub-category has its own gallery page.
export const portfolioSubcategories = {
  'Corporate Events': ['Conferences & Summits', 'Briefings & Meetings'],
  'Brand & Product Photography': ['Food Photography', 'Drinks & Cocktails', 'Hospitality & Buffets', 'Real Estate'],
  'Night Life, Parties & Dinners': ['Venue Openings', 'Parties & Nights Out', 'Dinners']
} as const;

export type PortfolioCategory = keyof typeof portfolioSubcategories;
export type PortfolioSubcategory = (typeof portfolioSubcategories)[PortfolioCategory][number];

export type PortfolioItem = {
  id: string;
  title: string;
  category: PortfolioCategory;
  subcategory: PortfolioSubcategory;
  /** 1600px WebP: lightbox and page heroes. */
  image: string;
  /** 800px WebP. */
  thumbImage: string;
  /** 480px WebP. */
  smallImage: string;
  /** Pixel size of `image`; lets the page reserve space before it loads. */
  width: number;
  height: number;
  alt: string;
  description: string;
};

type RawPortfolioItem = Omit<PortfolioItem, 'smallImage' | 'width' | 'height'>;

/**
 * Photos are stored as WebP in three sizes next to each other:
 * X.webp (1600px), X-thumb.webp (800px), X-sm.webp (480px).
 * Data refers to them by the original X.jpg name; this maps to the WebP set.
 */
export const withImageVariants = (item: RawPortfolioItem): PortfolioItem => {
  const base = item.image.replace(/\.(jpe?g|webp)$/, '');
  const [width, height] = imageDimensions[base] ?? [1600, 1067];
  return {
    ...item,
    image: `${base}.webp`,
    thumbImage: `${base}-thumb.webp`,
    smallImage: `${base}-sm.webp`,
    width,
    height
  };
};

/**
 * `srcSet` for any portfolio photo: the browser picks the size it needs.
 * Tiles (galleries, cards, folder covers) stop at 800px so dense phone
 * screens don't download the 1600px version for a small tile; heroes and
 * banners pass `{ full: true }`.
 */
export const photoSrcSet = (
  p: Pick<PortfolioItem, 'smallImage' | 'thumbImage' | 'image'>,
  { full = false }: { full?: boolean } = {}
) => `${p.smallImage} 480w, ${p.thumbImage} 800w` + (full ? `, ${p.image} 1600w` : '');

/** A photo imported from assets/Portfolio (see portfolioLibrary.generated.ts). */
export type LibraryPhoto = {
  id: string;
  category: PortfolioCategory;
  subcategory: PortfolioSubcategory;
  /** Client or shoot name when the source folder/file names it. */
  project: string | null;
  image: string;
  thumbImage: string;
  width: number;
  height: number;
};

export const portfolioCategories = [
  'All',
  'Corporate Events',
  'Brand & Product Photography',
  'Night Life, Parties & Dinners'
] as const;

const corporate = (id: string) => `/portfolio/corporate-events/${id}`;
const nightlife = (id: string) => `/portfolio/nightlife-dinners/${id}`;
const brand = (id: string) => `/portfolio/brand-product/${id}`;

const rawPortfolioItems: RawPortfolioItem[] = [
  {
    id: 'keynote-address',
    title: 'Keynote Address',
    category: 'Corporate Events',
    subcategory: 'Conferences & Summits',
    image: corporate('keynote-address.jpg'),
    thumbImage: corporate('keynote-address-thumb.jpg'),
    alt: 'Speaker addressing the room during a corporate summit',
    description: 'A speaker addressing the room during a leadership summit.'
  },
  {
    id: 'panel-discussion',
    title: 'Panel Discussion',
    category: 'Corporate Events',
    subcategory: 'Conferences & Summits',
    image: corporate('panel-discussion.jpg'),
    thumbImage: corporate('panel-discussion-thumb.jpg'),
    alt: 'Panelist speaking during a corporate discussion session',
    description: 'A panelist speaking during a corporate discussion session.'
  },
  {
    id: 'breakout-session',
    title: 'Breakout Session',
    category: 'Corporate Events',
    subcategory: 'Conferences & Summits',
    image: corporate('breakout-session.jpg'),
    thumbImage: corporate('breakout-session-thumb.jpg'),
    alt: 'Attendees following a breakout session presentation',
    description: 'Attendees following a breakout session presentation.'
  },
  {
    id: 'session-lead',
    title: 'Session Lead',
    category: 'Corporate Events',
    subcategory: 'Conferences & Summits',
    image: corporate('session-lead.jpg'),
    thumbImage: corporate('session-lead-thumb.jpg'),
    alt: 'Session lead presenting to the room',
    description: 'A session lead presenting to the room.'
  },
  {
    id: 'site-briefing',
    title: 'Site Briefing',
    category: 'Corporate Events',
    subcategory: 'Briefings & Meetings',
    image: corporate('site-briefing.jpg'),
    thumbImage: corporate('site-briefing-thumb.jpg'),
    alt: 'Project briefing with site plans on screen',
    description: 'A project briefing with site plans on screen.'
  },
  {
    id: 'roundtable',
    title: 'Roundtable',
    category: 'Corporate Events',
    subcategory: 'Briefings & Meetings',
    image: corporate('roundtable.jpg'),
    thumbImage: corporate('roundtable-thumb.jpg'),
    alt: 'Roundtable discussion between attendees',
    description: 'A roundtable discussion between attendees.'
  },
  {
    id: 'delegates-portrait',
    title: 'Delegates',
    category: 'Corporate Events',
    subcategory: 'Conferences & Summits',
    image: corporate('delegates-portrait.jpg'),
    thumbImage: corporate('delegates-portrait-thumb.jpg'),
    alt: 'Delegates sharing a moment between sessions',
    description: 'Delegates sharing a moment between sessions.'
  },
  {
    id: 'burger-studio',
    title: 'Studio Product Shot',
    category: 'Brand & Product Photography',
    subcategory: 'Food Photography',
    image: brand('burger-studio.jpg'),
    thumbImage: brand('burger-studio-thumb.jpg'),
    alt: "Studio product shot for a restaurant brand's signature burger",
    description: "Studio product shot for a restaurant brand's signature burger."
  },
  {
    id: 'plating-action',
    title: 'Plating & Styling',
    category: 'Brand & Product Photography',
    subcategory: 'Food Photography',
    image: brand('plating-action.jpg'),
    thumbImage: brand('plating-action-thumb.jpg'),
    alt: 'Behind-the-scenes plating and styling for a product shoot',
    description: 'Behind-the-scenes plating and styling for a product shoot.'
  },
  {
    id: 'pizza-overhead',
    title: 'Overhead Product Shot',
    category: 'Brand & Product Photography',
    subcategory: 'Food Photography',
    image: brand('pizza-overhead.jpg'),
    thumbImage: brand('pizza-overhead-thumb.jpg'),
    alt: 'Overhead product photography of a signature pizza',
    description: 'Overhead product photography of a signature pizza.'
  },
  {
    id: 'jollof-plated',
    title: 'Signature Plate',
    category: 'Brand & Product Photography',
    subcategory: 'Food Photography',
    image: brand('jollof-plated.jpg'),
    thumbImage: brand('jollof-plated-thumb.jpg'),
    alt: "Studio food photography for a restaurant's signature plate",
    description: "Studio food photography for a restaurant's signature plate."
  },
  {
    id: 'burger-spread',
    title: 'Brand Campaign Spread',
    category: 'Brand & Product Photography',
    subcategory: 'Food Photography',
    image: brand('burger-spread.jpg'),
    thumbImage: brand('burger-spread-thumb.jpg'),
    alt: 'Full product spread styled for a restaurant brand campaign',
    description: 'A full product spread styled for a restaurant brand campaign.'
  },
  {
    id: 'interior-bedroom',
    title: 'Interior Photography',
    category: 'Brand & Product Photography',
    subcategory: 'Real Estate',
    image: brand('interior-bedroom.jpg'),
    thumbImage: brand('interior-bedroom-thumb.jpg'),
    alt: 'Interior photography for a property listing',
    description: 'Interior photography for a property listing.'
  },
  {
    id: 'property-exterior',
    title: 'Property Exterior',
    category: 'Brand & Product Photography',
    subcategory: 'Real Estate',
    image: brand('property-exterior.jpg'),
    thumbImage: brand('property-exterior-thumb.jpg'),
    alt: 'Exterior property photography for a real estate listing',
    description: 'Exterior property photography for a real estate listing.'
  },
  {
    id: 'champagne-service',
    title: 'Champagne Service',
    category: 'Night Life, Parties & Dinners',
    subcategory: 'Venue Openings',
    image: nightlife('champagne-service.jpg'),
    thumbImage: nightlife('champagne-service-thumb.jpg'),
    alt: 'Champagne service at a private venue opening',
    description: 'Champagne service at a private venue opening.'
  },
  {
    id: 'guests-mingling',
    title: 'Guests Mingling',
    category: 'Night Life, Parties & Dinners',
    subcategory: 'Venue Openings',
    image: nightlife('guests-mingling.jpg'),
    thumbImage: nightlife('guests-mingling-thumb.jpg'),
    alt: 'Guests mingling at a nightlife venue opening',
    description: 'Guests mingling at a nightlife venue opening.'
  },
  {
    id: 'guests-portrait',
    title: 'Night Out',
    category: 'Night Life, Parties & Dinners',
    subcategory: 'Parties & Nights Out',
    image: nightlife('guests-portrait.jpg'),
    thumbImage: nightlife('guests-portrait-thumb.jpg'),
    alt: 'Guests dressed up for a night out',
    description: 'Guests dressed up for a night out.'
  },
  {
    id: 'dinner-moment',
    title: 'Dinner Moment',
    category: 'Night Life, Parties & Dinners',
    subcategory: 'Dinners',
    image: nightlife('dinner-moment.jpg'),
    thumbImage: nightlife('dinner-moment-thumb.jpg'),
    alt: 'A candid moment over dinner and drinks',
    description: 'A candid moment over dinner and drinks.'
  },
  {
    id: 'venue-ambience',
    title: 'Venue Ambience',
    category: 'Night Life, Parties & Dinners',
    subcategory: 'Parties & Nights Out',
    image: nightlife('venue-ambience.jpg'),
    thumbImage: nightlife('venue-ambience-thumb.jpg'),
    alt: 'Ambience inside the venue after hours',
    description: 'Ambience inside the venue after hours.'
  },
  {
    id: 'kitchen-action',
    title: 'Kitchen Action',
    category: 'Night Life, Parties & Dinners',
    subcategory: 'Dinners',
    image: nightlife('kitchen-action.jpg'),
    thumbImage: nightlife('kitchen-action-thumb.jpg'),
    alt: 'Behind-the-scenes plating in the kitchen',
    description: 'Behind-the-scenes plating in the kitchen during dinner service.'
  },
  {
    id: 'grill-service',
    title: 'Grill Service',
    category: 'Night Life, Parties & Dinners',
    subcategory: 'Dinners',
    image: nightlife('grill-service.jpg'),
    thumbImage: nightlife('grill-service-thumb.jpg'),
    alt: 'Skewers on the grill during dinner service',
    description: 'Skewers on the grill during dinner service.'
  }
];

export const portfolioItems: PortfolioItem[] = rawPortfolioItems.map(withImageVariants);

export const featuredPortfolioItems = [
  portfolioItems.find((i) => i.id === 'keynote-address')!,
  portfolioItems.find((i) => i.id === 'burger-studio')!,
  portfolioItems.find((i) => i.id === 'champagne-service')!,
  portfolioItems.find((i) => i.id === 'breakout-session')!
];

// ---------------------------------------------------------------------------
// Category / gallery helpers for the portfolio pages

export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const mainCategories = Object.keys(portfolioSubcategories) as PortfolioCategory[];

export const categoryBlurbs: Record<PortfolioCategory, string> = {
  'Corporate Events': 'Conferences, summits, workshops and the people who make them happen.',
  'Brand & Product Photography': 'Food, drinks, hospitality and property, shot to sell.',
  'Night Life, Parties & Dinners': 'Openings, parties and dinners, captured as they happen.'
};

const fromLibrary = (p: LibraryPhoto): PortfolioItem => {
  const label = p.project ? `${p.project} · ${p.subcategory}` : p.subcategory;
  return withImageVariants({
    id: p.id,
    title: p.project ?? p.subcategory,
    category: p.category,
    subcategory: p.subcategory,
    image: p.image,
    thumbImage: p.thumbImage,
    alt: `${label} photography by Vividel`,
    description: ''
  });
};

/** Every portfolio photo: the hand-picked set first, then the imported library. */
export const allPortfolioPhotos: PortfolioItem[] = [...portfolioItems, ...libraryPhotos.map(fromLibrary)];

export const photosIn = (subcategory: string) => allPortfolioPhotos.filter((p) => p.subcategory === subcategory);
export const photosInCategory = (category: string) => allPortfolioPhotos.filter((p) => p.category === category);

// Cover photo for each folder and category (falls back to the first photo).
const coverIds: Partial<Record<string, string>> = {
  'Corporate Events': 'keynote-address',
  'Brand & Product Photography': 'burger-studio',
  'Night Life, Parties & Dinners': 'champagne-service',
  'Conferences & Summits': 'keynote-address',
  'Briefings & Meetings': 'site-briefing',
  'Food Photography': 'burger-studio',
  'Drinks & Cocktails': 'food-and-cocktail-lkc-143',
  'Hospitality & Buffets': 'food-and-cocktail-lkc-198',
  'Real Estate': 'highlights-clinton1-1',
  'Venue Openings': 'champagne-service',
  'Parties & Nights Out': 'guests-portrait',
  Dinners: 'dinner-moment'
};

export const coverFor = (name: string): PortfolioItem | undefined => {
  const pool = (portfolioSubcategories as Record<string, readonly string[]>)[name] ? photosInCategory(name) : photosIn(name);
  return pool.find((p) => p.id === coverIds[name]) ?? pool[0];
};

export const findCategoryBySlug = (slug: string) => mainCategories.find((c) => slugify(c) === slug);

export const findSubcategoryBySlug = (category: PortfolioCategory, slug: string) =>
  portfolioSubcategories[category].find((s) => slugify(s) === slug);
