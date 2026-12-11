import {motion} from 'motion/react';
import {COMPANY_INFO, VISION_PRINCIPLES} from '../data/companyData';

export function VisionSection() {
  return (
    <section
      id="vision"
      className="py-24 sm:py-32 border-t border-[rgba(246,242,233,0.1)] theme-transition overflow-hidden"
      style={{backgroundColor: 'var(--bg-ink)'}}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs tracking-[0.22em] text-[#B9A9FF] mb-3">
              06 <span className="mx-1.5 opacity-40">/</span> VISION AND INNOVATION
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#F6F2E9] text-balance">
              {COMPANY_INFO.secondaryTagline}
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm sm:text-base text-[#B9A9FF] leading-relaxed">
              {COMPANY_INFO.mainTagline} Every initiative moves forward through deliberate craft and
              continuous technical inquiry.
            </p>
          </div>
        </div>

        {/* Staggered Editorial Triptych */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {VISION_PRINCIPLES.map((principle, idx) => (
            <motion.div
              key={principle.index}
              initial={{opacity: 0, y: 24}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: '-50px'}}
              transition={{duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1]}}
              className={`pt-8 border-t-2 flex flex-col justify-between gap-6 ${
                idx === 1 ? 'lg:mt-10' : idx === 2 ? 'lg:mt-20' : ''
              }`}
              style={{
                borderColor:
                  idx === 0
                    ? 'var(--accent-primary)'
                    : idx === 1
                    ? 'var(--accent-secondary)'
                    : '#FF7849',
              }}
            >
              <div className="space-y-4">
                <div className="flex items-baseline justify-between">
                  <span className="font-display text-5xl font-bold text-[#F6F2E9]/20 tabular-nums">
                    {principle.index}
                  </span>
                  <span className="font-mono text-xs text-[#B9A9FF]">{principle.kicker}</span>
                </div>

                <h3 className="font-display text-2xl font-bold text-[#F6F2E9]">
                  {principle.title}
                </h3>

                <p className="text-sm sm:text-base leading-relaxed text-[#B9A9FF]">
                  {principle.body}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
