import {ArrowUpRight, Check} from 'lucide-react';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {ExpertiseSection} from '../components/ExpertiseSection';
import {Link, useRouter} from '../context/RouterContext';
import {EXPERTISE_ITEMS} from '../data/companyData';

export function ServicesPage() {
  const {navigate} = useRouter();

  const handleInquiry = (subject: string) => {
    navigate(`/contact?subject=${encodeURIComponent(subject)}`);
  };

  return (
    <div className="pt-28 pb-16 theme-transition" style={{backgroundColor: 'var(--bg-ink)'}}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Breadcrumbs
          items={[
            {name: 'Home', path: '/'},
            {name: 'Services', path: '/services'},
          ]}
        />

        <header className="max-w-4xl space-y-6 pb-14">
          <p className="font-mono text-xs tracking-[0.22em] text-[var(--accent-secondary)] uppercase">
            Engineering &amp; AI Capabilities
          </p>
          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight leading-[1.03] text-[#F6F2E9] text-balance">
            AI Development &amp; Software Engineering Services
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#B9A9FF]">
            Marfani Technologies builds practical AI web applications, full-stack TypeScript
            platforms, and custom software workflows—combining clear visual craft with reliable
            server-side engineering.
          </p>
        </header>
      </div>

      <ExpertiseSection onSelectExpertise={handleInquiry} isSubpage />

      {/* Detailed Breakdown Matrix for Crawlability & Depth */}
      <section
        aria-labelledby="service-overview-heading"
        className="py-20 border-t border-[rgba(246,242,233,0.1)]"
        style={{backgroundColor: 'var(--bg-ink)'}}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="max-w-2xl">
            <h2
              id="service-overview-heading"
              className="font-display text-2xl sm:text-4xl font-bold text-[#F6F2E9]"
            >
              Focused Technical Disciplines
            </h2>
            <p className="mt-3 text-base text-[#B9A9FF]">
              Every capability listed below directly reflects the technologies powering our public
              software products and custom development work.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {EXPERTISE_ITEMS.map((service) => (
              <article
                key={service.id}
                className="rounded-2xl border border-[rgba(246,242,233,0.12)] bg-[#1E1B33]/75 p-6 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-[var(--accent-secondary)]">{service.index}</span>
                    <span className="text-[#A69FC4]">{service.tag}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#F6F2E9]">
                    {service.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#B9A9FF]">{service.summary}</p>
                  <ul className="space-y-2 pt-1">
                    {service.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-2 text-xs sm:text-sm text-[#F6F2E9]">
                        <Check
                          className="w-4 h-4 shrink-0 mt-0.5"
                          style={{color: 'var(--accent-secondary)'}}
                          aria-hidden="true"
                        />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to={`/contact?subject=${encodeURIComponent(`Engineering Inquiry: ${service.title}`)}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-secondary)] hover:underline underline-offset-4"
                >
                  <span>Request a conversation</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
