import { useEffect, useState } from 'react';

export interface HeroSwapCard {
  id: string;
  kicker: string;
  title: string;
  subtitle: string;
  img: string;
  demoUrl: string;
  pageUrl: string;
}

const SWAP_CARDS: HeroSwapCard[] = [
  {
    id: 'real-estate',
    kicker: 'Luxury Real Estate',
    title: 'Estates of Light',
    subtitle: 'Private villa showcases, floorplan drawers, and 1-tap WhatsApp site visits.',
    img: '/showcase/hero-tunnel/05-realestate-v2.webp',
    demoUrl: '/demos/real-estate.html',
    pageUrl: '/web-design/real-estate/',
  },
  {
    id: 'interior-design',
    kicker: 'Interior Architecture',
    title: 'Rooms of Craft',
    subtitle: '3D render-to-reality comparisons and qualified turnkey project intake.',
    img: '/showcase/hero-tunnel/02-interior-v2.webp',
    demoUrl: '/demos/interior-design.html',
    pageUrl: '/web-design/interior-designers/',
  },
  {
    id: 'architects',
    kicker: 'Architecture Studios',
    title: 'Monograph Spaces',
    subtitle: 'Sub-second 4K project galleries built to command higher design retainers.',
    img: '/showcase/hero-tunnel/01-architects-v2.webp',
    demoUrl: '/demos/architects.html',
    pageUrl: '/web-design/architects/',
  },
  {
    id: 'dental-clinic',
    kicker: 'Dental & Implantology',
    title: 'Calm Precision',
    subtitle: 'Doctor-first trust blocks and after-hours WhatsApp consultation triage.',
    img: '/showcase/hero-tunnel/03-dental-v2.webp',
    demoUrl: '/demos/dental-clinic.html',
    pageUrl: '/web-design/dental-clinics/',
  },
  {
    id: 'doctors',
    kicker: 'Specialist Clinics',
    title: 'Patient Trust',
    subtitle: 'Credential-first clinical profiles with instant appointment booking.',
    img: '/showcase/hero-tunnel/04-doctors-v2.webp',
    demoUrl: '/demos/doctor-specialist.html',
    pageUrl: '/web-design/doctor-specialist/',
  },
  {
    id: 'hotels-resorts',
    kicker: 'Boutique Hospitality',
    title: 'Direct Stays',
    subtitle: 'Commission-free room booking flows with editorial atmosphere.',
    img: '/showcase/hero-tunnel/09-hotels-v2.webp',
    demoUrl: '/demos/hotels-resorts.html',
    pageUrl: '/web-design/hotels-resorts/',
  },
  {
    id: 'jewellery',
    kicker: 'Fine Jewellery & D2C',
    title: 'Heirloom Glow',
    subtitle: 'High-trust bridal & bespoke collection showcases that drive showroom visits.',
    img: '/showcase/hero-tunnel/08-jewellery-v2.webp',
    demoUrl: '/demos/jewellery-stores.html',
    pageUrl: '/web-design/jewellery-stores/',
  },
  {
    id: 'law-firm',
    kicker: 'Law Firms & Legal',
    title: 'Counsel Authority',
    subtitle: 'Discreet, high-credibility practice portals for partner-led firms.',
    img: '/showcase/hero-tunnel/07-law-v2.webp',
    demoUrl: '/demos/law-firm.html',
    pageUrl: '/web-design/law-firms/',
  },
];

function getRelativeOffset(index: number, active: number, total: number): number {
  let diff = index - active;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

export function HeroCardSwap() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % SWAP_CARDS.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [paused]);

  const step = (delta: number) => {
    setActive((prev) => (prev + delta + SWAP_CARDS.length) % SWAP_CARDS.length);
  };

  const activeCard = SWAP_CARDS[active];

  return (
    <div
      className="relative w-full my-2 sm:my-3 select-none overflow-x-clip"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* Symmetric 5-Card 3D Perspective Turntable Stage */}
      <div
        className="relative mx-auto w-full max-w-[1180px] h-[380px] sm:h-[420px] flex items-center justify-center"
        style={{ perspective: '1450px', transformStyle: 'preserve-3d' }}
      >
        {SWAP_CARDS.map((card, idx) => {
          const offset = getRelativeOffset(idx, active, SWAP_CARDS.length);
          const isFront = offset === 0;

          // Continuous curved 3D arc: cards enter smoothly from +3 (far right) and exit to -3 (far left)
          let transform = 'translate3d(560px, 8px, -210px) rotateY(-34deg) scale(0.56)';
          let opacity = 0;
          let zIndex = 1;
          let pointerEvents: 'auto' | 'none' = 'none';

          if (offset === 0) {
            transform = 'translate3d(0px, 0px, 95px) rotateY(0deg) scale(1)';
            opacity = 1;
            zIndex = 40;
            pointerEvents = 'auto';
          } else if (offset === -1) {
            transform = 'translate3d(-258px, 4px, -25px) rotateY(22deg) scale(0.84)';
            opacity = 0.96;
            zIndex = 30;
            pointerEvents = 'auto';
          } else if (offset === 1) {
            transform = 'translate3d(258px, 4px, -25px) rotateY(-22deg) scale(0.84)';
            opacity = 0.96;
            zIndex = 30;
            pointerEvents = 'auto';
          } else if (offset === -2) {
            transform = 'translate3d(-435px, 10px, -115px) rotateY(29deg) scale(0.70)';
            opacity = 0.86;
            zIndex = 20;
            pointerEvents = 'auto';
          } else if (offset === 2) {
            transform = 'translate3d(435px, 10px, -115px) rotateY(-29deg) scale(0.70)';
            opacity = 0.86;
            zIndex = 20;
            pointerEvents = 'auto';
          } else if (offset <= -3) {
            transform = 'translate3d(-560px, 14px, -210px) rotateY(34deg) scale(0.56)';
            opacity = 0;
            zIndex = 5;
          } else if (offset >= 3) {
            transform = 'translate3d(560px, 14px, -210px) rotateY(-34deg) scale(0.56)';
            opacity = 0;
            zIndex = 5;
          }

          return (
            <div
              key={card.id}
              role={isFront ? undefined : 'button'}
              tabIndex={isFront ? -1 : 0}
              aria-label={isFront ? undefined : `Preview ${card.kicker} card`}
              onClick={() => {
                if (!isFront) setActive(idx);
              }}
              onKeyDown={(e) => {
                if (!isFront && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault();
                  setActive(idx);
                }
              }}
              className={`hidden md:block absolute top-1/2 left-1/2 -ml-[175px] -mt-[190px] w-[350px] h-[380px] rounded-[24px] overflow-hidden ${
                isFront ? 'cursor-default' : 'cursor-pointer'
              }`}
              style={{
                transform,
                opacity,
                zIndex,
                pointerEvents,
                willChange: 'transform, opacity',
                transition:
                  'transform 980ms cubic-bezier(0.22, 1, 0.36, 1), opacity 760ms cubic-bezier(0.22, 1, 0.36, 1)',
                border: isFront
                  ? '1.5px solid rgba(247, 211, 123, 0.78)'
                  : '1px solid rgba(247, 211, 123, 0.38)',
                boxShadow: isFront
                  ? '0 30px 68px -16px rgba(61, 28, 79, 0.52), 0 12px 30px -10px rgba(207, 56, 109, 0.24)'
                  : '0 20px 44px -14px rgba(61, 28, 79, 0.34)',
                backfaceVisibility: 'hidden',
              }}
            >
              <img
                src={card.img}
                alt={`${card.kicker} website design preview`}
                loading="eager"
                fetchPriority={idx === 0 ? 'high' : 'auto'}
                decoding="async"
                className="w-full h-full object-cover"
              />

              {/* Rich Warm Eggplant-Plum Frosted Editorial Vignette */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: isFront
                    ? 'linear-gradient(180deg, rgba(35,16,48,0.03) 0%, rgba(35,16,48,0.38) 50%, rgba(35,16,48,0.92) 100%)'
                    : 'linear-gradient(180deg, rgba(35,16,48,0.10) 0%, rgba(35,16,48,0.72) 100%)',
                }}
              />

              {isFront ? (
                <div className="absolute inset-x-0 bottom-0 p-6 text-center backdrop-blur-[2px]">
                  <p className="font-display italic text-sm text-butter/95 mb-1">{card.kicker}</p>
                  <h2 className="font-display text-3xl text-paper font-normal leading-[1.05] tracking-tight mb-2">
                    {card.title}
                  </h2>
                  <p className="text-xs text-paper/80 leading-relaxed mb-4 line-clamp-2">
                    {card.subtitle}
                  </p>
                  <div className="flex items-center justify-center gap-2.5">
                    <a
                      href={card.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-full bg-butter text-eggplant font-sans text-xs font-semibold hover:bg-paper transition-colors whitespace-nowrap"
                    >
                      Inspect Demo ↗
                    </a>
                    <a
                      href={card.pageUrl}
                      className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/25 text-paper font-sans text-xs font-medium hover:bg-white/20 transition-colors whitespace-nowrap"
                    >
                      Explore Scope
                    </a>
                  </div>
                </div>
              ) : (
                <div className="absolute inset-x-0 bottom-0 p-4 text-center">
                  <span className="font-display text-base font-medium text-paper/95 tracking-wide drop-shadow">
                    {card.kicker}
                  </span>
                </div>
              )}
            </div>
          );
        })}

        {/* Mobile / Tablet Compact Card Swap View (< 768px) */}
        <div className="md:hidden relative w-full max-w-[340px] mx-auto h-[360px]">
          <div
            className="relative w-full h-full rounded-[22px] overflow-hidden border border-butter/60"
            style={{
              boxShadow:
                '0 24px 50px -14px rgba(61, 28, 79, 0.45), 0 8px 22px -8px rgba(207, 56, 109, 0.2)',
            }}
          >
            <img
              src={activeCard.img}
              alt={`${activeCard.kicker} website design preview`}
              loading="eager"
              decoding="async"
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(180deg, rgba(35,16,48,0.05) 0%, rgba(35,16,48,0.5) 52%, rgba(35,16,48,0.93) 100%)',
              }}
            />
            <div className="absolute inset-x-0 bottom-0 p-5 text-center">
              <p className="font-display italic text-sm text-butter mb-0.5">{activeCard.kicker}</p>
              <h2 className="font-display text-2xl text-paper font-normal leading-tight mb-1.5">
                {activeCard.title}
              </h2>
              <p className="text-xs text-paper/80 leading-relaxed mb-3.5">{activeCard.subtitle}</p>
              <div className="flex items-center justify-center gap-2">
                <a
                  href={activeCard.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-full bg-butter text-eggplant text-xs font-semibold whitespace-nowrap"
                >
                  Inspect Demo ↗
                </a>
                <a
                  href={activeCard.pageUrl}
                  className="px-3.5 py-2 rounded-full bg-white/15 border border-white/25 text-paper text-xs font-medium whitespace-nowrap"
                >
                  Scope
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reference-Matched Center Pill Bar + Dots */}
      <div className="mt-2.5 flex flex-col items-center gap-2.5">
        <div className="inline-flex items-center gap-3 px-2 py-1.5 rounded-full bg-ink/90 text-paper border border-butter/35 shadow-[0_10px_28px_rgba(61,28,79,0.22)]">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous showcase card"
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-signal text-paper transition-colors flex items-center justify-center cursor-pointer"
          >
            ‹
          </button>
          <span className="font-display text-sm sm:text-base px-3 min-w-[165px] text-center text-paper/95">
            {activeCard.kicker}
          </span>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next showcase card"
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-signal text-paper transition-colors flex items-center justify-center cursor-pointer"
          >
            ›
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          {SWAP_CARDS.map((c, idx) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setActive(idx)}
              aria-label={`Show ${c.kicker}`}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === active ? 'w-5 bg-signal' : 'w-1.5 bg-ink/25 hover:bg-ink/50'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
