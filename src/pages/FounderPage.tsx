import {ArrowUpRight, Briefcase, Github, Globe, Youtube} from 'lucide-react';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {Link} from '../context/RouterContext';
import {COMPANY_INFO, FOUNDER_INFO, PROJECTS} from '../data/companyData';

const PROFILE_ICONS = {
  Portfolio: Globe,
  GitHub: Github,
  Fiverr: Briefcase,
  'YouTube · Haji Next': Youtube,
} as const;

export function FounderPage() {
  const launchedProjects = PROJECTS.filter((p) => p.status === 'launched' && p.slug);

  return (
    <div className="pt-28 pb-24 theme-transition" style={{backgroundColor: 'var(--bg-ink)'}}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-20">
        <div>
          <Breadcrumbs
            items={[
              {name: 'Home', path: '/'},
              {name: 'Founder', path: '/founder'},
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Verified Founder Portrait */}
            <div className="lg:col-span-5 relative">
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -top-4 -left-4 w-full h-full rounded-3xl border border-[var(--accent-primary)]/40"
              />
              <div className="relative rounded-3xl overflow-hidden bg-[#171526] border border-[rgba(246,242,233,0.14)] aspect-[4/5] max-w-md mx-auto lg:max-w-none">
                <img
                  src={FOUNDER_INFO.portraitPath}
                  alt="Haji Khan Chandio, Founder and CEO of Marfani Technologies"
                  width={640}
                  height={627}
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171526]/90 via-transparent to-transparent"
                />
                <div className="absolute bottom-6 left-6 right-6">
                  <p
                    className="font-mono text-xs tracking-wider mb-1"
                    style={{color: 'var(--accent-secondary)'}}
                  >
                    FOUNDER &amp; CEO
                  </p>
                  <p className="font-display text-2xl font-bold text-[#F6F2E9]">
                    {FOUNDER_INFO.name}
                  </p>
                </div>
              </div>
            </div>

            {/* Founder Biography & Official Profiles */}
            <div className="lg:col-span-7 space-y-7">
              <div className="space-y-4">
                <p className="font-mono text-xs tracking-[0.22em] text-[var(--accent-secondary)] uppercase">
                  Leadership &amp; Engineering
                </p>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F6F2E9]">
                  {FOUNDER_INFO.name}
                </h1>
                <p className="text-base sm:text-lg font-semibold text-[var(--accent-secondary)]">
                  {FOUNDER_INFO.title}
                </p>
                <p className="text-sm text-[#B9A9FF]">{FOUNDER_INFO.positioning}</p>
              </div>

              <blockquote className="py-5 border-y border-[rgba(246,242,233,0.12)] font-display text-xl sm:text-2xl font-medium leading-snug text-[#F6F2E9]">
                &ldquo;{FOUNDER_INFO.quote}&rdquo;
              </blockquote>

              <div className="space-y-4 text-base leading-relaxed text-[#B9A9FF]">
                {FOUNDER_INFO.bioParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
                <p>
                  Through{' '}
                  <Link to="/about" className="text-[#F6F2E9] hover:underline underline-offset-4">
                    {COMPANY_INFO.name}
                  </Link>
                  , his work spans full-stack TypeScript web platforms, applied AI assistants,
                  computer vision utilities, and digital product experiments built under the guiding
                  ethos: <strong className="text-[#F6F2E9]">{COMPANY_INFO.positioningTagline}</strong>
                </p>
              </div>

              <div className="pt-2 space-y-3">
                <h2 className="font-mono text-xs tracking-wider text-[#A69FC4] uppercase">
                  Official Profiles &amp; Channels
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {FOUNDER_INFO.profiles.map((profile) => {
                    const Icon =
                      PROFILE_ICONS[profile.label as keyof typeof PROFILE_ICONS] ?? Globe;
                    return (
                      <a
                        key={profile.label}
                        href={profile.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group p-4 rounded-xl bg-[#1E1B33]/85 border border-[rgba(246,242,233,0.11)] hover:border-[var(--accent-secondary)] transition-colors flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <Icon
                            className="w-4 h-4 shrink-0"
                            style={{color: 'var(--accent-secondary)'}}
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#F6F2E9] truncate">
                              {profile.label}
                            </p>
                            <p className="text-xs text-[#A69FC4] truncate">{profile.displayUrl}</p>
                          </div>
                        </div>
                        <ArrowUpRight
                          className="w-4 h-4 text-[#A69FC4] group-hover:text-[#F6F2E9] shrink-0 transition-colors"
                          aria-hidden="true"
                        />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Products Created Under Marfani Technologies */}
        <section
          aria-labelledby="founder-projects-heading"
          className="pt-14 border-t border-[rgba(246,242,233,0.1)] space-y-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2
              id="founder-projects-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-[#F6F2E9]"
            >
              Software Products Built at Marfani Technologies
            </h2>
            <Link
              to="/contact"
              className="text-sm font-semibold text-[var(--accent-secondary)] hover:underline underline-offset-4"
            >
              Send an inquiry →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {launchedProjects.map((project) => (
              <Link
                key={project.id}
                to={`/projects/${project.slug}`}
                className="group rounded-2xl border border-[rgba(246,242,233,0.12)] bg-[#1E1B33]/75 p-5 hover:border-[var(--accent-primary)] transition-colors flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <span className="font-mono text-xs text-[var(--accent-secondary)]">
                    {project.index} · {project.discipline}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-[#F6F2E9] group-hover:text-[var(--accent-secondary)] transition-colors">
                    {project.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#B9A9FF] leading-relaxed">
                    {project.description}
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#F6F2E9] inline-flex items-center gap-1 pt-2">
                  <span>View Product Page</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
