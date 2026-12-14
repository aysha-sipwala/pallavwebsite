export const person = { name: 'Pallav', handle: '@pallavmehta' }

export const bio = [
  'Rankings bhi chahiye, mountains bhi.',
  'Seven years of making businesses more discoverable through SEO, digital marketing and business development. I spend my days decoding algorithms, finding growth opportunities and figuring out what makes people click.',
  'When I’m not working, I’m either travelling or planning my next trip. My browser history is basically half Google Analytics, half Google Maps.',
]

export const socials = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/pallav-digital-service-provider/' },
  { name: 'Instagram', href: 'https://www.instagram.com/mr.pal_love?dmpr=MTZheWY0dDIxMnBzdw==' },
  // wa.me takes the number as digits only, country code first.
  { name: 'WhatsApp', href: 'https://wa.me/917859951965' },
  { name: 'Facebook', href: 'https://www.facebook.com/share/1DpajnMvSJ/?mibextid=wwXIfr' },
]

const face = (file: string, mood: string) => ({ src: `/faces/${file}.webp`, mood })

// Expressions without artwork yet borrow the neutral portrait. Swap in the file name once it exists.
export const faces = {
  base: face('base', 'chill'),
  l_left: face('l_left', 'watching you'),
  l_right: face('l_right', 'watching you'),
  l_up: face('l_up', 'thinking'),
  x_intense: face('x_intense', 'losing patience'),
  x_sleepy: face('x_sleepy', 'sleepy'),
  x_cross: face('base', 'suspicious'),
  x_tongue: face('base', 'goofy'),
  x_shock: face('base', 'startled'),
  x_laugh: face('base', 'cackling'),
  x_skeptic: face('base', 'unconvinced'),
  x_whistle: face('base', 'innocent'),
  x_smug: face('base', 'smug'),
  x_dizzy: face('base', 'seeing stars'),
  g_grimace: face('base', 'being squeezed'),
  g_ouch: face('base', 'OW'),
  g_squish: face('base', 'pinched'),
}

export type FaceKey = keyof typeof faces

export const releaseFaces: FaceKey[] = ['x_tongue', 'x_laugh', 'x_skeptic', 'x_whistle', 'x_smug', 'x_cross']

/** Landmarks in image UV space, v measured from the top. */
export const rig = {
  disc: { x: 0.5, y: 0.58, r: 0.41 },
  nose: { x: 0.505, y: 0.505, r: 0.04 },
  cheeks: [
    { x: 0.385, y: 0.53 },
    { x: 0.625, y: 0.53 },
  ],
  face: { x: 0.5, y: 0.51, rx: 0.175, ry: 0.23 },
  hairLine: 0.26,
  sides: 0.19,
}

/* ---------- Work page ----------
 * Everything below is deliberately factual. Only the "7 years" and the three disciplines come from the bio.
 * Fill in `roles` and `projects` with real details; nothing is invented on your behalf. */

export const workIntro = {
  years: 7,
  lede: 'Seven years of making businesses easier to find: SEO, digital marketing and business development. Not everything starts with a perfect brief, and honestly, that’s usually where it gets interesting.',
}

export type ArtKey = 'seo' | 'click' | 'growth' | 'data'

export const expertise: { title: string; blurb: string; art: ArtKey; color: string; on: string }[] = [
  {
    title: 'SEO',
    blurb: 'Making sure the right people can actually find you. Part detective work, part patience, and a lot of reading what Google is quietly hinting at.',
    art: 'seo',
    color: '#2f4bf0',
    on: '#ffffff',
  },
  {
    title: 'Digital marketing',
    blurb: 'Figuring out what makes people click, and why they don’t. Less shouting, more understanding who’s on the other side of the screen.',
    art: 'click',
    color: '#f2b31b',
    on: '#12141b',
  },
  {
    title: 'Business development',
    blurb: 'Spotting growth opportunities worth chasing, then having the right conversations to chase them. Yes, there’s networking. There’s also homework.',
    art: 'growth',
    color: '#2f4bf0',
    on: '#ffffff',
  },
  {
    title: 'Analytics',
    blurb: 'Half my browser history is Google Analytics. Numbers are only useful once they tell you what to do next, so that’s the part I care about.',
    art: 'data',
    color: '#f2b31b',
    on: '#12141b',
  },
]

/** The three hats from the bio. */
export const hats = [
  { title: 'SEO', note: 'Decoding algorithms, finding what’s holding a site back, and fixing it.' },
  { title: 'Digital marketing', note: 'Working out what makes people click, and building around it.' },
  { title: 'Business development', note: 'Finding growth opportunities and making the first conversation count.' },
]

export const sideQuest = 'Outside work: travelling, or planning the next trip. Browser history: half Google Analytics, half Google Maps.'

/** Add real roles here and a timeline appears. Left empty on purpose: no dates or employers are made up. */
export const roles: { role: string; company: string; period: string; note?: string }[] = []

export type ProjectArt = 'serp' | 'funnel' | 'path'

export type Project = {
  id: string
  title: string
  label: string
  blurb: string
  art: ProjectArt
  /** Real screenshot (path under /public). Replaces the illustration when set. */
  image?: string
  href?: string
  /** Remove this flag once the entry describes real work. */
  placeholder?: boolean
}

export const projects: Project[] = [
  {
    id: '01',
    title: 'Your best case study goes here',
    label: 'SEO',
    blurb: 'The problem, what I did, what changed. Two honest sentences. Edit this entry in content.ts.',
    art: 'serp',
    placeholder: true,
  },
  {
    id: '02',
    title: 'And a second, because one is a coincidence',
    label: 'Digital marketing',
    blurb: 'Same format, different challenge. Add a screenshot and a link if there’s one to show.',
    art: 'funnel',
    placeholder: true,
  },
  {
    id: '03',
    title: 'The one I tell people about at dinner',
    label: 'Business development',
    blurb: 'Every portfolio has one. Swap this for the real story behind it.',
    art: 'path',
    placeholder: true,
  },
]

export const approach = [
  {
    title: 'Listen first',
    note: 'Good conversations often lead to great projects. Most of the useful stuff isn’t in the brief anyway.',
  },
  {
    title: 'Dig in',
    note: 'Data, search behaviour, what people actually click. The thinking behind the work matters too.',
  },
  {
    title: 'Pick a path',
    note: 'There’s usually more than one way to solve a problem. I’d rather lay out the options than pretend there’s only one.',
  },
  {
    title: 'Ship, measure, adjust',
    note: 'Try it, watch what happens, keep what works. Rankings are the fun part. The follow-through is the job.',
  },
]

export const contactNote = 'Tell me what you’re working on, even if the brief is still a napkin sketch.'
export const whatsappText = 'Hi Pallav, I saw your portfolio and I’ve got something I’d like to talk about.'
