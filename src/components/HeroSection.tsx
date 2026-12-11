import {ArrowDownRight, ArrowUpRight} from 'lucide-react';
import {motion} from 'motion/react';
import {lazy, Suspense, useEffect, useState} from 'react';
import {Link} from '../context/RouterContext';
import {ACCENT_THEMES, type AccentThemeId, useAccentTheme} from '../context/ThemeContext';
import {COMPANY_INFO} from '../data/companyData';
import {BrandMark} from './BrandMark';

const LazyHeroSculpture3D = lazy(() => import('./HeroSculpture3D'));

export function HeroSection() {
  const {themeId, setThemeId} = useAccentTheme();
  const [clientMounted, setClientMounted] = useState(false);

  useEffect(() => {
    setClientMounted(true);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden flex flex-col justify-between pt-24 pb-10 sm:pt-28 sm:pb-12 theme-transition"
      style={{backgroundColor: 'var(--bg-ink)'}}
    >
      {/* Soft Atmospheric Color Fields */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-all duration-700"
        style={{
          background: `
            radial-gradient(ellipse 62% 56% at 72% 44%, var(--accent-glow), transparent 68%),
            radial-gradient(ellipse 46% 42% at 22% 78%, rgba(49, 91, 255, 0.16), transparent 72%),
            radial-gradient(ellipse 38% 36% at 85% 84%, rgba(255, 120, 73, 0.11), transparent 70%)
          `,
        }}
      />

      {/* Full-Bleed Lazy-Loaded Interactive Three.js 3D M Sculpture */}
      <div className="absolute inset-0 z-10">
        {clientMounted ? (
          <Suspense
            fallback={
              <div className="w-full h-full flex items-center justify-center lg:justify-end lg:pr-28 pointer-events-none">
                <BrandMark className="w-48 h-48 opacity-45" />
              </div>
            }
          >
            <LazyHeroSculpture3D />
          </Suspense>
        ) : (
          <div className="w-full h-full flex items-center justify-center lg:justify-end lg:pr-28 pointer-events-none">
            <BrandMark className="w-48 h-48 opacity-55" />
          </div>
        )}
      </div>

      {/* Asymmetrical Foreground Composition */}
      <div className="relative z-20 max-w-7xl mx-auto px-5 sm:px-8 w-full flex-1 flex flex-col justify-between pointer-events-none">
        {/* Top Row: Identifier + 6-Theme Palette Selector */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-2">
          <motion.p
            initial={{opacity: 0, y: 10}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
            className="font-mono text-xs tracking-[0.26em] text-[#B9A9FF]"
          >
            MARFANI TECHNOLOGIES
          </motion.p>

          <div
            className="pointer-events-auto inline-flex flex-wrap items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#1E1B33]/88 backdrop-blur-md border border-[rgba(246,242,233,0.14)] self-start md:self-auto"
            role="group"
            aria-label="Select visual color theme"
          >
            <span className="text-[11px] font-medium text-[#B9A9FF] px-1.5 whitespace-nowrap">
              Theme
            </span>
            {(Object.keys(ACCENT_THEMES) as AccentThemeId[]).map((id) => {
              const t = ACCENT_THEMES[id];
              const active = themeId === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setThemeId(id)}
                  aria-label={`Switch theme to ${t.name}`}
                  aria-pressed={active}
                  title={t.name}
                  className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-lg text-[11px] font-semibold transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[var(--accent-secondary)] ${
                    active
                      ? 'bg-[#2C274B] text-[#F6F2E9] border border-[var(--accent-secondary)]'
                      : 'text-[#A69FC4] hover:text-[#F6F2E9] border border-transparent'
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{
                      background: `linear-gradient(135deg, ${t.primary}, ${t.secondary})`,
                    }}
                    aria-hidden="true"
                  />
                  <span className="hidden xl:inline">{t.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Asymmetrical Split */}
        <div className="mt-auto pt-40 sm:pt-48 lg:pt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <motion.div
            initial={{opacity: 0, y: 24}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.75, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-7 pointer-events-auto"
          >
            <h1 className="font-display text-5xl sm:text-6xl lg:text-[5.25rem] font-bold tracking-[-0.035em] leading-[0.95] text-[#F6F2E9] text-balance">
              {COMPANY_INFO.heroHeadlineLine1}
              <br />
              <span style={{color: 'var(--accent-secondary)'}}>
                {COMPANY_INFO.heroHeadlineLine2}
              </span>
            </h1>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-secondary)]"
                style={{
                  backgroundColor: 'var(--accent-secondary)',
                  color: 'var(--accent-secondary-text, #171526)',
                }}
              >
                <span>Explore Selected Work</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <Link
                to="/founder"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-[#F6F2E9] bg-[#1E1B33]/85 backdrop-blur-md border border-[rgba(246,242,233,0.16)] hover:border-[var(--accent-primary)] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-secondary)]"
              >
                <span>Founder &amp; CEO</span>
                <ArrowDownRight
                  className="w-4 h-4"
                  style={{color: 'var(--accent-tertiary)'}}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{opacity: 0, y: 18}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5 lg:pl-8 pointer-events-auto"
          >
            <div className="p-5 sm:p-6 rounded-2xl bg-[#1E1B33]/75 backdrop-blur-md border border-[rgba(246,242,233,0.12)]">
              <p className="text-sm sm:text-base leading-relaxed text-[#F6F2E9]">
                {COMPANY_INFO.heroSupporting}
              </p>
              <div className="mt-4 pt-3.5 border-t border-[rgba(246,242,233,0.1)] flex flex-wrap items-center justify-between gap-2 text-xs text-[#B9A9FF]">
                <span>Click 3D emblem to pulse · Drag to orbit</span>
                <a
                  href="#intro"
                  className="font-semibold text-[#F6F2E9] hover:text-[var(--accent-secondary)] transition-colors whitespace-nowrap"
                >
                  Scroll ↓
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
