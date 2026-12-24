import { useState, type FormEvent } from 'react';
import { PageMeta } from '../components/PageMeta';
import { SITE_CONFIG } from '../data/siteConfig';

export function CareersPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [discipline, setDiscipline] = useState('Software Engineering');
  const [portfolio, setPortfolio] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [savedLocally, setSavedLocally] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !email.includes('@')) {
      setError('Please enter your name and a valid email address.');
      return;
    }
    setError('');
    const record = {
      name: name.trim(),
      email: email.trim(),
      discipline,
      portfolio: portfolio.trim(),
      note: note.trim(),
      savedAt: new Date().toISOString(),
    };
    try {
      const existing = JSON.parse(localStorage.getItem('tpw_career_notes') || '[]');
      localStorage.setItem('tpw_career_notes', JSON.stringify([...existing, record]));
    } catch {
      // ignore storage errors
    }
    setSavedLocally(true);
  };

  return (
    <>
      <PageMeta
        title="Careers"
        description={`Working culture, engineering discipline, and future hiring roles at ${SITE_CONFIG.brandName} in Pune.`}
      />

      <section className="bg-white border-b border-[#DCE1E8] py-16 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <p className="font-mono text-xs text-[#3156D8] mb-4">Careers · {SITE_CONFIG.origin}</p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#191E26] max-w-3xl mb-6">
            People who care about how software works.
          </h1>
          <p className="text-base sm:text-lg text-[#525D6D] leading-relaxed max-w-2xl">
            No fabricated open roles are listed here. When actual positions open, they will appear
            below with clear responsibilities, engineering expectations, and location details.
          </p>
        </div>
      </section>

      <section className="bg-[#F2F4F7] py-16 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#DCE1E8] p-7">
              <p className="font-mono text-xs text-[#525D6D] mb-2">Current openings</p>
              <h2 className="font-display text-xl font-semibold text-[#191E26] mb-3">
                No published openings yet
              </h2>
              <p className="text-sm text-[#525D6D] leading-relaxed">
                This page is prepared to list verified full-time, contract, and internship roles.
                Manage listings through your future CMS or repository data module.
              </p>
            </div>

            <div className="bg-[#191E26] text-white p-7">
              <p className="font-mono text-xs text-[#C6F36B] mb-3">Disciplines we value</p>
              <ul className="space-y-2 text-sm text-[#F2F4F7]">
                <li>— Full-stack &amp; frontend engineering</li>
                <li>— Backend APIs &amp; database design</li>
                <li>— Mobile engineering (React Native / Flutter)</li>
                <li>— Product &amp; interface design</li>
                <li>— Applied AI &amp; workflow automation</li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#DCE1E8] p-7 sm:p-9">
            <p className="font-mono text-xs text-[#3156D8] mb-2">Draft Introduction Note</p>
            <h2 className="font-display text-2xl font-semibold text-[#191E26] mb-2">
              Share your work or area of interest
            </h2>
            <p className="text-sm text-[#525D6D] mb-6">
              Note: No live backend email delivery is connected in this preview. Submitting saves
              your draft locally in this browser only.
            </p>

            {savedLocally ? (
              <div className="border border-[#3156D8] bg-[#F2F4F7] p-6 space-y-3">
                <p className="font-display text-lg font-semibold text-[#191E26]">
                  Introduction draft saved locally
                </p>
                <p className="text-sm text-[#525D6D]">
                  No email was transmitted because an application backend is not yet connected.
                  Once {SITE_CONFIG.emailPlaceholder} is live, this form will submit directly to
                  your hiring inbox or ATS.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSavedLocally(false);
                    setName('');
                    setEmail('');
                    setPortfolio('');
                    setNote('');
                  }}
                  className="px-4 py-2 text-xs font-medium bg-[#191E26] text-white cursor-pointer"
                >
                  Prepare another draft
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="career-name" className="block text-xs font-mono text-[#525D6D] mb-1.5">
                      Full name *
                    </label>
                    <input
                      id="career-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-[#DCE1E8] bg-[#F2F4F7]/50 focus:bg-white focus:border-[#3156D8]"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="career-email" className="block text-xs font-mono text-[#525D6D] mb-1.5">
                      Email address *
                    </label>
                    <input
                      id="career-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-[#DCE1E8] bg-[#F2F4F7]/50 focus:bg-white focus:border-[#3156D8]"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="career-discipline" className="block text-xs font-mono text-[#525D6D] mb-1.5">
                      Discipline
                    </label>
                    <select
                      id="career-discipline"
                      value={discipline}
                      onChange={(e) => setDiscipline(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-[#DCE1E8] bg-[#F2F4F7]/50 focus:bg-white focus:border-[#3156D8]"
                    >
                      <option>Software Engineering</option>
                      <option>Frontend &amp; Web Engineering</option>
                      <option>Mobile Engineering</option>
                      <option>UI / UX &amp; Product Design</option>
                      <option>AI &amp; Automation</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="career-portfolio" className="block text-xs font-mono text-[#525D6D] mb-1.5">
                      GitHub or portfolio URL
                    </label>
                    <input
                      id="career-portfolio"
                      type="url"
                      value={portfolio}
                      onChange={(e) => setPortfolio(e.target.value)}
                      placeholder="https://"
                      className="w-full px-3.5 py-2.5 text-sm border border-[#DCE1E8] bg-[#F2F4F7]/50 focus:bg-white focus:border-[#3156D8]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="career-note" className="block text-xs font-mono text-[#525D6D] mb-1.5">
                    Short note about what you like building
                  </label>
                  <textarea
                    id="career-note"
                    rows={4}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-[#DCE1E8] bg-[#F2F4F7]/50 focus:bg-white focus:border-[#3156D8]"
                  />
                </div>

                {error && <p className="text-sm text-red-700 font-medium">{error}</p>}

                <button
                  type="submit"
                  className="px-6 py-3 bg-[#3156D8] text-white text-sm font-medium hover:bg-[#2645B5] transition-colors cursor-pointer"
                >
                  Save draft locally
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
