import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import { approach, contactNote, expertise, hats, projects, roles, sideQuest, socials, whatsappText, workIntro } from '../content'
import { Art, PreviewArt } from './workArt'

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined' || reduceMotion()) {
      el.dataset.in = '1'
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        el.dataset.in = '1'
        io.disconnect()
      },
      { threshold: 0.12, rootMargin: '0px 0px -5% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} className={`reveal ${className}`} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </div>
  )
}

function Section({
  id,
  index,
  label,
  title,
  aside,
  children,
}: {
  id: string
  index: string
  label: string
  title: ReactNode
  aside?: ReactNode
  children: ReactNode
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="gutter border-t border-line py-[clamp(56px,11vh,128px)]">
      <Reveal className="mb-[clamp(32px,6vh,64px)] flex flex-col gap-4">
        <p className="font-mono text-micro text-mute uppercase">
          {index} / {label}
        </p>
        <h2 id={`${id}-title`} className="h2 max-w-[20ch]">
          {title}
        </h2>
        {aside && <p className="font-serif text-[clamp(20px,2vw,28px)] italic text-mute">{aside}</p>}
      </Reveal>
      {children}
    </section>
  )
}

const sections = [
  { id: 'expertise', label: 'Expertise' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'approach', label: 'Approach' },
  { id: 'contact', label: 'Contact' },
]

function jump(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' })
}

function Hero() {
  return (
    <section aria-labelledby="work-title" className="gutter pt-[clamp(28px,7vh,72px)] pb-[clamp(40px,8vh,88px)]">
      <h1 id="work-title" className="headline text-[clamp(44px,10.4vw,176px)] leading-[0.92] text-balance">
        So, what do I <span className="marker">actually</span> do?
      </h1>
      <div className="mt-[clamp(28px,5vh,56px)] grid gap-8 md:grid-cols-[minmax(0,460px)_1fr] md:items-end md:justify-between">
        <p className="text-lede text-mute">{workIntro.lede}</p>
        <nav aria-label="On this page" className="flex flex-wrap gap-2 md:justify-end">
          {sections.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => jump(s.id)}
              className="chip cursor-pointer rounded-full border border-line px-4 py-2 font-display text-[14px] font-bold"
            >
              <span className="mr-1.5 font-mono text-[11px] font-medium text-mute">0{i + 1}</span>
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
    <Section
      id="expertise"
      index="01"
      label="Expertise"
      title={
        <>
          A few things I’m <em>good</em> at.
        </>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {expertise.map((e, i) => (
          <Reveal key={e.title} delay={i * 70} className="flex">
            <article
              className="skill group relative flex min-h-[380px] w-full flex-col justify-between overflow-hidden rounded-3xl border border-line bg-field p-6"
              style={{ '--c': e.color, '--on': e.on } as CSSProperties}
            >
              <div className="flex items-start justify-between font-mono text-micro text-mute uppercase transition-colors group-hover:text-(--on)">
                <span>0{i + 1}</span>
                <span aria-hidden="true" className="skill-arrow">
                  ↗
                </span>
              </div>
              <div className="mx-auto my-4 h-[110px] w-[150px] text-ink transition-colors group-hover:text-(--on)">
                <Art name={e.art} />
              </div>
              <div className="flex flex-col gap-3 transition-colors group-hover:text-(--on)">
                <h3 className="flex font-display text-[28px] leading-none font-extrabold tracking-[-0.03em] xl:min-h-[2em] xl:items-end">
                  {e.title}
                </h3>
                <p className="text-[15px] leading-[1.5] text-mute transition-colors group-hover:text-(--on)">{e.blurb}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

function Experience() {
  return (
    <Section
      id="experience"
      index="02"
      label="Experience"
      title={
        <>
          Plot twist: I’ve been doing more than just <em>networking</em>.
        </>
      }
    >
      <div className="grid gap-[clamp(32px,6vw,96px)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <Reveal>
          <div className="flex items-end gap-4">
            <span className="font-wide text-[clamp(120px,18vw,260px)] leading-[0.8] text-disc">{workIntro.years}</span>
            <span className="max-w-[12ch] pb-2 font-display text-[clamp(18px,1.8vw,24px)] leading-[1.15] font-bold">
              years of helping businesses get found.
            </span>
          </div>
        </Reveal>
        <div>
          <ul className="flex flex-col">
            {hats.map((h, i) => (
              <li key={h.title}>
                <Reveal delay={i * 80}>
                  <div className="row grid gap-1 border-t border-line py-5 sm:grid-cols-[minmax(0,220px)_1fr] sm:gap-6">
                    <h3 className="font-display text-[22px] font-extrabold tracking-[-0.02em]">{h.title}</h3>
                    <p className="text-lede text-mute">{h.note}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
          {roles.length > 0 && (
            <ol className="mt-8 flex flex-col border-t border-line">
              {roles.map((r) => (
                <li key={`${r.company}-${r.period}`} className="grid gap-1 border-b border-line py-5 sm:grid-cols-[minmax(0,220px)_1fr] sm:gap-6">
                  <span className="font-mono text-micro text-mute uppercase">{r.period}</span>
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
          <Reveal className="mt-8 border-t border-line pt-6">
            <p className="font-serif text-[clamp(20px,2vw,26px)] leading-snug italic text-balance">{sideQuest}</p>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}

function Projects() {
  const layout = ['md:col-span-12', 'md:col-span-7', 'md:col-span-5 md:mt-[clamp(32px,8vw,120px)]']
  const ratio = ['aspect-[4/3] md:aspect-[2/1]', 'aspect-[16/10]', 'aspect-[4/3]']
  return (
    <Section
      id="projects"
      index="03"
      label="Projects"
      title={
        <>
          Enough about me. Here’s what I’ve been <em>up to</em>.
        </>
      }
      aside="Here’s where things get interesting."
    >
      <div className="grid gap-x-[clamp(16px,2.4vw,36px)] gap-y-[clamp(40px,7vw,80px)] md:grid-cols-12">
        {projects.map((p, i) => {
          const Tag = p.href ? 'a' : 'div'
          return (
            <Reveal key={p.id} className={layout[i % layout.length]}>
              <Tag
                {...(p.href ? { href: p.href, target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="project group block"
              >
                <div className={`project-frame relative overflow-hidden rounded-3xl ${ratio[i % ratio.length]}`} data-art={p.image ? undefined : p.art}>
                  <div className="project-art h-full w-full" data-art={p.art}>
                    {p.image ? <img src={p.image} alt="" className="h-full w-full object-cover" /> : <PreviewArt name={p.art} />}
                  </div>
                  <span className="absolute top-4 left-4 rounded-full bg-page px-3 py-1.5 font-mono text-micro uppercase">{p.label}</span>
                  {p.placeholder && (
                    <span className="absolute top-4 right-4 rounded-full border border-page/40 bg-ink/70 px-3 py-1.5 font-mono text-micro text-page uppercase backdrop-blur">
                      Placeholder
                    </span>
                  )}
                </div>
                <div className="mt-5 grid grid-cols-[auto_1fr_auto] items-baseline gap-x-4 gap-y-2">
                  <span className="font-mono text-micro text-mute">{p.id}</span>
                  <h3 className="font-display text-[clamp(22px,2.4vw,34px)] leading-[1.05] font-extrabold tracking-[-0.03em] text-balance">
                    {p.title}
                  </h3>
                  {p.href && (
                    <span aria-hidden="true" className="project-go font-display text-[22px] font-bold">
                      ↗
                    </span>
                  )}
                  <p className="col-start-2 max-w-[56ch] text-lede text-mute">{p.blurb}</p>
                </div>
              </Tag>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}

function Approach() {
  return (
    <Section
      id="approach"
      index="04"
      label="Approach"
      title={
        <>
          There’s usually more than one way to <em>solve</em> a problem.
        </>
      }
    >
      <ol className="flex flex-col">
        {approach.map((a, i) => (
          <li key={a.title}>
            <Reveal delay={i * 60}>
              <div className="step grid items-baseline gap-x-8 gap-y-2 border-t border-line py-[clamp(20px,3.4vw,36px)] md:grid-cols-[96px_minmax(0,1fr)_minmax(0,1fr)]">
                <span className="font-mono text-micro text-mute">0{i + 1}</span>
                <h3 className="step-title font-display text-[clamp(28px,4.4vw,64px)] leading-none font-extrabold tracking-[-0.04em]">
                  {a.title}
                </h3>
                <p className="font-serif text-[clamp(19px,1.7vw,24px)] leading-snug italic text-mute md:max-w-[40ch]">{a.note}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}

function Contact() {
  const whatsapp = socials.find((s) => s.name === 'WhatsApp')
  const linkedin = socials.find((s) => s.name === 'LinkedIn')
  return (
    <section id="contact" aria-labelledby="contact-title" className="gutter border-t border-line py-[clamp(56px,11vh,128px)]">
      <Reveal className="flex flex-col items-start gap-8">
        <p className="font-mono text-micro text-mute uppercase">05 / Contact</p>
        <h2 id="contact-title" className="h2 max-w-[16ch]">
          Got something interesting <em>cooking</em>?
        </h2>
        <p className="max-w-[44ch] text-lede text-mute">
          Good conversations often lead to great projects. {contactNote}
        </p>
        <div className="flex flex-wrap items-center gap-3">
          {whatsapp && (
            <a
              href={`${whatsapp.href}?text=${encodeURIComponent(whatsappText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="cta inline-flex items-center gap-3 rounded-full bg-disc px-7 py-4 font-display text-[18px] font-bold text-white"
            >
              Say hello on WhatsApp <span aria-hidden="true">↗</span>
            </a>
          )}
          {linkedin && (
            <a
              href={linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              className="chip inline-flex items-center gap-3 rounded-full border border-line px-7 py-4 font-display text-[18px] font-bold"
            >
              Or find me on LinkedIn <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </Reveal>
    </section>
  )
}

export default function Work() {
  return (
    <main className="flex-1">
      <Hero />
      <Expertise />
      <Experience />
      <Projects />
      <Approach />
      <Contact />
    </main>
  )
}
