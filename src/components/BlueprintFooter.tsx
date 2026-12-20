import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowUp, ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { SITE_CONFIG } from '../data/siteConfig';
import { SERVICES } from '../data/services';

function BlueprintBackdrop() {
  return (
    <div className="pointer-events-none select-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Subtle architectural drafting grid */}
      <div className="absolute inset-0 workshop-grid-dark opacity-70" />

      {/* Restrained geometric drawing fragments & registration marks */}
      <svg
        viewBox="0 0 1440 720"
        preserveAspectRatio="xMidYMin slice"
        className="w-full h-full opacity-[0.14]"
        fill="none"
      >
        {/* Top measurement tick strip */}
        <line x1="0" y1="24" x2="1440" y2="24" stroke="#AEB6C2" strokeWidth="1" />
        {Array.from({ length: 37 }).map((_, i) => (
          <line
            key={i}
            x1={i * 40}
            y1={i % 4 === 0 ? 12 : 18}
            x2={i * 40}
            y2={24}
            stroke="#AEB6C2"
            strokeWidth="1"
          />
        ))}

        {/* Right-side faint blueprint geometric frame */}
        <circle cx="1180" cy="180" r="140" stroke="#3156D8" strokeWidth="1" strokeDasharray="5 7" />
        <circle cx="1180" cy="180" r="88" stroke="#AEB6C2" strokeWidth="0.75" />
        <line x1="1010" y1="180" x2="1350" y2="180" stroke="#AEB6C2" strokeWidth="0.75" strokeDasharray="4 6" />
        <line x1="1180" y1="40" x2="1180" y2="340" stroke="#AEB6C2" strokeWidth="0.75" strokeDasharray="4 6" />
        <rect x="1118" y="118" width="124" height="124" stroke="#C6F36B" strokeWidth="0.75" strokeOpacity="0.6" />
      </svg>
    </div>
  );
}

function FooterLink({ to, label }: { to: string; label: string }) {
  return (
    <Link
      to={to}
      className="group relative inline-flex items-center gap-1.5 text-sm text-[#F2F4F7]/90 hover:text-white transition-colors py-0.5"
    >
      <span className="relative">
        {label}
        <span
          aria-hidden="true"
          className="absolute left-0 right-0 -bottom-0.5 h-[1px] bg-[#C6F36B] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-200"
        />
      </span>
      <ArrowUpRight
        className="w-3.5 h-3.5 text-white/30 group-hover:text-[#C6F36B] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
    </Link>
  );
}

export function BlueprintFooter() {
  const prefersReducedMotion = useReducedMotion();
  const currentYear = new Date().getFullYear();

  const hasRealEmail =
    SITE_CONFIG.emailPlaceholder && !SITE_CONFIG.emailPlaceholder.startsWith('[');
  const hasRealPhone =
    SITE_CONFIG.phonePlaceholder && !SITE_CONFIG.phonePlaceholder.startsWith('[');

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <footer className="relative bg-[#191E26] text-[#F2F4F7] border-t border-white/15 overflow-hidden">
      <BlueprintBackdrop />

      <div className="relative max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Top coordinate / blueprint sheet reference bar */}
        <div className="pt-10 pb-6 flex flex-wrap items-center justify-between gap-3 border-b border-white/12 font-mono text-[10px] tracking-[0.08em] text-[#AEB6C2] uppercase">
          <span>Blueprint Sheet · Final Specification</span>
          <span className="tabular-nums">Ref: Pune / 18.5204° N, 73.8567° E</span>
        </div>

        {/* Opening Project Invitation */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="py-14 lg:py-20 border-b border-white/12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <p className="font-mono text-[11px] tracking-[0.08em] uppercase text-[#C6F36B] mb-4">
                Start a Conversation
              </p>
              <h2 className="font-display text-[clamp(2.35rem,5.4vw,4.75rem)] font-semibold tracking-[-0.03em] leading-[1.02] text-white">
                What should we build next?
              </h2>
            </div>

            <div className="lg:col-span-4 space-y-6">
              <p className="text-sm sm:text-base text-[#AEB6C2] leading-relaxed">
                Every useful product begins with a clear problem and a thoughtful conversation.
                Tell us what you have in mind.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#3156D8] text-white font-mono text-xs font-medium tracking-[0.06em] uppercase hover:bg-white hover:text-[#191E26] transition-colors whitespace-nowrap"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#C6F36B] group-hover:text-[#3156D8] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  to="/services"
                  className="group inline-flex items-center gap-2 py-2 font-mono text-xs tracking-[0.05em] uppercase text-[#F2F4F7] border-b border-white/30 hover:border-[#C6F36B] hover:text-[#C6F36B] transition-colors whitespace-nowrap"
                >
                  <span>Explore Our Capabilities</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Modular Engineering Information Blocks */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 border-b border-white/12 divide-y md:divide-y-0 md:gap-0"
        >
          {/* BLOCK A — COMPANY */}
          <div className="lg:col-span-4 py-10 lg:pr-8 lg:border-r border-white/12 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <span className="font-mono text-[10px] tracking-[0.08em] text-[#AEB6C2] uppercase block">
                Block A · Company
              </span>
              <Link to="/" className="inline-flex items-center gap-3 group">
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 26 26"
                  fill="none"
                  aria-hidden="true"
                  className="shrink-0"
                >
                  <rect
                    x="0.75"
                    y="0.75"
                    width="24.5"
                    height="24.5"
                    fill="#191E26"
                    stroke="rgba(255,255,255,0.32)"
                    strokeWidth="1.25"
                  />
                  <rect x="5" y="5" width="7" height="16" fill="#FFFFFF" />
                  <rect x="14" y="5" width="7" height="7" fill="#3156D8" />
                  <rect x="14" y="14" width="7" height="7" fill="#C6F36B" />
                </svg>
                <span className="font-display text-xl font-semibold tracking-tight text-white group-hover:text-[#C6F36B] transition-colors">
                  {SITE_CONFIG.brandName}
                </span>
              </Link>
              <p className="font-mono text-[10px] tracking-[0.08em] text-[#C6F36B] uppercase">
                Product Engineering Studio
              </p>
              <p className="text-sm text-[#AEB6C2] leading-relaxed max-w-xs">
                {SITE_CONFIG.footerSignature}
              </p>
            </div>
            <p className="font-mono text-[11px] tracking-[0.06em] text-white/80 uppercase">
              {SITE_CONFIG.origin}
            </p>
          </div>

          {/* BLOCK B — EXPLORE */}
          <div className="lg:col-span-2 py-10 md:pl-8 lg:px-7 lg:border-r border-white/12">
            <h3 className="font-mono text-[10px] tracking-[0.08em] text-[#AEB6C2] uppercase mb-5">
              Block B · Explore
            </h3>
            <ul className="space-y-2.5">
              <li><FooterLink to="/about" label="About" /></li>
              <li><FooterLink to="/services" label="Capabilities" /></li>
              <li><FooterLink to="/solutions" label="Solutions" /></li>
              <li><FooterLink to="/approach" label="Our Approach" /></li>
              <li><FooterLink to="/work" label="Selected Work" /></li>
              <li><FooterLink to="/insights" label="Engineering Notes" /></li>
            </ul>
          </div>

          {/* BLOCK C — EXPERTISE */}
          <div className="lg:col-span-3 py-10 lg:px-7 md:border-t lg:border-t-0 lg:border-r border-white/12">
            <h3 className="font-mono text-[10px] tracking-[0.08em] text-[#AEB6C2] uppercase mb-5">
              Block C · Expertise
            </h3>
            <ul className="space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <FooterLink to={`/services/${service.slug}`} label={service.shortTitle} />
                </li>
              ))}
            </ul>
          </div>

          {/* BLOCK D — CONTACT */}
          <div className="lg:col-span-3 py-10 md:pl-8 lg:pl-7 md:border-t lg:border-t-0 border-white/12 flex flex-col justify-between gap-6">
            <div>
              <h3 className="font-mono text-[10px] tracking-[0.08em] text-[#AEB6C2] uppercase mb-5">
                Block D · Contact
              </h3>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="font-mono text-[10px] text-[#AEB6C2] uppercase mb-0.5">Email</p>
                  {hasRealEmail ? (
                    <a
                      href={`mailto:${SITE_CONFIG.emailPlaceholder}`}
                      className="text-white hover:text-[#C6F36B] transition-colors break-all"
                    >
                      {SITE_CONFIG.emailPlaceholder}
                    </a>
                  ) : (
                    <Link
                      to="/contact"
                      className="text-white/85 hover:text-[#C6F36B] transition-colors font-mono text-xs break-all"
                    >
                      {SITE_CONFIG.emailPlaceholder}
                    </Link>
                  )}
                </div>

                <div>
                  <p className="font-mono text-[10px] text-[#AEB6C2] uppercase mb-0.5">Phone</p>
                  {hasRealPhone ? (
                    <a
                      href={`tel:${SITE_CONFIG.phonePlaceholder}`}
                      className="text-white hover:text-[#C6F36B] transition-colors tabular-nums"
                    >
                      {SITE_CONFIG.phonePlaceholder}
                    </a>
                  ) : (
                    <p className="text-white/85 font-mono text-xs tabular-nums">
                      {SITE_CONFIG.phonePlaceholder}
                    </p>
                  )}
                </div>

                <div>
                  <p className="font-mono text-[10px] text-[#AEB6C2] uppercase mb-0.5">Address</p>
                  <p className="text-white/80 text-xs leading-relaxed">
                    {SITE_CONFIG.addressPlaceholder}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10">
              <p className="font-mono text-[10px] text-[#AEB6C2] uppercase mb-2">
                Channels
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-mono">
                {SITE_CONFIG.socialLinks.map((social) =>
                  social.href ? (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="text-white hover:text-[#C6F36B] inline-flex items-center gap-1 transition-colors"
                    >
                      {social.label}
                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </a>
                  ) : (
                    <span
                      key={social.label}
                      title={social.note}
                      className="text-[#AEB6C2]/80"
                    >
                      {social.label}
                    </span>
                  )
                )}
              </div>
              <p className="text-[10px] font-mono text-[#AEB6C2]/70 mt-1.5">
                Social URLs pending verification
              </p>
            </div>
          </div>
        </motion.div>

        {/* SIGNATURE PROJECT SPECIFICATION LABEL */}
        <div className="py-8 border-b border-white/12">
          <div className="border border-white/18 bg-[#232A35]/45 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/15 font-mono text-[11px]">
            <div className="px-5 py-4">
              <span className="text-[10px] text-[#AEB6C2] uppercase block mb-1">Sheet Title</span>
              <span className="text-white tracking-[0.04em]">PROJECT STUDIO</span>
            </div>
            <div className="px-5 py-4">
              <span className="text-[10px] text-[#AEB6C2] uppercase block mb-1">Location</span>
              <span className="text-white tracking-[0.04em]">PUNE, INDIA</span>
            </div>
            <div className="px-5 py-4 sm:border-t lg:border-t-0 border-white/15">
              <span className="text-[10px] text-[#AEB6C2] uppercase block mb-1">Focus</span>
              <span className="text-white tracking-[0.04em]">PRODUCT ENGINEERING</span>
            </div>
            <div className="px-5 py-4 sm:border-t lg:border-t-0 border-white/15">
              <span className="text-[10px] text-[#AEB6C2] uppercase block mb-1">Approach</span>
              <span className="text-[#C6F36B] tracking-[0.04em]">
                THINK / DESIGN / BUILD / IMPROVE
              </span>
            </div>
          </div>
        </div>

        {/* BOTTOM FOOTER STRIP */}
        <div className="py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 font-mono text-[11px] tracking-[0.04em] text-[#AEB6C2]">
          <div className="tabular-nums">
            © {currentYear} {SITE_CONFIG.legalNamePlaceholder}
          </div>

          <div className="uppercase text-white/80">
            {SITE_CONFIG.origin}
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 uppercase">
            <Link to="/privacy" className="hover:text-white transition-colors">
              Privacy
            </Link>
            <span className="text-white/25" aria-hidden="true">|</span>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms
            </Link>
            <span className="text-white/25" aria-hidden="true">|</span>
            <button
              type="button"
              onClick={handleBackToTop}
              className="group inline-flex items-center gap-1.5 text-white hover:text-[#C6F36B] transition-colors cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp
                className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
