import type {ProjectItem} from '../data/companyData';

interface ProjectMockupProps {
  variant: ProjectItem['visualVariant'];
  monogram: string;
  compact?: boolean;
}

export function ProjectMockup({variant, monogram, compact = false}: ProjectMockupProps) {
  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-[rgba(246,242,233,0.14)] theme-transition select-none ${
        compact ? 'h-48 sm:h-52' : 'min-h-[280px] sm:min-h-[340px]'
      }`}
      style={{backgroundColor: '#12101F'}}
    >
      {/* Atmospheric theme glow backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(circle at 20% 18%, var(--accent-glow), transparent 62%), radial-gradient(circle at 86% 84%, rgba(49, 91, 255, 0.16), transparent 58%)',
        }}
      />

      {/* Mockup Window Chrome + Canvas */}
      <div
        className={`relative z-10 h-full w-full flex flex-col justify-between transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
          compact ? 'p-3.5' : 'p-5 sm:p-6'
        }`}
      >
        {/* Top Window Chrome Bar */}
        <div className="flex items-center justify-between gap-3 pb-2.5 border-b border-white/10">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-white/25" />
            <span className="w-2 h-2 rounded-full bg-white/15" />
            <span
              className="w-2 h-2 rounded-full"
              style={{backgroundColor: 'var(--accent-secondary)'}}
            />
          </div>
          <span className="font-mono text-[10px] tracking-wider text-[#A69FC4] uppercase">
            Interface Mockup · {monogram}
          </span>
        </div>

        {/* Product-Specific UI Body */}
        <div className={`flex-1 flex items-stretch ${compact ? 'pt-2.5' : 'pt-4'}`}>
          {variant === 'workspace' && <WorkspaceMockup />}
          {variant === 'optics' && <BgRemoverMockup />}
          {variant === 'exchange' && <MarketplaceMockup />}
          {variant === 'intelligence' && <MarfaniAiMockup />}
          {variant === 'invoice' && <InvoiceMockup />}
          {variant === 'studymate' && <StudyMateMockup />}
          {variant === 'downloader' && <DownloaderMockup />}
          {variant === 'clipgorge' && <ClipgorgeMockup />}
          {variant === 'tube' && <MarfaniTubeMockup />}
        </div>
      </div>
    </div>
  );
}

function WorkspaceMockup() {
  return (
    <div className="w-full grid grid-cols-12 gap-3 rounded-xl bg-[#18152B]/90 border border-white/10 p-3">
      {/* Left Sidebar */}
      <div className="col-span-4 hidden sm:flex flex-col justify-between rounded-lg bg-[#12101F] border border-white/5 p-2.5">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span
              className="w-2.5 h-2.5 rounded-sm"
              style={{backgroundColor: 'var(--accent-secondary)'}}
            />
            <span className="text-[11px] font-semibold text-[#F6F2E9] truncate">
              Workspace
            </span>
          </div>
          <div className="space-y-1.5 pt-1">
            {['Briefing', 'Research Notes', 'Prompt Flow', 'Tasks'].map((item, idx) => (
              <div
                key={item}
                className={`px-2 py-1 rounded text-[10px] truncate ${
                  idx === 0
                    ? 'bg-[var(--accent-primary)]/25 text-[#F6F2E9] border border-[var(--accent-primary)]/40'
                    : 'text-[#A69FC4]'
                }`}
              >
                {item}
              </div>
            ))}
          </div>
        </div>
        <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full w-2/3 rounded-full"
            style={{backgroundColor: 'var(--accent-secondary)'}}
          />
        </div>
      </div>

      {/* Main Workspace Canvas */}
      <div className="col-span-12 sm:col-span-8 flex flex-col justify-between gap-2.5">
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg bg-[#1E1B33] border border-white/10 p-2.5 space-y-1.5">
            <span className="font-mono text-[9px] text-[var(--accent-secondary)] uppercase">
              Assistant Thread
            </span>
            <div className="h-2 w-4/5 rounded bg-white/20" />
            <div className="h-2 w-3/5 rounded bg-white/10" />
          </div>
          <div className="rounded-lg bg-[#1E1B33] border border-white/10 p-2.5 space-y-1.5">
            <span className="font-mono text-[9px] text-[var(--accent-tertiary)] uppercase">
              Focus Blocks
            </span>
            <div className="flex gap-1.5 pt-0.5">
              <span
                className="h-4 flex-1 rounded"
                style={{backgroundColor: 'var(--accent-primary)', opacity: 0.75}}
              />
              <span className="h-4 flex-1 rounded bg-white/10" />
              <span
                className="h-4 flex-1 rounded"
                style={{backgroundColor: 'var(--accent-secondary)', opacity: 0.7}}
              />
            </div>
          </div>
        </div>

        {/* Structured Prompt Bar */}
        <div className="rounded-lg bg-[#12101F] border border-[var(--accent-primary)]/35 p-2.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <span
              className="w-2 h-2 rounded-full shrink-0"
              style={{backgroundColor: 'var(--accent-secondary)'}}
            />
            <span className="text-[11px] text-[#B9A9FF] truncate">
              Synthesize weekly product architecture notes...
            </span>
          </div>
          <span
            className="px-2 py-1 rounded text-[10px] font-mono font-semibold shrink-0"
            style={{
              backgroundColor: 'var(--accent-primary)',
              color: 'var(--accent-primary-text, #F6F2E9)',
            }}
          >
            RUN
          </span>
        </div>
      </div>
    </div>
  );
}

function BgRemoverMockup() {
  return (
    <div className="w-full flex flex-col justify-between gap-2.5 rounded-xl bg-[#18152B]/90 border border-white/10 p-3">
      {/* Split Before / After Subject Stage */}
      <div className="relative flex-1 min-h-[155px] rounded-lg overflow-hidden border border-white/15 grid grid-cols-2">
        {/* Left: Original Backdrop */}
        <div
          className="relative flex items-end justify-center overflow-hidden"
          style={{
            background:
              'linear-gradient(145deg, rgba(120,87,255,0.45), rgba(255,120,73,0.35), #252042)',
          }}
        >
          <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-[#12101F]/80 font-mono text-[9px] text-[#F6F2E9]">
            ORIGINAL
          </span>
        </div>

        {/* Right: Transparent Checkerboard */}
        <div
          className="relative flex items-end justify-center overflow-hidden"
          style={{
            backgroundImage:
              'linear-gradient(45deg, #27233E 25%, transparent 25%), linear-gradient(-45deg, #27233E 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #27233E 75%), linear-gradient(-45deg, transparent 75%, #27233E 75%)',
            backgroundSize: '14px 14px',
            backgroundPosition: '0 0, 0 7px, 7px -7px, -7px 0',
            backgroundColor: '#1B182E',
          }}
        >
          <span
            className="absolute top-2 right-2 px-1.5 py-0.5 rounded font-mono text-[9px] font-semibold"
            style={{
              backgroundColor: 'var(--accent-secondary)',
              color: 'var(--accent-secondary-text, #171526)',
            }}
          >
            ISOLATED
          </span>
        </div>

        {/* Centered Subject Silhouette Straddling Split */}
        <svg
          viewBox="0 0 120 120"
          className="pointer-events-none absolute inset-0 m-auto h-[84%] w-auto drop-shadow-xl"
          aria-hidden="true"
        >
          <circle cx="60" cy="40" r="19" fill="#F6F2E9" />
          <path d="M24 114C24 85 40 70 60 70C80 70 96 85 96 114H24Z" fill="#B9A9FF" />
          <path d="M44 74L60 92L76 74" stroke="#171526" strokeWidth="3" fill="none" />
        </svg>

        {/* Center Divider Line */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2"
          style={{backgroundColor: 'var(--accent-secondary)'}}
        >
          <span
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full border-2 border-[#171526] flex items-center justify-center text-[9px] font-bold"
            style={{
              backgroundColor: 'var(--accent-secondary)',
              color: 'var(--accent-secondary-text, #171526)',
            }}
          >
            ↔
          </span>
        </div>
      </div>

      {/* Bottom Toolbar */}
      <div className="flex items-center justify-between gap-2 text-[10px] font-mono text-[#B9A9FF]">
        <span>ALPHA MATTE · PNG</span>
        <div className="flex items-center gap-1.5">
          <span className="px-2 py-0.5 rounded bg-white/10 text-[#F6F2E9]">Refine Edge</span>
          <span
            className="px-2 py-0.5 rounded font-semibold"
            style={{
              backgroundColor: 'var(--accent-primary)',
              color: 'var(--accent-primary-text, #F6F2E9)',
            }}
          >
            Export Cutout
          </span>
        </div>
      </div>
    </div>
  );
}

function MarketplaceMockup() {
  return (
    <div className="w-full flex flex-col justify-between gap-2.5 rounded-xl bg-[#18152B]/90 border border-white/10 p-3">
      {/* Storefront Header */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex-1 h-7 rounded-lg bg-[#12101F] border border-white/10 px-2.5 flex items-center justify-between">
          <span className="text-[10px] text-[#A69FC4]">Browse digital assets &amp; tools...</span>
          <span className="font-mono text-[9px] text-[var(--accent-secondary)]">FILTER</span>
        </div>
        <div className="h-7 px-2.5 rounded-lg bg-white/10 flex items-center text-[10px] font-mono text-[#F6F2E9]">
          BAG (2)
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-3 gap-2 flex-1">
        {[
          {title: 'UI System Kit', price: '$29', accent: 'var(--accent-primary)'},
          {title: '3D Icon Pack', price: '$19', accent: 'var(--accent-secondary)'},
          {title: 'Prompt Suite', price: '$14', accent: 'var(--accent-tertiary)'},
        ].map((card) => (
          <div
            key={card.title}
            className="rounded-lg bg-[#12101F] border border-white/10 p-2 flex flex-col justify-between gap-2"
          >
            <div
              className="h-14 rounded-md relative overflow-hidden"
              style={{
                background: `linear-gradient(135deg, ${card.accent}33, rgba(255,255,255,0.04))`,
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <span
                className="absolute bottom-1.5 right-1.5 w-4 h-4 rounded-full"
                style={{backgroundColor: card.accent, opacity: 0.9}}
              />
            </div>
            <div>
              <p className="text-[10px] font-semibold text-[#F6F2E9] truncate">{card.title}</p>
              <p className="font-mono text-[10px] text-[var(--accent-secondary)]">{card.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MarfaniAiMockup() {
  return (
    <div className="w-full flex flex-col justify-between gap-2.5 rounded-xl bg-[#18152B]/90 border border-white/10 p-3">
      {/* Assistant Reasoning Thread */}
      <div className="space-y-2">
        <div className="ml-auto max-w-[78%] rounded-lg bg-[var(--accent-primary)]/25 border border-[var(--accent-primary)]/40 px-2.5 py-1.5 text-[10px] text-[#F6F2E9]">
          Outline architecture for an independent web release.
        </div>

        <div className="max-w-[88%] rounded-lg bg-[#12101F] border border-white/10 p-2.5 space-y-1.5">
          <div className="flex items-center gap-2">
            <span
              className="w-2 h-2 rounded-full"
              style={{backgroundColor: 'var(--accent-secondary)'}}
            />
            <span className="font-mono text-[9px] text-[var(--accent-secondary)]">
              MARFANI AI · STRUCTURED RESPONSE
            </span>
          </div>
          <div className="h-2 w-full rounded bg-white/15" />
          <div className="h-2 w-5/6 rounded bg-white/10" />
          <div className="h-2 w-2/3 rounded bg-white/10" />
        </div>
      </div>

      {/* Bottom Prompt + Pulse Bar */}
      <div className="rounded-lg bg-[#12101F] border border-white/15 px-3 py-2 flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          {[10, 18, 12, 22, 14, 9].map((h, i) => (
            <span
              key={i}
              className="w-1 rounded-full"
              style={{
                height: `${h}px`,
                backgroundColor: i % 2 === 0 ? 'var(--accent-secondary)' : 'var(--accent-primary)',
              }}
            />
          ))}
          <span className="ml-2 text-[10px] text-[#A69FC4]">Ask anything...</span>
        </div>
        <span className="font-mono text-[9px] text-[#F6F2E9] px-2 py-0.5 rounded bg-white/10">
          SEND ↗
        </span>
      </div>
    </div>
  );
}

function InvoiceMockup() {
  return (
    <div className="w-full flex flex-col justify-between gap-2 rounded-xl bg-[#18152B]/90 border border-white/10 p-2.5">
      <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
        <span className="font-mono text-[9px] text-[var(--accent-secondary)]">INV #042</span>
        <span className="font-mono text-[9px] text-[#A69FC4]">DRAFT · PDF</span>
      </div>
      <div className="space-y-1.5">
        <div className="flex justify-between text-[10px] text-[#F6F2E9]">
          <span>Web Architecture</span>
          <span className="font-mono">$850</span>
        </div>
        <div className="flex justify-between text-[10px] text-[#B9A9FF]">
          <span>AI Integration</span>
          <span className="font-mono">$450</span>
        </div>
      </div>
      <div className="pt-1.5 border-t border-white/10 flex items-center justify-between">
        <span className="font-mono text-[9px] text-[#A69FC4]">TOTAL DUE</span>
        <span className="font-mono text-xs font-bold text-[var(--accent-secondary)]">$1,300</span>
      </div>
    </div>
  );
}

function StudyMateMockup() {
  return (
    <div className="w-full flex flex-col justify-between gap-2 rounded-xl bg-[#18152B]/90 border border-white/10 p-2.5">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[9px] text-[var(--accent-tertiary)]">STUDY MODULE 03</span>
        <span className="font-mono text-[9px] text-[var(--accent-secondary)]">72%</span>
      </div>
      <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
        <div
          className="h-full w-[72%] rounded-full"
          style={{backgroundColor: 'var(--accent-secondary)'}}
        />
      </div>
      <div className="rounded-lg bg-[#12101F] border border-white/10 p-2 space-y-1">
        <span className="text-[10px] font-semibold text-[#F6F2E9]">Active Recall Card</span>
        <div className="h-1.5 w-4/5 rounded bg-white/15" />
        <div className="h-1.5 w-3/5 rounded bg-white/10" />
      </div>
    </div>
  );
}

function DownloaderMockup() {
  return (
    <div className="w-full flex flex-col justify-between gap-2 rounded-xl bg-[#18152B]/90 border border-white/10 p-2.5">
      <div className="rounded-md bg-[#12101F] border border-white/10 px-2 py-1 flex items-center justify-between">
        <span className="text-[9px] font-mono text-[#A69FC4] truncate">https://media.source/clip</span>
        <span
          className="px-1.5 py-0.5 rounded text-[8px] font-mono font-semibold"
          style={{
            backgroundColor: 'var(--accent-primary)',
            color: 'var(--accent-primary-text, #F6F2E9)',
          }}
        >
          PARSE
        </span>
      </div>
      <div className="flex items-center justify-between gap-2">
        <div className="flex gap-1">
          {['1080P', '720P', 'AUDIO'].map((fmt, idx) => (
            <span
              key={fmt}
              className={`px-1.5 py-0.5 rounded font-mono text-[8px] ${
                idx === 0 ? 'font-semibold' : 'bg-white/10 text-[#B9A9FF]'
              }`}
              style={
                idx === 0
                  ? {
                      backgroundColor: 'var(--accent-secondary)',
                      color: 'var(--accent-secondary-text, #171526)',
                    }
                  : undefined
              }
            >
              {fmt}
            </span>
          ))}
        </div>
        <span className="font-mono text-[9px] text-[#F6F2E9]">READY</span>
      </div>
    </div>
  );
}

function ClipgorgeMockup() {
  return (
    <div className="w-full flex flex-col justify-between gap-2 rounded-xl bg-[#18152B]/90 border border-white/10 p-2.5">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[9px] text-[var(--accent-secondary)]">TIMELINE · 00:14:08</span>
        <span className="font-mono text-[9px] text-[#A69FC4]">9:16 CROP</span>
      </div>
      <div className="space-y-1.5 relative">
        <div className="flex items-center gap-1.5">
          <span className="font-mono text-[8px] text-[#A69FC4] w-4">V1</span>
          <div className="flex-1 h-3.5 rounded bg-[var(--accent-primary)]/40 border border-[var(--accent-primary)]/70" />
        </div>
        <div className="flex items-center gap-1.5">
          <span className="font-mono text-[8px] text-[#A69FC4] w-4">A1</span>
          <div className="flex-1 h-3 rounded bg-[var(--accent-secondary)]/30 border border-[var(--accent-secondary)]/60" />
        </div>
        {/* Playhead */}
        <span
          aria-hidden="true"
          className="absolute top-0 bottom-0 left-[58%] w-0.5"
          style={{backgroundColor: '#F6F2E9'}}
        />
      </div>
    </div>
  );
}

function MarfaniTubeMockup() {
  return (
    <div className="w-full grid grid-cols-12 gap-2 rounded-xl bg-[#18152B]/90 border border-white/10 p-2.5">
      <div className="col-span-8 rounded-lg bg-[#12101F] border border-white/10 flex flex-col justify-between p-2">
        <div className="flex-1 flex items-center justify-center">
          <span
            className="w-7 h-7 rounded-full flex items-center justify-center text-[10px]"
            style={{
              backgroundColor: 'var(--accent-primary)',
              color: 'var(--accent-primary-text, #F6F2E9)',
            }}
          >
            ▶
          </span>
        </div>
        <div className="h-1 rounded-full bg-white/15 overflow-hidden">
          <div
            className="h-full w-1/2"
            style={{backgroundColor: 'var(--accent-secondary)'}}
          />
        </div>
      </div>
      <div className="col-span-4 flex flex-col gap-1.5">
        <div className="flex-1 rounded bg-[#12101F] border border-white/5" />
        <div className="flex-1 rounded bg-[#12101F] border border-white/5" />
      </div>
    </div>
  );
}
