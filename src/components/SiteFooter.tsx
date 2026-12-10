import { Link } from 'react-router-dom';
import { LogoMark } from './Logo';

/* ═══════════════════════════════════════════════════════════════════
   SITE FOOTER — UNCODED HUB (Editorial Raspberry Swiss System)
   Soft Grey (#E9E5DF) ground, Charcoal (#242024) type, Raspberry (#A71950) accents.
   ═══════════════════════════════════════════════════════════════════ */

export default function SiteFooter() {
  return (
    <footer className="bg-paper-sunk text-ink border-t border-rule-strong pt-16 sm:pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-10 pb-16 border-b border-rule-strong">
          {/* Column 1: Brand & Philosophy (spans 2 columns) */}
          <div className="lg:col-span-2">
            <Link
              to="/"
              className="inline-flex items-center gap-3 text-ink hover:text-signal transition-colors mb-4"
            >
              <LogoMark className="w-7 h-7 text-signal" />
              <span className="font-display text-xl tracking-tight font-medium">Uncoded Hub</span>
            </Link>
            <p className="text-muted text-sm leading-relaxed max-w-sm mb-4">
              Custom websites. Clear process. Direct founder involvement. Built by Deepak &amp;
              Geetha in Bengaluru, serving ambitious businesses across India and around the world.
            </p>
            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center -space-x-2">
                <img
                  src="/deepak.webp"
                  alt="Deepak"
                  className="w-8 h-8 rounded-full object-cover border border-signal/60"
                  width={32}
                  height={32}
                />
                <img
                  src="/geetha.webp"
                  alt="Geetha"
                  className="w-8 h-8 rounded-full object-cover border border-signal/60"
                  width={32}
                  height={32}
                />
              </div>
              <span className="text-xs font-mono text-ink-soft">Deepak &amp; Geetha · Founders</span>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blush border border-signal/20 text-xs font-mono text-signal-deep font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-signal" aria-hidden="true" />
              <span>Contractual 7-day sprint · On time or 100% free</span>
            </div>
          </div>

          {/* Column 2: Services & Packages */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-ink font-semibold mb-4">
              Services
            </h4>
            <ul className="space-y-2.5 text-xs font-sans text-muted">
              <li>
                <Link to="/services/" className="hover:text-signal transition-colors font-medium text-ink">
                  Services &amp; Pricing Hub
                </Link>
              </li>
              <li>
                <Link to="/services/single-page-website/" className="hover:text-signal transition-colors">
                  Single Page Website <span className="text-[10px] text-signal font-mono font-bold">3d</span>
                </Link>
              </li>
              <li>
                <Link to="/services/business-website/" className="hover:text-signal transition-colors">
                  Business Website <span className="text-[10px] text-signal font-mono font-bold">7d</span>
                </Link>
              </li>
              <li>
                <Link to="/services/ecommerce-website/" className="hover:text-signal transition-colors">
                  Custom Online Store <span className="text-[10px] text-signal font-mono font-bold">2-3w</span>
                </Link>
              </li>
              <li>
                <Link to="/services/website-redesign/" className="hover:text-signal transition-colors">
                  Website Redesign <span className="text-[10px] text-signal font-mono font-bold">5d</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Explore */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-ink font-semibold mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-xs font-sans text-muted">
              <li>
                <Link to="/portfolio/" className="hover:text-signal transition-colors">
                  Work &amp; 50 Live Concepts
                </Link>
              </li>
              <li>
                <Link to="/web-design/" className="hover:text-signal transition-colors">
                  Web Design Studio
                </Link>
              </li>
              <li>
                <Link to="/web-design/bangalore/" className="hover:text-signal transition-colors">
                  Bengaluru Local Studio
                </Link>
              </li>
              <li>
                <Link to="/markets/" className="hover:text-signal transition-colors">
                  Global Hub (20 Countries)
                </Link>
              </li>
              <li>
                <Link to="/alternatives/" className="hover:text-signal transition-colors">
                  Compare Alternatives
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Company */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-ink font-semibold mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-xs font-sans text-muted">
              <li>
                <Link to="/about/" className="hover:text-signal transition-colors">
                  About Deepak &amp; Geetha
                </Link>
              </li>
              <li>
                <Link to="/faq/" className="hover:text-signal transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link to="/blog/" className="hover:text-signal transition-colors">
                  Articles &amp; Field Notes
                </Link>
              </li>
              <li>
                <Link to="/terms/" className="hover:text-signal transition-colors">
                  Terms &amp; Guarantee
                </Link>
              </li>
              <li>
                <Link to="/privacy/" className="hover:text-signal transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/audit-checklist/" className="hover:text-signal transition-colors">
                  10-Point Website Audit
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5: Get in Touch */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-ink font-semibold mb-4">
              Get in Touch
            </h4>
            <ul className="space-y-2.5 text-xs font-sans text-muted">
              <li>
                <a
                  href="https://wa.me/918660819023?text=Hi%20Deepak%20and%20Geetha,%20I'd%20like%20to%20discuss%20a%20website%20for%20my%20business."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-signal transition-colors inline-flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" aria-hidden="true" />
                  <span>WhatsApp Co-Founders</span>
                </a>
              </li>
              <li>
                <a href="mailto:hello@uncodedhub.com" className="hover:text-signal transition-colors">
                  hello@uncodedhub.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+918660819023"
                  className="hover:text-signal transition-colors font-mono"
                >
                  +91 86608 19023
                </a>
              </li>
              <li className="pt-2 text-muted text-xs leading-relaxed">
                <a
                  href="https://maps.app.goo.gl/fwvgEPkguRSfkcC49"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-signal transition-colors group flex items-start gap-1.5"
                  title="View Uncoded Hub on Google Maps"
                >
                  <span className="text-signal mt-0.5 font-mono" aria-hidden="true">→</span>
                  <span>
                    13th Cross Rd, Basavanagara,<br />
                    Bengaluru, Karnataka 560037
                  </span>
                </a>
              </li>
              <li className="pt-2">
                <Link
                  to="/contact/#book"
                  className="inline-flex items-center gap-1 text-signal hover:text-signal-deep font-semibold font-mono text-[11px]"
                >
                  <span>Book Free 20-Min Call →</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-muted">
          <p>© {new Date().getFullYear()} Uncoded Hub. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/terms/" className="hover:text-signal transition-colors">
              Terms
            </Link>
            <Link to="/privacy/" className="hover:text-signal transition-colors">
              Privacy
            </Link>
            <Link to="/sitemap.xml" className="hover:text-signal transition-colors">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
