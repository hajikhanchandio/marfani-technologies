import {ArrowLeft, ArrowUpRight, CheckCircle2} from 'lucide-react';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {ProjectMockup} from '../components/ProjectMockups';
import {Link} from '../context/RouterContext';
import {COMPANY_INFO, PROJECTS, type ProjectItem} from '../data/companyData';

export function ProjectDetailPage({slug}: {slug: string}) {
  const launchedProjects = PROJECTS.filter((p) => p.status === 'launched' && p.slug);
  const project: ProjectItem | undefined = launchedProjects.find((p) => p.slug === slug);

  if (!project) {
    return null;
  }

  const relatedProjects = launchedProjects.filter((p) => p.slug !== slug);

  return (
    <article className="pt-28 pb-24 theme-transition" style={{backgroundColor: 'var(--bg-ink)'}}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-16">
        <div>
          <Breadcrumbs
            items={[
              {name: 'Home', path: '/'},
              {name: 'Projects', path: '/projects'},
              {name: project.name, path: `/projects/${project.slug}`},
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-[#B9A9FF]">
                <span className="text-[var(--accent-secondary)] font-semibold">
                  {project.index}
                </span>
                <span aria-hidden="true">·</span>
                <span>Launched Product</span>
                <span aria-hidden="true">·</span>
                <span>{project.discipline}</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.03] text-[#F6F2E9] text-balance">
                {project.name}
              </h1>

              <p className="text-lg leading-relaxed text-[#B9A9FF]">{project.description}</p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                {project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap"
                    style={{
                      backgroundColor: 'var(--accent-primary)',
                      color: 'var(--accent-primary-text, #F6F2E9)',
                    }}
                  >
                    <span>Launch Live Application</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}

                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold border border-[rgba(246,242,233,0.16)] bg-[#1E1B33] text-[#F6F2E9] hover:border-[var(--accent-secondary)] transition-colors whitespace-nowrap"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>All Projects</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ProjectMockup variant={project.visualVariant} monogram={project.monogram} />
            </div>
          </div>
        </div>

        {/* Product Overview & Technical Focus */}
        <section
          aria-labelledby="project-overview-heading"
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-14 border-t border-[rgba(246,242,233,0.1)]"
        >
          <div className="lg:col-span-7 space-y-5">
            <h2
              id="project-overview-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-[#F6F2E9]"
            >
              Product Overview
            </h2>
            <div className="space-y-4 text-base leading-relaxed text-[#B9A9FF]">
              {(project.overviewParagraphs ?? [project.description]).map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-[rgba(246,242,233,0.12)] bg-[#1E1B33]/80 p-6 space-y-5">
            <h3 className="font-display text-lg font-semibold text-[#F6F2E9]">
              Core Product Highlights
            </h3>
            <ul className="space-y-3">
              {(project.focusAreas ?? []).map((area) => (
                <li key={area} className="flex items-start gap-2.5 text-sm text-[#B9A9FF]">
                  <CheckCircle2
                    className="w-4 h-4 shrink-0 mt-0.5"
                    style={{color: 'var(--accent-secondary)'}}
                    aria-hidden="true"
                  />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
            <div className="pt-4 border-t border-white/10 text-xs text-[#A69FC4] space-y-1">
              <p>
                Built independently by{' '}
                <Link to="/founder" className="text-[#F6F2E9] hover:underline underline-offset-4">
                  {COMPANY_INFO.founder}
                </Link>{' '}
                at{' '}
                <Link to="/about" className="text-[#F6F2E9] hover:underline underline-offset-4">
                  {COMPANY_INFO.name}
                </Link>
                .
              </p>
              {project.url && (
                <p className="font-mono text-[11px] truncate">
                  Verified URL: {project.url}
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Cross-linking to other launched projects */}
        <section
          aria-labelledby="more-projects-heading"
          className="pt-14 border-t border-[rgba(246,242,233,0.1)] space-y-6"
        >
          <div className="flex items-center justify-between gap-4">
            <h2 id="more-projects-heading" className="font-display text-2xl font-bold text-[#F6F2E9]">
              More Launched Products
            </h2>
            <Link
              to="/contact"
              className="text-xs sm:text-sm font-semibold text-[var(--accent-secondary)] hover:underline underline-offset-4"
            >
              Collaborate with us →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedProjects.map((rel) => (
              <Link
                key={rel.id}
                to={`/projects/${rel.slug}`}
                className="group rounded-2xl border border-[rgba(246,242,233,0.1)] bg-[#1A172C]/75 p-5 hover:border-[var(--accent-secondary)] transition-colors flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <span className="font-mono text-xs text-[var(--accent-secondary)]">
                    {rel.index} · {rel.discipline}
                  </span>
                  <h3 className="font-display text-xl font-semibold text-[#F6F2E9] group-hover:text-[var(--accent-secondary)] transition-colors">
                    {rel.name}
                  </h3>
                  <p className="text-sm text-[#B9A9FF] leading-relaxed">{rel.description}</p>
                </div>
                <span className="text-xs font-semibold text-[#F6F2E9] inline-flex items-center gap-1">
                  <span>View Details</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
