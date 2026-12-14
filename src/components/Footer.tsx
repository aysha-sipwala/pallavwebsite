import { socials } from '../content'

export default function Footer() {
  return (
    <footer className="gutter grid grid-cols-2 items-center gap-x-6 gap-y-3 border-t border-line py-5 text-mute md:flex md:flex-wrap md:justify-between">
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
  )
}
