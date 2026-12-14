import { faces, person } from '../content'
import { useTheme } from '../hooks'
import type { Route } from '../router'

const links: { label: string; href: string; route: Route }[] = [
  { label: 'Home', href: '#/', route: 'home' },
  { label: 'Work', href: '#/work', route: 'work' },
]

export default function Header({ route }: { route: Route }) {
  const [dark, toggle] = useTheme()
  return (
    <header className="gutter relative z-40 flex items-center justify-between gap-3 pt-[clamp(14px,2.4vh,24px)]">
      <a href="#/" className="flex items-center gap-2.5">
        <span className="relative size-8 shrink-0 overflow-hidden rounded-full bg-disc">
          <img src={faces.base.src} alt="" className="absolute top-[-12%] left-[-30%] w-[160%] max-w-none" />
        </span>
        <span className="font-display text-[15px] font-bold max-[420px]:hidden">{person.handle}</span>
      </a>
      <div className="flex items-center gap-4 sm:gap-6">
        <nav aria-label="Main" className="flex items-center gap-1">
          {links.map((l) => (
            <a
              key={l.route}
              href={l.href}
              aria-current={route === l.route ? 'page' : undefined}
              className="nav-link font-display text-[15px] font-bold"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          onClick={toggle}
          aria-pressed={dark}
          aria-label="Dark mode"
          className="h-7 w-12 shrink-0 cursor-pointer rounded-full bg-sun p-1"
        >
          <span className={`block size-5 rounded-full bg-ink transition-transform ${dark ? 'translate-x-5' : ''}`} />
        </button>
      </div>
    </header>
  )
}
