import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { PortfolioGrid } from '../components/gallery/PortfolioGrid';
import { Lightbox } from '../components/gallery/Lightbox';
import { HeroSlideshow, type HeroSlide } from '../components/gallery/HeroSlideshow';
import { BookingOptions } from '../components/BookingOptions';
import { featuredPortfolioItems, portfolioItems, type PortfolioItem } from '../data/portfolio';
import { BOOKING_PATH, DISCOVERY_CALL_URL, services, testimonials, trustedClients } from '../data/siteContent';
import { setPageMeta } from '../lib/pageMeta';

// One photo from each portfolio category.
const heroSlides: HeroSlide[] = [
  {
    src: '/portfolio/corporate-events/keynote-address.jpg',
    alt: 'Speaker addressing the room during a corporate summit',
    label: 'Corporate Events'
  },
  {
    src: '/portfolio/brand-product/burger-studio.jpg',
    alt: "Studio product shot for a restaurant brand's signature burger",
    label: 'Brand & Product Photography'
  },
  {
    src: '/portfolio/nightlife-dinners/champagne-service.jpg',
    alt: 'Champagne service at a private venue opening',
    label: 'Night Life, Parties & Dinners'
  }
];

export default function Home() {
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  useEffect(() => {
    setPageMeta(
      'Vividel Inc. | Corporate, Brand & Event Photography',
      'Ghana-based commercial and event photography studio delivering high-impact visuals for brands, available for international bookings.'
    );
  }, []);

  return (
    <div className="bg-surface-1 text-on-surface">
      <Lightbox item={selectedItem} items={portfolioItems} onClose={() => setSelectedItem(null)} onSelect={setSelectedItem} />

      <section className="relative overflow-hidden bg-turquoise">
        <div className="mx-auto grid max-w-7xl lg:grid-cols-2">
          <div className="relative z-10 flex items-center px-4 py-16 sm:px-6 lg:px-8 lg:py-28">
            <div className="max-w-xl">
              <p className="inline-flex rounded-full bg-navy px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.28em] text-aqua-light">
                Corporate Events • Brand & Product • Night Life
              </p>
              <h1 className="mt-6 text-[clamp(2.4rem,4.6vw,4rem)] font-bold leading-[1.02] tracking-[-0.05em] text-navy">
                Capturing the moment where history is made and the brand visions that never fade.
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-8 text-navy">
                Vividel Inc. delivers corporate event coverage, brand and product photography, and nightlife coverage with a fast, reliable turnaround.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link to={BOOKING_PATH}>
                  <Button variant="accent" size="lg">
                    Book Now
                  </Button>
                </Link>
                <a href={DISCOVERY_CALL_URL} target="_blank" rel="noreferrer">
                  <Button variant="primary" size="lg" className="!bg-navy hover:!bg-ocean">
                    Book a Discovery Call
                  </Button>
                </a>
              </div>
              <Link
                to="/portfolio"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-navy underline-offset-4 hover:underline"
              >
                View portfolio <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <HeroSlideshow slides={heroSlides} className="h-[380px] sm:h-[460px] lg:h-auto lg:min-h-[560px]" />
        </div>
      </section>

      <section className="bg-navy py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.28em] text-tangerine">Trusted by</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            {trustedClients.map((name) => (
              <span key={name} className="text-sm font-semibold uppercase tracking-[0.08em] text-aqua-light">
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-rust">Featured work</p>
            <h2 className="mt-2 text-headline text-navy">A closer look at recent stories.</h2>
          </div>
          <Link to="/portfolio" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-strong">
            See full portfolio <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <PortfolioGrid items={featuredPortfolioItems} featured onSelect={setSelectedItem} />
      </section>

      <section className="bg-aqua-light py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-rust">Services</p>
            <h2 className="mt-2 text-headline text-navy">Photography packages for events, brands, and products.</h2>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {services.map((service) => (
              <div key={service.name} className="flex flex-col rounded-[2rem] bg-surface-1 p-6 shadow-elevation-2">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">{service.name}</p>
                  <span className="shrink-0 rounded-full bg-accent-soft px-2.5 py-1 text-xs font-semibold text-rust">{service.price}</span>
                </div>
                <p className="mt-5 text-base leading-7 text-on-surface-variant">{service.description}</p>
                <p className="mt-4 flex-1 text-sm text-on-surface-variant">{service.detail}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link to={BOOKING_PATH}>
                    <Button variant="accent" size="md">
                      Book Now
                    </Button>
                  </Link>
                  <Link to="/services">
                    <Button variant="outline" size="md">
                      Explore service
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-rust">Client feedback</p>
            <h2 className="mt-2 text-headline text-navy">Trusted by teams who need reliable coverage.</h2>
          </div>
          <Link to="/testimonials" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-strong">
            Read more <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {testimonials.map((item, i) => (
            <div key={`${item.role}-${i}`} className="rounded-[2rem] border border-outline bg-surface-1 p-6 shadow-elevation-2">
              <div className="flex items-center gap-1 text-tangerine">
                {Array.from({ length: item.rating }).map((_, index) => (
                  <Star key={index} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-4 text-base leading-7 text-on-surface-variant">“{item.quote}”</p>
              <div className="mt-6 border-t border-outline pt-4">
                <p className="font-semibold text-on-surface">{item.name}</p>
                <p className="text-sm text-on-surface-variant">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl rounded-[2rem] bg-ocean px-6 py-10 text-center shadow-elevation-3 sm:px-10 lg:py-14">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-aqua-light">Ready when you are</p>
          <h2 className="mt-4 text-headline text-white">Let’s plan your next shoot.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-white/90">
            Book your shoot directly, or talk it through with us first. Choose whichever suits you.
          </p>
          <div className="mt-8">
            <BookingOptions />
          </div>
        </div>
      </section>
    </div>
  );
}
