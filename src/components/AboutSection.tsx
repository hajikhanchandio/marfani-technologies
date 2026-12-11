import {Check, Copy, Download} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useState} from 'react';
import {useAccentTheme} from '../context/ThemeContext';
import {COMPANY_INFO} from '../data/companyData';
import {
  BrandMark,
  generateLogoSvgMarkup,
  type LogoSpecimenId,
  PrimaryLogoLockup,
} from './BrandMark';

interface SpecimenSpec {
  id: LogoSpecimenId;
  label: string;
  ratio: string;
  note: string;
  stageClass: string;
}

const SPECIMENS: SpecimenSpec[] = [
  {
    id: 'primary',
    label: 'Primary Logo',
    ratio: '310 × 64 Lockup',
    note: 'Folded architectural M lockup paired with the Space Grotesk wordmark and active theme chroma.',
    stageClass: 'bg-[#12101E] text-[#F6F2E9]',
  },
  {
    id: 'standalone',
    label: 'Standalone',
    ratio: '1 : 1 Symbol',
    note: 'Pure unboxed M silhouette calibrated to adapt smoothly across vibrant accent themes.',
    stageClass: 'bg-[#141223] text-[#F6F2E9]',
  },
  {
    id: 'favicon',
    label: 'Favicon 16px',
    ratio: '16 / 32 / 48 px',
    note: 'Multi-size browser-tab and touch-icon mark tested for crisp silhouette legibility at micro scale.',
    stageClass: 'bg-[#100E1B] text-[#F6F2E9]',
  },
  {
    id: 'dark',
    label: 'Dark Version',
    ratio: 'High-Contrast Light Stage',
    note: 'Deep Ink (#171526) & Cobalt mark engineered for bright Warm Ivory editorial surfaces.',
    stageClass: 'bg-[#F6F2E9] text-[#171526]',
  },
  {
    id: 'light',
    label: 'Light Version',
    ratio: 'Monochrome Nocturnal',
    note: 'Warm Ivory (#F6F2E9) & Soft Lavender mark balanced for deep obsidian backgrounds.',
    stageClass: 'bg-[#0D0B16] text-[#F6F2E9]',
  },
  {
    id: 'social',
    label: 'Social Icon',
    ratio: 'Circular Avatar',
    note: 'Framed orbital avatar lockup engineered for official company, YouTube, and developer profiles.',
    stageClass: 'bg-[#151326] text-[#F6F2E9]',
  },
];

export function AboutSection({isSubpage = false}: {isSubpage?: boolean}) {
  const {theme} = useAccentTheme();
  const [selected, setSelected] = useState<LogoSpecimenId>('primary');
  const [copiedId, setCopiedId] = useState<LogoSpecimenId | null>(null);

  const activeSpec = SPECIMENS.find((s) => s.id === selected) ?? SPECIMENS[0];

  const handleCopySvg = async () => {
    const svg = generateLogoSvgMarkup(selected, theme);
    try {
      await navigator.clipboard.writeText(svg);
      setCopiedId(selected);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === selected ? null : prev));
      }, 2000);
    } catch {
      // Clipboard blocked in restricted frames; fallback download still works
    }
  };

  const handleDownloadSvg = () => {
    const svg = generateLogoSvgMarkup(selected, theme);
    const blob = new Blob([svg], {type: 'image/svg+xml;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `marfani-${selected}-logo.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const isLightBackground = selected === 'dark';

  return (
    <section
      id="intro"
      className={`relative theme-transition ${isSubpage ? 'py-12 sm:py-16' : 'py-24 sm:py-32'}`}
      style={{backgroundColor: 'var(--bg-ink)'}}
    >
      {/* Top gradient divider */}
      <div aria-hidden="true" className="max-w-7xl mx-auto px-5 sm:px-8 mb-16">
        <div
          className="h-px w-full"
          style={{
            background:
              'linear-gradient(90deg, var(--accent-primary), var(--accent-secondary), transparent)',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-20">
        {/* Top Monumental Statement */}
        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-80px'}}
          transition={{duration: 0.65, ease: [0.16, 1, 0.3, 1]}}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
        >
          <div className="lg:col-span-4">
            <p className="font-mono text-xs tracking-[0.22em] text-[#B9A9FF]">
              02 <span className="mx-1.5 opacity-40">/</span> COMPANY INTRODUCTION
            </p>
            <p className="mt-4 text-sm font-medium text-[#A69FC4]">
              {COMPANY_INFO.companyType}
            </p>
          </div>

          <div className="lg:col-span-8 space-y-8">
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.04] text-[#F6F2E9] text-balance">
              {COMPANY_INFO.mainTagline}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-base leading-relaxed text-[#B9A9FF]">
              <p>
                <strong className="text-[#F6F2E9] font-semibold">Marfani Technologies</strong> is
                an independently founded and operated technology brand created by{' '}
                <strong className="text-[#F6F2E9] font-semibold">{COMPANY_INFO.founder}</strong>{' '}
                to build intelligent software, expressive digital products, and practical AI tools.
              </p>
              <p>
                Built outside conventional corporate molds, every release focuses on original
                craft, real utility, and thoughtful engineering—turning bold ideas into living
                software on the web.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Bottom Interactive 6-Variation Brand Identity Architecture Strip */}
        <motion.div
          initial={{opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-60px'}}
          transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
          className="rounded-3xl border border-[rgba(246,242,233,0.12)] overflow-hidden theme-transition"
          style={{backgroundColor: 'var(--bg-surface)'}}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Interactive Specimen Display */}
            <div
              className={`lg:col-span-7 relative min-h-[290px] sm:min-h-[320px] flex flex-col items-center justify-center p-10 transition-colors duration-300 ${activeSpec.stageClass}`}
            >
              {/* Subtle ambient radial glow tailored to stage */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                  background: isLightBackground
                    ? 'radial-gradient(circle at 50% 45%, rgba(120,87,255,0.08), transparent 65%)'
                    : 'radial-gradient(circle at 50% 45%, var(--accent-glow), transparent 65%)',
                }}
              />

              {/* Top metadata strip on stage */}
              <div className="absolute top-4 left-5 right-5 flex items-center justify-between text-[11px] font-mono">
                <span className={isLightBackground ? 'text-[#4C476B]' : 'text-[#A69FC4]'}>
                  {activeSpec.ratio}
                </span>
                <span className={isLightBackground ? 'text-[#4C476B]' : 'text-[#A69FC4]'}>
                  {theme.name}
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={`${selected}-${theme.id}`}
                  initial={{opacity: 0, scale: 0.94, y: 6}}
                  animate={{opacity: 1, scale: 1, y: 0}}
                  exit={{opacity: 0, scale: 0.96, y: -4}}
                  transition={{duration: 0.24, ease: [0.16, 1, 0.3, 1]}}
                  className="relative z-10 flex items-center justify-center"
                >
                  {selected === 'primary' && (
                    <PrimaryLogoLockup className="scale-125 sm:scale-[1.35]" tone="light" showSubtitle />
                  )}

                  {selected === 'standalone' && (
                    <BrandMark className="w-28 h-28" variant="standalone" />
                  )}

                  {selected === 'favicon' && (
                    <div className="flex flex-wrap items-end justify-center gap-6 sm:gap-8">
                      <div className="flex flex-col items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-[#1E1B33] border border-white/15 flex items-center justify-center">
                          <img src="/favicon-16x16.png" alt="16x16 favicon" className="w-4 h-4" />
                        </div>
                        <span className="font-mono text-[10px] text-[#B9A9FF]">16 × 16 PNG</span>
                      </div>

                      <div className="flex flex-col items-center gap-2.5">
                        <div className="w-12 h-12 rounded-xl bg-[#1E1B33] border border-white/15 flex items-center justify-center">
                          <img src="/favicon-32x32.png" alt="32x32 favicon" className="w-8 h-8" />
                        </div>
                        <span className="font-mono text-[10px] text-[#B9A9FF]">32 × 32 PNG</span>
                      </div>

                      <div className="flex flex-col items-center gap-2.5">
                        <div className="w-16 h-16 rounded-2xl bg-[#1E1B33] border border-white/15 flex items-center justify-center">
                          <BrandMark className="w-11 h-11" variant="standalone" />
                        </div>
                        <span className="font-mono text-[10px] text-[#B9A9FF]">Vector SVG</span>
                      </div>
                    </div>
                  )}

                  {selected === 'dark' && (
                    <PrimaryLogoLockup className="scale-125 sm:scale-[1.35]" tone="dark" showSubtitle />
                  )}

                  {selected === 'light' && (
                    <div className="inline-flex items-center gap-3.5 scale-115 sm:scale-125">
                      <BrandMark className="w-10 h-10 shrink-0" variant="light" />
                      <div className="flex flex-col leading-none">
                        <span className="font-display text-base font-semibold tracking-tight text-[#F6F2E9] whitespace-nowrap">
                          Marfani Technologies
                        </span>
                        <span className="font-mono text-[9px] tracking-[0.22em] mt-1 uppercase text-[#B9A9FF]">
                          Monochrome Light
                        </span>
                      </div>
                    </div>
                  )}

                  {selected === 'social' && (
                    <div className="flex items-center gap-6">
                      <BrandMark className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-xl" variant="social" />
                      <BrandMark className="w-14 h-14 opacity-85" variant="social" />
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Bottom live color swatches strip */}
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  {Array.from(
                    new Set([
                      theme.primary,
                      theme.secondary,
                      selected === 'dark' ? '#171526' : '#F6F2E9',
                    ]),
                  ).map((hex, idx) => (
                    <span
                      key={`${idx}-${hex}`}
                      className={`inline-flex items-center gap-1.5 text-[10px] font-mono ${
                        isLightBackground ? 'text-[#4C476B]' : 'text-[#A69FC4]'
                      }`}
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full border border-white/20"
                        style={{backgroundColor: hex}}
                      />
                      {hex}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Selector, Rationale & Export Actions */}
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-l border-[rgba(246,242,233,0.1)]">
              <div className="space-y-3">
                <p className="font-mono text-xs tracking-wider text-[var(--accent-secondary)]">
                  IDENTITY SYSTEM
                </p>
                <h3 className="font-display text-2xl font-semibold text-[#F6F2E9]">
                  {activeSpec.label}
                </h3>
                <p className="text-sm leading-relaxed text-[#B9A9FF]">{activeSpec.note}</p>
              </div>

              <div className="space-y-4">
                <div
                  className="grid grid-cols-2 sm:grid-cols-3 gap-2"
                  role="tablist"
                  aria-label="Marfani Technologies logo variations"
                >
                  {SPECIMENS.map((item) => {
                    const isActive = item.id === selected;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setSelected(item.id)}
                        className={`px-3 py-2 rounded-lg text-xs font-semibold text-left transition-all duration-150 whitespace-nowrap truncate focus-visible:outline-2 focus-visible:outline-[var(--accent-secondary)] ${
                          isActive
                            ? 'text-[var(--accent-contrast)] shadow-sm'
                            : 'bg-[#171526]/75 text-[#B9A9FF] hover:text-[#F6F2E9] border border-white/5'
                        }`}
                        style={
                          isActive
                            ? {backgroundColor: 'var(--accent-primary)', color: theme.id === 'acid-cobalt' || theme.id === 'champagne-graphite' ? '#171526' : '#F6F2E9'}
                            : undefined
                        }
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>

                {/* Copy SVG / Download SVG actions */}
                <div className="pt-2 border-t border-[rgba(246,242,233,0.08)] flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopySvg}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#171526]/85 border border-[rgba(246,242,233,0.14)] text-[#F6F2E9] hover:border-[var(--accent-secondary)] transition-colors whitespace-nowrap"
                  >
                    {copiedId === selected ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[var(--accent-secondary)]" aria-hidden="true" />
                        <span>Copied SVG</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[var(--accent-tertiary)]" aria-hidden="true" />
                        <span>Copy SVG</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleDownloadSvg}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#171526]/85 border border-[rgba(246,242,233,0.14)] text-[#B9A9FF] hover:text-[#F6F2E9] hover:border-[var(--accent-primary)] transition-colors whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Download SVG</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
