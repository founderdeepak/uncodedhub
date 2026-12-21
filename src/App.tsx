import { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import { Routes, Route, Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Logo } from './components/Logo';
import SiteFooter from './components/SiteFooter';
import { ScrollToTop } from './components/ui/ScrollToTop';
import Home from './pages/Home';

const Services = lazy(() => import('./pages/Services'));
const Work = lazy(() => import('./pages/Portfolio'));
const About = lazy(() => import('./pages/About'));
const Faq = lazy(() => import('./pages/Faq'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));
const Terms = lazy(() => import('./pages/Terms'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Blogs = lazy(() => import('./pages/Blogs'));
const BlogView = lazy(() => import('./pages/BlogView'));
const AuditChecklist = lazy(() => import('./pages/AuditChecklist'));
const NicheLanding = lazy(() => import('./pages/NicheLanding'));
const WebDesignHub = lazy(() => import('./pages/WebDesignHub'));
const BangaloreHub = lazy(() => import('./pages/BangaloreHub'));
const BangaloreLocalityLanding = lazy(() => import('./pages/BangaloreLocalityLanding'));
const TeamOutreach = lazy(() => import('./pages/TeamOutreach'));
const AlternativesHub = lazy(() => import('./pages/AlternativesHub'));
const AlternativeLanding = lazy(() => import('./pages/AlternativeLanding'));
const SolutionsHub = lazy(() => import('./pages/SolutionsHub'));
const SolutionLanding = lazy(() => import('./pages/SolutionLanding'));
const GlobalHub = lazy(() => import('./pages/GlobalHub'));
const GlobalMarketLanding = lazy(() => import('./pages/GlobalMarketLanding'));
const GlobalCityLanding = lazy(() => import('./pages/GlobalCityLanding'));
const SinglePageService = lazy(() => import('./pages/services/SinglePageService'));
const BusinessWebsiteService = lazy(() => import('./pages/services/BusinessWebsiteService'));
const EcommerceService = lazy(() => import('./pages/services/EcommerceService'));
const WebsiteRedesignService = lazy(() => import('./pages/services/WebsiteRedesignService'));
const ClientBonusDownload = lazy(() => import('./pages/ClientBonusDownload'));
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

interface NavChild {
  label: string;
  path: string;
  desc: string;
  badge: string;
}

interface NavItem {
  label: string;
  path: string;
  children?: NavChild[];
}

const NAV: NavItem[] = [
  { label: 'Work', path: '/portfolio/' },
  {
    label: 'Services',
    path: '/services/',
    children: [
      {
        label: 'Single Page Website',
        path: '/services/single-page-website/',
        desc: '3-Day sprint · Paid ad funnels & single high-ticket offers',
        badge: '3 Days',
      },
      {
        label: 'Custom Business Website',
        path: '/services/business-website/',
        desc: '7-Day sprint · Authority digital flagship (On time or free)',
        badge: '7 Days',
      },
      {
        label: 'Custom Online Store',
        path: '/services/ecommerce-website/',
        desc: 'High-speed D2C storefront · Sub-second checkout',
        badge: '2–3 Wks',
      },
      {
        label: 'Website Redesign',
        path: '/services/website-redesign/',
        desc: '5-Day speed sprint · 100% SEO rank preservation',
        badge: '5 Days',
      },
    ],
  },
  { label: 'Studio', path: '/about/' },
  { label: 'Web Design', path: '/web-design/' },
  { label: 'Contact', path: '/contact/' },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const navigate = useNavigate();
  const location = useLocation();

  /* Smooth inertia scrolling with Lenis synchronized to GSAP ScrollTrigger */
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const update = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(update);
      lenis.destroy();
    };
  }, []);

  /* The header acquires a hairline and updates the scroll progress bar. */
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  useEffect(() => setMenuOpen(false), [location.pathname]);

  /* Canonical URL normalization: enforce trailing slash on internal routes */
  useEffect(() => {
    if (
      location.pathname !== '/' &&
      !location.pathname.endsWith('/') &&
      !location.pathname.includes('.')
    ) {
      navigate(
        {
          pathname: `${location.pathname}/`,
          search: location.search,
          hash: location.hash,
        },
        { replace: true }
      );
    }
  }, [location.pathname, location.search, location.hash, navigate]);

  /* Lock the page behind the mobile overlay, and let Escape close it. */
  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const goToBooking = useCallback(() => {
    navigate('/contact/');
    window.requestAnimationFrame(() => {
      document.getElementById('book')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }, [navigate]);

  return (
    <div className="min-h-[100svh] bg-paper text-ink flex flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:bg-ink focus:text-paper focus:px-5 focus:py-3 focus:rounded-[3px]"
      >
        Skip to content
      </a>

      {/* ── Header ─────────────────────────────────────────────── */}
      <header
        className={`fixed top-0 inset-x-0 z-[100] transition-colors duration-300 ${
          scrolled || menuOpen
            ? 'bg-paper/96 backdrop-blur-md shadow-xs'
            : 'bg-paper'
        }`}
      >
        <div
          className="scroll-progress"
          style={{ transform: `scaleX(${scrollProgress})` }}
          aria-hidden="true"
        />
        <div className="max-w-6xl mx-auto px-6 md:px-10 h-[4.25rem] flex items-center justify-between border-b border-rule/50">
          <Link to="/" aria-label="Uncoded Hub — home" className="shrink-0 brand-link inline-flex items-center">
            <Logo />
          </Link>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-7 lg:gap-8">
            {NAV.map((item) => {
              if (item.children) {
                const isServicesActive =
                  location.pathname === '/services/' ||
                  location.pathname.startsWith('/services/');

                return (
                  <div key={item.path} className="relative group py-2">
                    <NavLink
                      to={item.path}
                      className={
                        `text-[0.9375rem] link-quiet inline-flex items-center gap-1.5 transition-colors ${
                          isServicesActive ? 'text-signal font-medium' : 'text-ink-soft hover:text-ink'
                        }`
                      }
                    >
                      <span>{item.label}</span>
                      <svg
                        className="w-3.5 h-3.5 text-muted transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </NavLink>

                    {/* Desktop Dropdown Flyout */}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto group-focus-within:opacity-100 group-focus-within:pointer-events-auto transition-all duration-200 z-[120]">
                      <div className="w-80 p-3 rounded-2xl bg-paper border border-rule shadow-xl">
                        <div className="px-3 py-2 border-b border-rule/50 mb-1 flex items-center justify-between">
                          <Link
                            to="/services/"
                            className="text-[11px] font-mono uppercase tracking-wider text-muted hover:text-signal transition-colors font-semibold flex items-center gap-1"
                          >
                            <span>All Services &amp; Sprint Scopes</span>
                            <span>→</span>
                          </Link>
                        </div>
                        <div className="space-y-1">
                          {item.children.map((child) => (
                            <Link
                              key={child.path}
                              to={child.path}
                              className="p-2.5 rounded-xl hover:bg-paper-sunken transition-colors block group/item"
                            >
                              <div className="flex items-center justify-between mb-0.5">
                                <span className="font-display text-sm font-medium text-ink group-hover/item:text-signal transition-colors">
                                  {child.label}
                                </span>
                                <span className="px-1.5 py-0.5 rounded bg-signal/10 text-signal font-mono text-[10px] font-bold uppercase">
                                  {child.badge}
                                </span>
                              </div>
                              <p className="text-[11px] text-muted leading-tight line-clamp-1">
                                {child.desc}
                              </p>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `text-[0.9375rem] link-quiet ${isActive ? 'text-signal font-medium' : 'text-ink-soft hover:text-ink'}`
                  }
                >
                  {item.label}
                </NavLink>
              );
            })}
            <button
              type="button"
              onClick={goToBooking}
              className="btn-header-cta cursor-pointer"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-butter shrink-0" aria-hidden="true" />
              <span>Book a free call</span>
              <span aria-hidden="true">→</span>
            </button>
          </nav>

          <button
            className="md:hidden label text-ink-soft py-2"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </header>

      {/* ── Mobile navigation ──────────────────────────────────── */}
      <div
        id="mobile-nav"
        aria-hidden={!menuOpen}
        className={`mobile-nav ${menuOpen ? 'mobile-nav-open' : ''} fixed inset-0 z-[99] bg-paper md:hidden pt-[5rem] flex flex-col`}
      >
        <nav aria-label="Mobile" className="flex-1 px-6 pt-6 flex flex-col overflow-y-auto">
          {NAV.map((item, i) => {
            if (item.children) {
              return (
                <div key={item.path} className="border-b border-rule py-3">
                  <Link
                    to={item.path}
                    className="font-display text-[2rem] leading-[1.25] flex items-baseline gap-5"
                    onClick={() => setMenuOpen(false)}
                  >
                    <span className="label text-muted">{String(i + 1).padStart(2, '0')}</span>
                    <span>{item.label}</span>
                  </Link>
                  <div className="pl-9 pt-2 pb-1 space-y-1.5">
                    {item.children.map((child) => (
                      <Link
                        key={child.path}
                        to={child.path}
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center justify-between text-xs font-mono text-ink-soft hover:text-signal py-1.5 border-b border-rule/30"
                      >
                        <span className="inline-flex items-center gap-1.5">
                          <span className="text-signal">↳</span>
                          <span>{child.label}</span>
                        </span>
                        <span className="px-1.5 py-0.5 rounded bg-signal/10 text-signal font-mono text-[10px] font-bold">
                          {child.badge}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className="font-display text-[2.25rem] leading-[1.25] py-3 border-b border-rule flex items-baseline gap-5"
              >
                <span className="label text-muted">{String(i + 1).padStart(2, '0')}</span>
                {item.label}
              </Link>
            );
          })}
          <button onClick={goToBooking} className="btn-primary w-full mt-6">
            Book a call
          </button>
          <p className="label text-muted mt-auto pb-6 pt-6">
            hello@uncodedhub.com · +91 86608 19023
          </p>
        </nav>
      </div>

      {/* ── Routes ─────────────────────────────────────────────── */}
      <main id="main" className="flex-1 pt-[4.25rem]">
        <Routes>
          <Route path="/" element={<Home onBook={goToBooking} />} />
          <Route
            path="/services"
            element={
              <Suspense fallback={null}>
                <Services onBook={goToBooking} />
              </Suspense>
            }
          />
          <Route
            path="/services/single-page-website"
            element={
              <Suspense fallback={null}>
                <SinglePageService onBook={goToBooking} />
              </Suspense>
            }
          />
          <Route
            path="/services/business-website"
            element={
              <Suspense fallback={null}>
                <BusinessWebsiteService onBook={goToBooking} />
              </Suspense>
            }
          />
          <Route
            path="/services/ecommerce-website"
            element={
              <Suspense fallback={null}>
                <EcommerceService onBook={goToBooking} />
              </Suspense>
            }
          />
          <Route
            path="/services/website-redesign"
            element={
              <Suspense fallback={null}>
                <WebsiteRedesignService onBook={goToBooking} />
              </Suspense>
            }
          />
          <Route
            path="/portfolio"
            element={
              <Suspense fallback={null}>
                <Work onBook={goToBooking} />
              </Suspense>
            }
          />
          <Route
            path="/about"
            element={
              <Suspense fallback={null}>
                <About onBook={goToBooking} />
              </Suspense>
            }
          />
          <Route
            path="/faq"
            element={
              <Suspense fallback={null}>
                <Faq onBook={goToBooking} />
              </Suspense>
            }
          />
          <Route
            path="/contact"
            element={
              <Suspense fallback={null}>
                <Contact />
              </Suspense>
            }
          />
          <Route
            path="/terms"
            element={
              <Suspense fallback={null}>
                <Terms />
              </Suspense>
            }
          />
          <Route
            path="/privacy"
            element={
              <Suspense fallback={null}>
                <Privacy />
              </Suspense>
            }
          />
          <Route
            path="/audit-checklist"
            element={
              <Suspense fallback={null}>
                <AuditChecklist />
              </Suspense>
            }
          />
          <Route
            path="/audit"
            element={
              <Suspense fallback={null}>
                <AuditChecklist />
              </Suspense>
            }
          />
          <Route
            path="/404"
            element={
              <Suspense fallback={null}>
                <NotFound />
              </Suspense>
            }
          />
          <Route
            path="/blog"
            element={
              <Suspense fallback={null}>
                <Blogs />
              </Suspense>
            }
          />
          <Route
            path="/blog/industries/:niche"
            element={
              <Suspense fallback={null}>
                <Blogs />
              </Suspense>
            }
          />
          <Route
            path="/blog/niche/:niche"
            element={
              <Suspense fallback={null}>
                <Blogs />
              </Suspense>
            }
          />
          <Route
            path="/blog/:slug"
            element={
              <Suspense fallback={null}>
                <BlogView />
              </Suspense>
            }
          />
          <Route
            path="/web-design"
            element={
              <Suspense fallback={null}>
                <WebDesignHub onBook={goToBooking} />
              </Suspense>
            }
          />
          <Route
            path="/web-design/"
            element={
              <Suspense fallback={null}>
                <WebDesignHub onBook={goToBooking} />
              </Suspense>
            }
          />
          <Route
            path="/alternatives"
            element={
              <Suspense fallback={null}>
                <AlternativesHub onBook={goToBooking} />
              </Suspense>
            }
          />
          <Route
            path="/alternatives/"
            element={
              <Suspense fallback={null}>
                <AlternativesHub onBook={goToBooking} />
              </Suspense>
            }
          />
          <Route
            path="/alternatives/:slug"
            element={
              <Suspense fallback={null}>
                <AlternativeLanding onBook={goToBooking} />
              </Suspense>
            }
          />
          <Route
            path="/alternatives/:slug/"
            element={
              <Suspense fallback={null}>
                <AlternativeLanding onBook={goToBooking} />
              </Suspense>
            }
          />
          <Route
            path="/solutions"
            element={
              <Suspense fallback={null}>
                <SolutionsHub onBook={goToBooking} />
              </Suspense>
            }
          />
          <Route
            path="/solutions/"
            element={
              <Suspense fallback={null}>
                <SolutionsHub onBook={goToBooking} />
              </Suspense>
            }
          />
          <Route
            path="/solutions/:slug"
            element={
              <Suspense fallback={null}>
                <SolutionLanding onBook={goToBooking} />
              </Suspense>
            }
          />
          <Route
            path="/solutions/:slug/"
            element={
              <Suspense fallback={null}>
                <SolutionLanding onBook={goToBooking} />
              </Suspense>
            }
          />
          <Route
            path="/markets"
            element={
              <Suspense fallback={null}>
                <GlobalHub onBook={goToBooking} />
              </Suspense>
            }
          />
          <Route
            path="/markets/"
            element={
              <Suspense fallback={null}>
                <GlobalHub onBook={goToBooking} />
              </Suspense>
            }
          />
          <Route
            path="/global"
            element={
              <Suspense fallback={null}>
                <GlobalHub onBook={goToBooking} />
              </Suspense>
            }
          />
          <Route
            path="/global/"
            element={
              <Suspense fallback={null}>
                <GlobalHub onBook={goToBooking} />
              </Suspense>
            }
          />
          <Route
            path="/markets/:market"
            element={
              <Suspense fallback={null}>
                <GlobalMarketLanding onBook={goToBooking} />
              </Suspense>
            }
          />
          <Route
            path="/markets/:market/"
            element={
              <Suspense fallback={null}>
                <GlobalMarketLanding onBook={goToBooking} />
              </Suspense>
            }
          />
          <Route
            path="/markets/:market/:city"
            element={
              <Suspense fallback={null}>
                <GlobalCityLanding onBook={goToBooking} />
              </Suspense>
            }
          />
          <Route
            path="/markets/:market/:city/"
            element={
              <Suspense fallback={null}>
                <GlobalCityLanding onBook={goToBooking} />
              </Suspense>
            }
          />
          <Route
            path="/global/:market"
            element={
              <Suspense fallback={null}>
                <GlobalMarketLanding onBook={goToBooking} />
              </Suspense>
            }
          />
          <Route
            path="/global/:market/"
            element={
              <Suspense fallback={null}>
                <GlobalMarketLanding onBook={goToBooking} />
              </Suspense>
            }
          />
          <Route
            path="/web-design/bangalore/"
            element={
              <Suspense fallback={null}>
                <BangaloreHub onBook={goToBooking} />
              </Suspense>
            }
          />
          <Route
            path="/web-design/bangalore/:locality/"
            element={
              <Suspense fallback={null}>
                <BangaloreLocalityLanding onBook={goToBooking} />
              </Suspense>
            }
          />
          <Route
            path="/web-design/bangalore/:locality/:niche/"
            element={
              <Suspense fallback={null}>
                <BangaloreLocalityLanding onBook={goToBooking} />
              </Suspense>
            }
          />
          <Route
            path="/web-design/:niche"
            element={
              <Suspense fallback={null}>
                <NicheLanding onBook={goToBooking} />
              </Suspense>
            }
          />
          <Route
            path="/for/:niche"
            element={
              <Suspense fallback={null}>
                <NicheLanding onBook={goToBooking} />
              </Suspense>
            }
          />
          <Route
            path="/services/:niche"
            element={
              <Suspense fallback={null}>
                <NicheLanding onBook={goToBooking} />
              </Suspense>
            }
          />
          <Route
            path="/team-outreach"
            element={
              <Suspense fallback={<div className="min-h-screen bg-[#090B10] flex items-center justify-center font-mono text-xs text-muted">Loading Outreach Command Center...</div>}>
                <TeamOutreach />
              </Suspense>
            }
          />
          <Route
            path="/team-outreach/"
            element={
              <Suspense fallback={<div className="min-h-screen bg-[#090B10] flex items-center justify-center font-mono text-xs text-muted">Loading Outreach Command Center...</div>}>
                <TeamOutreach />
              </Suspense>
            }
          />
          <Route
            path="/client-bonus"
            element={
              <Suspense fallback={null}>
                <ClientBonusDownload />
              </Suspense>
            }
          />
          <Route
            path="/client-bonus/"
            element={
              <Suspense fallback={null}>
                <ClientBonusDownload />
              </Suspense>
            }
          />
          <Route
            path="*"
            element={
              <Suspense fallback={null}>
                <NotFound />
              </Suspense>
            }
          />
        </Routes>
      </main>

      <SiteFooter />
      <ScrollToTop />
      <FloatingWhatsApp />
    </div>
  );
}
