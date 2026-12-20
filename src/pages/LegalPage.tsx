import { PageMeta } from '../components/PageMeta';
import { SITE_CONFIG } from '../data/siteConfig';

export function LegalPage({ type }: { type: 'privacy' | 'terms' }) {
  const isPrivacy = type === 'privacy';
  const title = isPrivacy ? 'Privacy Policy' : 'Terms of Use';

  return (
    <>
      <PageMeta
        title={title}
        description={`Draft ${title.toLowerCase()} template for ${SITE_CONFIG.brandName}. Review with legal counsel before production launch.`}
      />

      <section className="bg-white border-b border-[#DCE1E8] py-16 lg:py-24">
        <div className="max-w-[820px] mx-auto px-5 sm:px-8">
          <p className="font-mono text-xs text-[#3156D8] mb-3">Legal Template · Pending Legal Review</p>
          <h1 className="font-display text-4xl font-semibold tracking-[-0.025em] text-[#191E26] mb-6">
            {title}
          </h1>
          <p className="text-sm text-[#525D6D] leading-relaxed bg-[#F2F4F7] border border-[#DCE1E8] p-4 mb-10">
            Notice: This page is a starter structure for {SITE_CONFIG.legalNamePlaceholder} (
            {SITE_CONFIG.origin}). Confirm exact company details, data retention policies, and
            governing clauses with qualified legal counsel prior to publishing.
          </p>

          {isPrivacy ? (
            <div className="space-y-8 text-sm sm:text-base text-[#191E26]/90 leading-relaxed">
              <section>
                <h2 className="font-display text-xl font-semibold mb-2">1. Local preview behaviour</h2>
                <p className="text-[#525D6D]">
                  In this current build, form drafts entered on the Contact and Careers pages are
                  stored solely inside your browser’s local storage so you can revisit or download
                  them. No backend email submission or third-party analytics tracking is active.
                </p>
              </section>
              <section>
                <h2 className="font-display text-xl font-semibold mb-2">2. Information you provide</h2>
                <p className="text-[#525D6D]">
                  When a backend enquiry service is connected, clearly list what fields are
                  collected, why they are collected, how long they are retained, and how users can
                  request deletion via {SITE_CONFIG.emailPlaceholder}.
                </p>
              </section>
              <section>
                <h2 className="font-display text-xl font-semibold mb-2">3. Analytics &amp; cookies</h2>
                <p className="text-[#525D6D]">
                  Document any privacy-aware analytics or essential cookies adopted in production,
                  including consent mechanisms where required by applicable law.
                </p>
              </section>
            </div>
          ) : (
            <div className="space-y-8 text-sm sm:text-base text-[#191E26]/90 leading-relaxed">
              <section>
                <h2 className="font-display text-xl font-semibold mb-2">1. Informational purpose</h2>
                <p className="text-[#525D6D]">
                  Content on this website—including the Product Workbench, interactive product
                  planner, engineering notes, and demonstration/concept case studies—is provided
                  for general illustration and discussion. It does not constitute a binding quote
                  or professional guarantee.
                </p>
              </section>
              <section>
                <h2 className="font-display text-xl font-semibold mb-2">2. Intellectual property</h2>
                <p className="text-[#525D6D]">
                  Original site content, diagrams, and branding belong to{' '}
                  {SITE_CONFIG.legalNamePlaceholder} unless otherwise credited. Client project
                  ownership terms are governed strictly by individual written agreements.
                </p>
              </section>
              <section>
                <h2 className="font-display text-xl font-semibold mb-2">3. Contact</h2>
                <p className="text-[#525D6D]">
                  Questions regarding these terms may be directed to {SITE_CONFIG.emailPlaceholder}{' '}
                  at {SITE_CONFIG.addressPlaceholder}.
                </p>
              </section>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
