import { useRef, useState } from 'react'
import { bio, faces, person, socials } from './content'
import FaceCanvas, { type Mood } from './face/FaceCanvas'
import { useFitHeadline, useTheme } from './hooks'

const DISC = '#2f4bf0'

function Header() {
  const [dark, toggle] = useTheme()
  return (
    <header className="relative z-40 flex items-center justify-between gap-3 px-[clamp(16px,2.4vw,36px)] pt-[clamp(14px,2.4vh,24px)]">
      <a href="/" className="flex items-center gap-2.5">
        <span className="relative size-8 shrink-0 overflow-hidden rounded-full bg-disc">
          <img src={faces.base.src} alt="" className="absolute top-[-12%] left-[-30%] w-[160%] max-w-none" />
        </span>
        <span className="font-display text-[15px] font-bold">{person.handle}</span>
      </a>
      <button
        type="button"
        onClick={toggle}
        aria-pressed={dark}
        aria-label="Dark mode"
        className="h-7 w-12 shrink-0 cursor-pointer rounded-full bg-sun p-1"
      >
        <span className={`block size-5 rounded-full bg-ink transition-transform ${dark ? 'translate-x-5' : ''}`} />
      </button>
    </header>
  )
}

function MoodMeter({ mood }: { mood: Mood }) {
  const p = mood.patience
  return (
    <div aria-live="polite" className="flex w-full max-w-[380px] flex-col gap-3">
      <div className="flex items-baseline justify-between gap-4">
        <span className="text-micro font-semibold text-mute uppercase">Current mood</span>
        <span className="font-display text-[15px] font-bold">{faces[mood.face].mood}</span>
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex items-baseline justify-between gap-4">
          <span className="text-micro font-semibold text-mute uppercase">Patience</span>
          <span className="text-ui font-semibold tabular-nums">{p}%</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-line">
          <div
            className="h-full rounded-full transition-[width] duration-150"
            style={{ width: `${p}%`, background: `color-mix(in oklab, var(--disc) ${p}%, #e8412c)` }}
          />
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const headline = useFitHeadline<HTMLHeadingElement>()
  const stageRef = useRef<HTMLDivElement>(null)
  const [mood, setMood] = useState<Mood>({ face: 'base', patience: 100, pulls: 0 })

  return (
    <div className="flex min-h-[100svh] flex-col bg-page text-ink">
      <Header />
      <main className="relative isolate flex flex-1 flex-col px-[clamp(16px,2.4vw,36px)] pt-[clamp(20px,5vh,56px)] text-center">
        <h1 ref={headline} className="headline relative z-0 inline-block self-center text-[21vw] md:whitespace-nowrap">
          <span className="block md:inline">{"Hey, I'm "}</span>
          <span className="marker">{person.name}</span>
        </h1>
        <div className="relative grid flex-1 grid-cols-1 items-end gap-x-8 gap-y-8 text-left md:grid-cols-[1fr_auto_1fr]">
          <div
            ref={stageRef}
            className="stage relative justify-self-center aspect-square w-[min(100vw,580px)] md:order-2 md:w-[min(46vw,78svh)]"
          >
            <div
              className={`hint pointer-events-none absolute top-[24%] right-[-2%] max-[580px]:right-[2%] z-30 flex rotate-6 flex-col items-center md:right-[-8%] ${mood.pulls > 0 ? 'translate-y-2 opacity-0' : ''}`}
            >
              <span className="font-serif text-[22px] whitespace-nowrap italic">pull my face</span>
              <svg aria-hidden="true" width="40" height="30" viewBox="0 0 40 30" fill="none" className="-ml-10 -scale-x-100">
                <path
                  d="M4 4C19 3 31 11 32 25M25 20l7 6 5-9"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
          <div className="relative z-10 flex max-w-[380px] flex-col gap-3 text-lede md:order-1 md:pb-8">
            {bio.map((text, i) => (
              <p key={text} className={i === 0 ? 'font-display text-[1.25em] font-bold text-balance' : 'text-mute'}>
                {text}
              </p>
            ))}
          </div>
          <div className="relative z-10 flex flex-col pb-8 md:order-3 md:items-end">
            <MoodMeter mood={mood} />
          </div>
        </div>
        <FaceCanvas stageRef={stageRef} discColor={DISC} onMood={setMood} />
      </main>
      <footer className="grid grid-cols-2 items-center gap-x-6 gap-y-3 md:flex md:flex-wrap md:justify-between border-t border-line px-[clamp(16px,2.4vw,36px)] py-5 text-mute">
        <span className="col-span-2 text-micro font-semibold uppercase">Find me on</span>
        {socials.map((s) => (
          <a
            key={s.name}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-display text-wordmark font-bold transition-colors hover:text-ink"
          >
            {s.name} <span aria-hidden="true">↗</span>
          </a>
        ))}
      </footer>
    </div>
  )
}
