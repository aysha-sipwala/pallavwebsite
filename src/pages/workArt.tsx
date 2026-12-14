import type { ArtKey, ProjectArt } from '../content'

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

/** Small line illustrations for the expertise cards. Hover animation lives in index.css (.art-*). */
export function Art({ name }: { name: ArtKey }) {
  return (
    <svg viewBox="0 0 120 90" aria-hidden="true" className="art h-full w-full" {...stroke}>
      {name === 'seo' && (
        <>
          <g className="art-lens">
            <circle cx="50" cy="40" r="24" />
            <path d="M68 58l24 24" />
          </g>
          <path className="art-draw" d="M38 48l9-9 6 5 11-15" />
          <path className="art-draw" d="M58 29h6v6" />
        </>
      )}
      {name === 'click' && (
        <>
          <path className="art-cursor" d="M44 18v46l12-11 9 19 10-5-9-18 16-1z" />
          <circle className="art-ripple" cx="44" cy="18" r="9" />
          <circle className="art-ripple art-ripple-2" cx="44" cy="18" r="17" />
        </>
      )}
      {name === 'growth' && (
        <>
          <circle className="art-orb-l" cx="46" cy="46" r="24" />
          <circle className="art-orb-r" cx="76" cy="46" r="24" />
          <path className="art-spark" d="M60 12v8M60 72v8M95 14l-5 6" />
        </>
      )}
      {name === 'data' && (
        <>
          <path d="M16 78h92" />
          <rect className="art-bar art-bar-1" x="26" y="52" width="14" height="26" rx="2" />
          <rect className="art-bar art-bar-2" x="48" y="38" width="14" height="40" rx="2" />
          <rect className="art-bar art-bar-3" x="70" y="46" width="14" height="32" rx="2" />
          <rect className="art-bar art-bar-4" x="92" y="22" width="14" height="56" rx="2" />
        </>
      )}
    </svg>
  )
}

/** Stand-in previews until real screenshots exist. */
export function PreviewArt({ name }: { name: ProjectArt }) {
  if (name === 'serp') {
    return (
      <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid meet" aria-hidden="true" className="h-full w-full">
        <rect width="400" height="250" fill="#2f4bf0" />
        <rect x="40" y="28" width="320" height="30" rx="15" fill="#ffffff" fillOpacity=".95" />
        <circle cx="62" cy="43" r="6" fill="none" stroke="#2f4bf0" strokeWidth="2.5" />
        <rect x="78" y="40" width="110" height="6" rx="3" fill="#2f4bf0" fillOpacity=".35" />
        <g className="serp-a">
          <rect x="40" y="82" width="320" height="38" rx="9" fill="#ffffff" fillOpacity=".16" />
          <rect x="54" y="93" width="120" height="7" rx="3.5" fill="#fff" fillOpacity=".7" />
          <rect x="54" y="106" width="200" height="5" rx="2.5" fill="#fff" fillOpacity=".35" />
        </g>
        <g className="serp-b">
          <rect x="40" y="132" width="320" height="38" rx="9" fill="#ffffff" fillOpacity=".16" />
          <rect x="54" y="143" width="150" height="7" rx="3.5" fill="#fff" fillOpacity=".7" />
          <rect x="54" y="156" width="170" height="5" rx="2.5" fill="#fff" fillOpacity=".35" />
        </g>
        <g className="serp-hl">
          <rect x="40" y="182" width="320" height="38" rx="9" fill="#f2b31b" />
          <rect x="54" y="193" width="100" height="7" rx="3.5" fill="#12141b" fillOpacity=".8" />
          <rect x="54" y="206" width="210" height="5" rx="2.5" fill="#12141b" fillOpacity=".4" />
          <path d="M330 209v-14m-7 7l7-7 7 7" stroke="#12141b" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </g>
      </svg>
    )
  }
  if (name === 'funnel') {
    const bars = [
      { w: 300, y: 40 },
      { w: 230, y: 90 },
      { w: 160, y: 140 },
      { w: 90, y: 190 },
    ]
    return (
      <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid meet" aria-hidden="true" className="h-full w-full">
        <rect width="400" height="250" fill="#f2b31b" />
        {bars.map((b, i) => (
          <rect
            key={b.y}
            className="funnel-bar"
            style={{ transitionDelay: `${i * 40}ms` }}
            x={200 - b.w / 2}
            y={b.y}
            width={b.w}
            height="34"
            rx="17"
            fill="#12141b"
            fillOpacity={0.9 - i * 0.14}
          />
        ))}
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="h-full w-full">
      <rect width="400" height="250" fill="#12141b" />
      <path d="M20 250l90-110 40 50 70-90 70 100 40-50 70 100z" fill="#2f4bf0" fillOpacity=".55" />
      <path d="M150 250l90-150 60 90 50-60 100 120z" fill="#2f4bf0" />
      <path
        className="trail"
        d="M36 214C90 170 70 120 130 118s80 52 130-8 56-52 96-60"
        fill="none"
        stroke="#f2b31b"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="2 9"
      />
      <circle cx="36" cy="214" r="7" fill="#f2b31b" />
      <path d="M356 50V22l22 8-22 8" fill="#f2b31b" stroke="#f2b31b" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  )
}
