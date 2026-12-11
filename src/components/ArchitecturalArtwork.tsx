export function EngineeringArtwork({activeId}: {activeId: string}) {
  return (
    <div
      className="relative w-full h-full min-h-[320px] rounded-3xl overflow-hidden border border-[rgba(246,242,233,0.12)] flex items-center justify-center p-8 theme-transition"
      style={{backgroundColor: 'var(--bg-surface)'}}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 65% at 50% 45%, var(--accent-glow), transparent 72%)',
        }}
      />

      <svg
        viewBox="0 0 440 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full max-w-md relative z-10"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="eng-grad" x1="40" y1="40" x2="400" y2="280" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="var(--accent-secondary, #D8FF45)" />
            <stop offset="50%" stopColor="var(--accent-primary, #7857FF)" />
            <stop offset="100%" stopColor="#FF7849" />
          </linearGradient>
        </defs>

        {activeId === 'ai-development' && (
          <g>
            <path d="M70 230C130 90 310 90 370 230" stroke="url(#eng-grad)" strokeWidth="2.5" />
            <polygon points="220,56 312,160 220,264 128,160" fill="rgba(120,87,255,0.16)" stroke="#B9A9FF" strokeWidth="1.6" />
            <circle cx="220" cy="160" r="34" fill="var(--accent-secondary, #D8FF45)" fillOpacity="0.9" />
          </g>
        )}

        {activeId === 'full-stack-web' && (
          <g>
            <rect x="64" y="64" width="180" height="190" rx="22" transform="rotate(-6 64 64)" fill="rgba(49,91,255,0.18)" stroke="#B9A9FF" strokeWidth="1.5" />
            <rect x="180" y="72" width="196" height="184" rx="22" transform="rotate(5 180 72)" fill="rgba(23,21,38,0.8)" stroke="url(#eng-grad)" strokeWidth="2" />
            <path d="M214 140H334M214 176H300" stroke="#F6F2E9" strokeWidth="2" strokeLinecap="round" />
          </g>
        )}

        {activeId === 'ai-integration' && (
          <g>
            <path d="M76 160C140 80 300 240 364 160" stroke="url(#eng-grad)" strokeWidth="3" />
            <circle cx="116" cy="160" r="42" fill="rgba(120,87,255,0.22)" stroke="#B9A9FF" strokeWidth="1.6" />
            <circle cx="324" cy="160" r="42" fill="rgba(216,255,69,0.16)" stroke="var(--accent-secondary, #D8FF45)" strokeWidth="1.6" />
          </g>
        )}

        {activeId === 'custom-software' && (
          <g>
            <polygon points="220,46 346,118 346,202 220,274 94,202 94,118" fill="rgba(23,21,38,0.75)" stroke="url(#eng-grad)" strokeWidth="2" />
            <polygon points="220,92 292,134 292,186 220,228 148,186 148,134" fill="rgba(120,87,255,0.2)" stroke="#F6F2E9" strokeOpacity="0.45" />
          </g>
        )}

        {activeId === 'digital-product-engineering' && (
          <g>
            <path d="M110 240L220 66L330 240H110Z" fill="rgba(120,87,255,0.15)" stroke="url(#eng-grad)" strokeWidth="2.2" />
            <circle cx="220" cy="176" r="28" fill="#FF7849" fillOpacity="0.88" />
          </g>
        )}

        {activeId === 'intelligent-automation' && (
          <g>
            <path d="M72 110C160 110 170 210 260 210C320 210 340 130 374 130" stroke="url(#eng-grad)" strokeWidth="3" />
            <circle cx="72" cy="110" r="14" fill="var(--accent-secondary, #D8FF45)" />
            <circle cx="220" cy="186" r="18" fill="var(--accent-primary, #7857FF)" />
            <circle cx="374" cy="130" r="14" fill="#FF7849" />
          </g>
        )}
      </svg>
    </div>
  );
}
