import {ArrowUpRight, Briefcase, Github, Globe, Youtube} from 'lucide-react';
import {motion} from 'motion/react';
import {Link} from '../context/RouterContext';
import {FOUNDER_INFO} from '../data/companyData';

const PROFILE_ICONS = {
  Portfolio: Globe,
  GitHub: Github,
  Fiverr: Briefcase,
  'YouTube · Haji Next': Youtube,
} as const;

export function FounderSection() {
  return (
    <section
      id="founder"
      className="py-24 sm:py-32 border-t border-[rgba(246,242,233,0.1)] theme-transition"
      style={{backgroundColor: 'var(--bg-surface)'}}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Magazine Editorial Portrait Spread */}
          <motion.div
            initial={{opacity: 0, y: 22}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-60px'}}
            transition={{duration: 0.65, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5 relative"
          >
            {/* Subtle offset accent backdrop frame */}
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
                loading="lazy"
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
          </motion.div>

          {/* Right Editorial Feature Narrative */}
          <motion.div
            initial={{opacity: 0, y: 22}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-60px'}}
            transition={{duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-7 space-y-8"
          >
            <div className="space-y-4">
              <p className="font-mono text-xs tracking-[0.22em] text-[#B9A9FF]">
                05 <span className="mx-1.5 opacity-40">/</span> FOUNDER &amp; CEO
              </p>

              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#F6F2E9]">
                {FOUNDER_INFO.name}
              </h2>

              <p className="text-sm sm:text-base font-semibold text-[var(--accent-secondary)]">
                {FOUNDER_INFO.title}
              </p>
              <p className="text-sm text-[#B9A9FF]">{FOUNDER_INFO.positioning}</p>
            </div>

            {/* Editorial Pull-Quote */}
            <blockquote className="py-5 border-y border-[rgba(246,242,233,0.12)] font-display text-xl sm:text-2xl font-medium leading-snug text-[#F6F2E9]">
              &ldquo;{FOUNDER_INFO.quote}&rdquo;
            </blockquote>

            <div className="space-y-4 text-base leading-relaxed text-[#B9A9FF]">
              {FOUNDER_INFO.bioParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {/* Founder Verified Profiles */}
            <div className="pt-2 space-y-3">
              <p className="font-mono text-xs tracking-wider text-[#A69FC4]">
                VERIFIED PROFILES &amp; CHANNELS
              </p>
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
                      className="group p-4 rounded-xl bg-[#171526]/85 border border-[rgba(246,242,233,0.11)] hover:border-[var(--accent-secondary)] transition-colors flex items-center justify-between gap-3 focus-visible:outline-2 focus-visible:outline-[var(--accent-secondary)]"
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

              <div className="pt-2">
                <Link
                  to="/founder"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-secondary)] hover:underline underline-offset-4"
                >
                  <span>View Dedicated Founder Profile</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
