import {Link} from '../context/RouterContext';
import {ACCENT_THEMES, type AccentThemeId, useAccentTheme} from '../context/ThemeContext';
import {COMPANY_INFO, FOUNDER_INFO, PROJECTS} from '../data/companyData';
import {PrimaryLogoLockup} from './BrandMark';

export function Footer() {
  const {themeId, setThemeId} = useAccentTheme();
  const launchedProjects = PROJECTS.filter((p) => p.status === 'launched' && p.slug);

  return (
    <footer
      className="border-t border-[rgba(246,242,233,0.1)] text-[#B9A9FF] theme-transition overflow-hidden"
      style={{backgroundColor: '#12101F'}}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-5">
            <Link to="/" className="inline-block">
              <PrimaryLogoLockup tone="light" />
            </Link>
            <p className="text-sm font-medium text-[#F6F2E9]">{COMPANY_INFO.positioningTagline}</p>

            {/* Theme Quick-Switch in Footer */}
            <div className="pt-2 flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] text-[#A69FC4] mr-1">THEME</span>
              {(Object.keys(ACCENT_THEMES) as AccentThemeId[]).map((id) => {
                const t = ACCENT_THEMES[id];
                const active = themeId === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setThemeId(id)}
                    aria-label={`Switch theme to ${t.name}`}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#26223F] text-[#F6F2E9] border border-[var(--accent-secondary)]'
                        : 'text-[#A69FC4] hover:text-[#F6F2E9] border border-transparent'
                    }`}
                  >
                    {t.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <p className="font-mono text-xs text-[#F6F2E9]">PAGES</p>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-[#F6F2E9] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#F6F2E9] transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#F6F2E9] transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-[#F6F2E9] transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link to="/founder" className="hover:text-[#F6F2E9] transition-colors">
                  Founder
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#F6F2E9] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="font-mono text-xs text-[#F6F2E9]">LAUNCHED PRODUCTS</p>
            <ul className="space-y-2 text-sm">
              {launchedProjects.map((project) => (
                <li key={project.id}>
                  <Link
                    to={`/projects/${project.slug}`}
                    className="hover:text-[#F6F2E9] transition-colors"
                  >
                    {project.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <p className="font-mono text-xs text-[#F6F2E9]">FOUNDER PROFILES</p>
            <ul className="space-y-2 text-sm">
              {FOUNDER_INFO.profiles.map((profile) => (
                <li key={profile.label}>
                  <a
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#F6F2E9] transition-colors"
                  >
                    {profile.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Monumental Typographic Signature */}
        <div className="mt-14 pt-8 border-t border-[rgba(246,242,233,0.08)]">
          <p className="font-display text-[clamp(2rem,7.2vw,6.2rem)] font-bold tracking-tighter leading-none text-[#F6F2E9]/10 select-none whitespace-nowrap overflow-hidden">
            MARFANI TECHNOLOGIES
          </p>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#A69FC4]">
          <p>
            &copy; {new Date().getFullYear()} {COMPANY_INFO.name}. Founded by{' '}
            <Link to="/founder" className="text-[#F6F2E9] hover:underline underline-offset-4">
              {COMPANY_INFO.founder}
            </Link>
            .
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacy-policy" className="hover:text-[#F6F2E9] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-[#F6F2E9] transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
