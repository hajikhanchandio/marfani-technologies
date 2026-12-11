import {ArrowUpRight} from 'lucide-react';
import {AboutSection} from '../components/AboutSection';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {VisionSection} from '../components/VisionSection';
import {Link} from '../context/RouterContext';
import {COMPANY_INFO} from '../data/companyData';

export function AboutPage() {
  return (
    <div className="pt-28 pb-12 theme-transition" style={{backgroundColor: 'var(--bg-ink)'}}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Breadcrumbs
          items={[
            {name: 'Home', path: '/'},
            {name: 'About', path: '/about'},
          ]}
        />

        <header className="max-w-4xl space-y-6 pb-12">
          <p className="font-mono text-xs tracking-[0.22em] text-[var(--accent-secondary)] uppercase">
            {COMPANY_INFO.companyType}
          </p>
          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight leading-[1.03] text-[#F6F2E9] text-balance">
            About Marfani Technologies
          </h1>
          <p className="text-lg sm:text-xl font-medium text-[#F6F2E9]">
            {COMPANY_INFO.positioningTagline}
          </p>
          <p className="text-base sm:text-lg leading-relaxed text-[#B9A9FF]">
            Marfani Technologies is an independently founded technology brand created by{' '}
            <Link to="/founder" className="text-[#F6F2E9] underline underline-offset-4 hover:text-[var(--accent-secondary)]">
              {COMPANY_INFO.founder}
            </Link>{' '}
            to focus on artificial intelligence development, full-stack web software engineering,
            and original digital products built directly for the modern web.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap"
              style={{
                backgroundColor: 'var(--accent-secondary)',
                color: 'var(--accent-secondary-text, #171526)',
              }}
            >
              <span>Explore Launched Products</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold border border-[rgba(246,242,233,0.16)] bg-[#1E1B33] text-[#F6F2E9] hover:border-[var(--accent-primary)] transition-colors whitespace-nowrap"
            >
              <span>View Engineering Services</span>
            </Link>
          </div>
        </header>
      </div>

      <AboutSection isSubpage />
      <VisionSection />
    </div>
  );
}
