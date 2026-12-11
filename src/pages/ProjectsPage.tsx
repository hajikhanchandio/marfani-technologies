import {Breadcrumbs} from '../components/Breadcrumbs';
import {ProjectsSection} from '../components/ProjectsSection';
import {Link} from '../context/RouterContext';

export function ProjectsPage() {
  return (
    <div className="pt-28 pb-16 theme-transition" style={{backgroundColor: 'var(--bg-ink)'}}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Breadcrumbs
          items={[
            {name: 'Home', path: '/'},
            {name: 'Projects', path: '/projects'},
          ]}
        />

        <header className="max-w-4xl space-y-5 pb-10">
          <p className="font-mono text-xs tracking-[0.22em] text-[var(--accent-secondary)] uppercase">
            Digital Product Portfolio
          </p>
          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight leading-[1.03] text-[#F6F2E9] text-balance">
            AI Web Applications &amp; Digital Products
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#B9A9FF]">
            Explore launched public software products developed by Marfani Technologies—each with
            a dedicated overview and live web link—alongside software initiatives currently in active
            engineering.
          </p>
          <div className="pt-1 flex flex-wrap gap-4 text-sm">
            <Link
              to="/services"
              className="text-[var(--accent-secondary)] hover:underline underline-offset-4 font-medium"
            >
              View Engineering Capabilities
            </Link>
            <Link
              to="/founder"
              className="text-[#B9A9FF] hover:text-[#F6F2E9] hover:underline underline-offset-4 font-medium"
            >
              Meet Founder Haji Khan Chandio
            </Link>
          </div>
        </header>
      </div>

      <ProjectsSection isSubpage />
    </div>
  );
}
