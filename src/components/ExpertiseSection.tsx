import {ArrowUpRight, Check} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useState} from 'react';
import {EXPERTISE_ITEMS} from '../data/companyData';
import {EngineeringArtwork} from './ArchitecturalArtwork';

interface ExpertiseSectionProps {
  onSelectExpertise?: (subject: string) => void;
  isSubpage?: boolean;
}

export function ExpertiseSection({onSelectExpertise, isSubpage = false}: ExpertiseSectionProps) {
  const [activeId, setActiveId] = useState<string>(EXPERTISE_ITEMS[0].id);
  const activeItem = EXPERTISE_ITEMS.find((e) => e.id === activeId) ?? EXPERTISE_ITEMS[0];

  return (
    <section
      id="engineering"
      className={`border-t border-[rgba(246,242,233,0.1)] theme-transition ${
        isSubpage ? 'py-14 sm:py-20' : 'py-24 sm:py-32'
      }`}
      style={{backgroundColor: 'var(--bg-surface)'}}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <p className="font-mono text-xs tracking-[0.22em] text-[#B9A9FF] mb-3">
              03 <span className="mx-1.5 opacity-40">/</span> WHAT WE ENGINEER
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#F6F2E9] text-balance">
              Intelligent Systems, Built End-to-End.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#B9A9FF] max-w-md leading-relaxed">
            Select a discipline to explore how Marfani Technologies approaches applied intelligence
            and software engineering.
          </p>
        </div>

        {/* Interactive Split Engineering Atelier */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left: Interactive Discipline Selector List */}
          <div className="lg:col-span-5 flex flex-col divide-y divide-[rgba(246,242,233,0.1)] border-y border-[rgba(246,242,233,0.1)]">
            {EXPERTISE_ITEMS.map((item) => {
              const active = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  onMouseEnter={() => setActiveId(item.id)}
                  aria-pressed={active}
                  className={`group w-full py-5 px-4 text-left flex items-center justify-between gap-4 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[var(--accent-secondary)] ${
                    active ? 'bg-[#171526]/75' : 'hover:bg-[#171526]/35'
                  }`}
                >
                  <div className="flex items-baseline gap-4 min-w-0">
                    <span
                      className="font-mono text-xs tabular-nums shrink-0 transition-colors"
                      style={{color: active ? 'var(--accent-secondary)' : '#A69FC4'}}
                    >
                      {item.index}
                    </span>
                    <span
                      className={`font-display text-lg sm:text-xl font-semibold truncate transition-colors ${
                        active ? 'text-[#F6F2E9]' : 'text-[#B9A9FF] group-hover:text-[#F6F2E9]'
                      }`}
                    >
                      {item.title}
                    </span>
                  </div>

                  <span
                    className={`w-2 h-2 rounded-full shrink-0 transition-transform duration-200 ${
                      active ? 'scale-100' : 'scale-0'
                    }`}
                    style={{backgroundColor: 'var(--accent-secondary)'}}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Morphing Atelier Visual + Capability Spec */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="h-[260px] sm:h-[310px]">
              <EngineeringArtwork activeId={activeItem.id} />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={{opacity: 0, y: 8}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: -6}}
                transition={{duration: 0.24, ease: [0.16, 1, 0.3, 1]}}
                className="p-6 sm:p-8 rounded-3xl border border-[rgba(246,242,233,0.12)] flex flex-col justify-between gap-6"
                style={{backgroundColor: 'var(--bg-ink)'}}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4 text-xs text-[#B9A9FF]">
                    <span className="font-mono">{activeItem.index} · {activeItem.tag}</span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F6F2E9]">
                    {activeItem.title}
                  </h3>

                  <p className="text-sm sm:text-base leading-relaxed text-[#B9A9FF]">
                    {activeItem.summary}
                  </p>

                  <ul className="pt-2 space-y-2">
                    {activeItem.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-2.5 text-sm text-[#F6F2E9]">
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

                <div className="pt-4 border-t border-[rgba(246,242,233,0.1)] flex justify-end">
                  <a
                    href="#contact"
                    onClick={() => onSelectExpertise?.(`Engineering Inquiry: ${activeItem.title}`)}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold transition-colors hover:opacity-85 whitespace-nowrap"
                    style={{color: 'var(--accent-secondary)'}}
                  >
                    <span>Discuss {activeItem.title}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
