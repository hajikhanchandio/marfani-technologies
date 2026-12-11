import {ArrowUpRight} from 'lucide-react';
import {motion} from 'motion/react';
import {type PointerEvent, type ReactNode, useEffect, useState} from 'react';
import {Link} from '../context/RouterContext';
import {useAccentTheme} from '../context/ThemeContext';
import {PROJECTS} from '../data/companyData';
import {ProjectMockup} from './ProjectMockups';

function InteractiveSpotlightCard({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const [pointerEnabled, setPointerEnabled] = useState(false);

  useEffect(() => {
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setPointerEnabled(!coarse && !reduced);
  }, []);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!pointerEnabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = ((y / rect.height) - 0.5) * -3.5;
    const ry = ((x / rect.width) - 0.5) * 4.5;
    e.currentTarget.style.setProperty('--card-mx', `${x}px`);
    e.currentTarget.style.setProperty('--card-my', `${y}px`);
    e.currentTarget.style.setProperty('--card-rx', `${rx.toFixed(2)}deg`);
    e.currentTarget.style.setProperty('--card-ry', `${ry.toFixed(2)}deg`);
  };

  const handlePointerLeave = (e: PointerEvent<HTMLDivElement>) => {
    if (!pointerEnabled) return;
    e.currentTarget.style.setProperty('--card-rx', '0deg');
    e.currentTarget.style.setProperty('--card-ry', '0deg');
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`group relative transition-transform duration-300 ease-out will-change-transform ${className}`}
      style={{
        transform:
          'perspective(1100px) rotateX(var(--card-rx, 0deg)) rotateY(var(--card-ry, 0deg))',
      }}
    >
      {/* Cursor-reactive subtle lighting sheen */}
      {pointerEnabled && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20"
          style={{
            background:
              'radial-gradient(360px circle at var(--card-mx, 50%) var(--card-my, 50%), var(--accent-glow), transparent 65%)',
            mixBlendMode: 'screen',
          }}
        />
      )}
      {children}
    </div>
  );
}

export function ProjectsSection({isSubpage = false}: {isSubpage?: boolean}) {
  const {theme} = useAccentTheme();
  const launchedProjects = PROJECTS.filter((p) => p.status === 'launched' && p.url);
  const developmentProjects = PROJECTS.filter((p) => p.status === 'development');

  const isLightPrimary = theme.id === 'acid-cobalt' || theme.id === 'champagne-graphite';

  return (
    <section
      id="projects"
      className={`border-t border-[rgba(246,242,233,0.1)] theme-transition ${
        isSubpage ? 'py-14 sm:py-20' : 'py-24 sm:py-32'
      }`}
      style={{backgroundColor: 'var(--bg-ink)'}}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl mb-16">
          <p className="font-mono text-xs tracking-[0.22em] text-[#B9A9FF] mb-3">
            04 <span className="mx-1.5 opacity-40">/</span> SELECTED PROJECTS
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#F6F2E9] text-balance">
            Launched Products &amp; Active Experiments
          </h2>
          <p className="mt-4 text-base text-[#B9A9FF] leading-relaxed">
            Verified public applications paired with conceptual interface previews and initiatives
            currently under active development.
          </p>
        </div>

        {/* Part A: Alternating Asymmetric Feature Panels for Launched Products */}
        <div className="space-y-14 sm:space-y-20">
          {launchedProjects.map((project, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <motion.article
                key={project.id}
                initial={{opacity: 0, y: 24}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, margin: '-60px'}}
                transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div className={`lg:col-span-7 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}>
                  <InteractiveSpotlightCard>
                    <ProjectMockup variant={project.visualVariant} monogram={project.monogram} />
                  </InteractiveSpotlightCard>
                </div>

                <div
                  className={`lg:col-span-5 space-y-5 ${
                    reversed ? 'lg:order-1 lg:pr-4' : 'lg:order-2 lg:pl-4'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#B9A9FF]">
                    <span
                      className="font-mono font-semibold tabular-nums"
                      style={{color: 'var(--accent-secondary)'}}
                    >
                      {project.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>Launched Product</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.discipline}</span>
                  </div>

                  <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F6F2E9]">
                    {project.name}
                  </h3>

                  <p className="text-base leading-relaxed text-[#B9A9FF]">{project.description}</p>

                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-secondary)]"
                      style={{
                        backgroundColor: 'var(--accent-primary)',
                        color: isLightPrimary ? '#171526' : '#F6F2E9',
                      }}
                    >
                      <span>Open Project</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>

                    {project.slug && (
                      <Link
                        to={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl text-sm font-semibold border border-[rgba(246,242,233,0.16)] bg-[#1E1B33] text-[#F6F2E9] hover:border-[var(--accent-secondary)] transition-colors whitespace-nowrap"
                      >
                        <span>Details</span>
                      </Link>
                    )}

                    <span className="font-mono text-xs text-[#A69FC4] truncate max-w-[220px]">
                      {project.url?.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Part B: Interactive Visual Cards for Initiatives Under Development */}
        <div className="mt-24 pt-16 border-t border-[rgba(246,242,233,0.1)]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono text-xs tracking-widest text-[var(--accent-tertiary)] mb-2">
                PIPELINE &amp; PROTOTYPES
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F6F2E9]">
                Initiatives Under Development
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#A69FC4]">
              In active exploration and engineering — public links will be published upon launch.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {developmentProjects.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{opacity: 0, y: 18}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, margin: '-40px'}}
                transition={{duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1]}}
              >
                <InteractiveSpotlightCard className="h-full rounded-2xl border border-[rgba(246,242,233,0.1)] bg-[#1A172C]/75 p-4 flex flex-col justify-between gap-4 hover:border-[var(--accent-primary)]/60 transition-colors">
                  <div className="space-y-4">
                    <ProjectMockup
                      variant={item.visualVariant}
                      monogram={item.monogram}
                      compact
                    />

                    <div className="px-1 space-y-2">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-mono text-[#A69FC4] tabular-nums">
                          {item.index} · {item.discipline}
                        </span>
                        <span
                          className="font-mono text-[11px] font-medium whitespace-nowrap"
                          style={{color: 'var(--accent-secondary)'}}
                        >
                          Under Development
                        </span>
                      </div>

                      <h4 className="font-display text-xl font-semibold text-[#F6F2E9] group-hover:text-[var(--accent-secondary)] transition-colors">
                        {item.name}
                      </h4>

                      <p className="text-sm text-[#B9A9FF] leading-relaxed">{item.description}</p>
                    </div>
                  </div>

                  {/* Subtle hover reveal strip */}
                  <div className="px-1 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-[#A69FC4] opacity-75 group-hover:opacity-100 transition-opacity">
                    <span>Conceptual Interface Preview</span>
                    <span className="text-[var(--accent-tertiary)]">Pre-Release</span>
                  </div>
                </InteractiveSpotlightCard>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
