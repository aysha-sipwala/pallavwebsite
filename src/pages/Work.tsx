import type { ReactNode } from 'react'
import { approach, contactNote, expertise, faces, roles, sideQuest, socials, whatsappText, workIntro } from '../content'

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

const sections = [
  { id: 'expertise', label: 'Expertise' },
  { id: 'experience', label: 'Experience' },
  { id: 'approach', label: 'Approach' },
  { id: 'contact', label: 'Contact' },
]

function jump(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' })
}

function Section({ id, title, children, className = '' }: { id: string; title: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`gutter border-t border-line py-[clamp(56px,11vh,128px)] ${className}`}>
      <h2 id={`${id}-title`} className="h2 mb-[clamp(32px,6vh,64px)] max-w-[20ch]">
        {title}
      </h2>
      {children}
    </section>
  )
}

const whatsapp = socials.find((s) => s.name === 'WhatsApp')

function WhatsAppButton({ children }: { children: ReactNode }) {
  if (!whatsapp) return null
  return (
    <a
      href={`${whatsapp.href}?text=${encodeURIComponent(whatsappText)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="cta inline-flex items-center gap-3 rounded-full bg-disc px-7 py-4 font-display text-[18px] font-bold text-white"
    >
      {children} <span aria-hidden="true">↗</span>
    </a>
  )
}

function Hero() {
  return (
    <section aria-labelledby="work-title" className="gutter pt-[clamp(28px,7vh,72px)] pb-[clamp(48px,9vh,96px)]">
      <h1 id="work-title" className="headline text-[clamp(44px,10.4vw,176px)] leading-[0.92] text-balance">
        Website bhi chahiye, <span className="marker">rankings</span> bhi.
      </h1>
      <div className="mt-[clamp(28px,5vh,56px)] grid gap-8 md:grid-cols-[minmax(0,520px)_1fr] md:items-end">
        <div className="flex flex-col items-start gap-6">
          <p className="text-lede text-mute">{workIntro.lede}</p>
          <WhatsAppButton>Tell me what you need</WhatsAppButton>
        </div>
        <nav aria-label="On this page" className="flex flex-wrap gap-x-6 gap-y-2 md:justify-end">
          {sections.map((s) => (
            <button key={s.id} type="button" onClick={() => jump(s.id)} className="link cursor-pointer font-display text-[15px] font-bold">
              {s.label}
            </button>
          ))}
        </nav>
      </div>
    </section>
  )
}

function Expertise() {
  return (
    <Section id="expertise" title="Here’s what I can take off your plate.">
      <ul>
        {expertise.map((e) => (
          <li
            key={e.title}
            className="skill grid items-center gap-x-8 gap-y-3 border-t border-line py-[clamp(20px,3vw,32px)] last:border-b md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)_96px]"
          >
            <h3 className="font-display text-[clamp(30px,5vw,72px)] leading-[0.95] font-black tracking-[-0.04em] uppercase">
              <span className="sweep">{e.title}</span>
            </h3>
            <p className="text-lede text-mute md:max-w-[44ch]">{e.blurb}</p>
            <span
              aria-hidden="true"
              className="skill-face relative hidden size-24 shrink-0 justify-self-end overflow-hidden rounded-full bg-disc md:block"
            >
              <img
                src={faces[e.face].src}
                alt=""
                draggable={false}
                className="absolute top-[-12%] left-[-30%] w-[160%] max-w-none select-none"
              />
            </span>
          </li>
        ))}
      </ul>
    </Section>
  )
}

function Experience() {
  return (
    <Section id="experience" title="Plot twist: I’ve been doing more than just networking.">
      <div className="grid gap-[clamp(24px,5vw,80px)] md:grid-cols-[auto_minmax(0,1fr)] md:items-end">
        <span className="font-wide text-[clamp(110px,16vw,240px)] leading-[0.8] text-disc">{workIntro.years}</span>
        <div className="flex max-w-[44ch] flex-col gap-4">
          <p className="font-display text-[clamp(22px,2.6vw,34px)] leading-[1.1] font-bold tracking-[-0.02em] text-balance">
            years of getting businesses found by the people looking for them.
          </p>
          <p className="text-lede text-mute">{sideQuest}</p>
        </div>
      </div>
      {roles.length > 0 && (
        <ol className="mt-12 flex flex-col border-t border-line">
          {roles.map((r) => (
            <li key={`${r.company}-${r.period}`} className="grid gap-1 border-b border-line py-5 sm:grid-cols-[minmax(0,220px)_1fr] sm:gap-6">
              <span className="text-ui text-mute uppercase">{r.period}</span>
              <div>
                <h3 className="font-display text-[20px] font-bold">
                  {r.role}, {r.company}
                </h3>
                {r.note && <p className="mt-1 text-lede text-mute">{r.note}</p>}
              </div>
            </li>
          ))}
        </ol>
      )}
    </Section>
  )
}

function Approach() {
  return (
    <Section id="approach" title="Here’s how working with me goes.">
      <ol className="max-w-[860px]">
        {approach.map((a, i) => (
          <li key={a.title} className="grid gap-x-6 gap-y-1 border-t border-line py-6 first:border-t-0 first:pt-0 sm:grid-cols-[40px_1fr]">
            <span className="font-display text-[22px] leading-tight font-black text-disc">{i + 1}</span>
            <div>
              <h3 className="font-display text-[clamp(22px,2.4vw,30px)] leading-tight font-extrabold tracking-[-0.02em]">{a.title}</h3>
              <p className="mt-2 text-lede text-mute">{a.note}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}

function Contact() {
  const linkedin = socials.find((s) => s.name === 'LinkedIn')
  return (
    <Section id="contact" title="Got something interesting cooking?">
      <div className="flex flex-col items-start gap-8">
        <p className="max-w-[44ch] text-lede text-mute">Good conversations often lead to great projects. {contactNote}</p>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
          <WhatsAppButton>Message me on WhatsApp</WhatsAppButton>
          {linkedin && (
            <a href={linkedin.href} target="_blank" rel="noopener noreferrer" className="link font-display text-[18px] font-bold">
              or find me on LinkedIn
            </a>
          )}
        </div>
      </div>
    </Section>
  )
}

export default function Work() {
  return (
    <main className="flex-1">
      <Hero />
      <Expertise />
      <Experience />
      <Approach />
      <Contact />
    </main>
  )
}
