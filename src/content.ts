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
 * Only the "7 years" and the three original disciplines come from the bio. Nothing else is claimed.
 * Add real roles to `roles` and a timeline appears. */

export const workIntro = {
  years: 7,
  lede: 'I’ve spent seven years making businesses easier to find, through SEO, digital marketing and business development. I also design and build websites, and work with AI. Not everything starts with a perfect brief, and that’s usually where it gets interesting.',
}

/** `face` is the expression that pops up next to the skill on hover. */
export const expertise: { title: string; blurb: string; face: FaceKey }[] = [
  {
    title: 'SEO',
    blurb: 'Getting your site in front of people who are already searching for what you do. Technical fixes, content, and keeping up with whatever Google changes next.',
    face: 'l_up',
  },
  {
    title: 'Digital marketing',
    blurb: 'Working out who you’re talking to, where they spend their time and what makes them click, then testing until it works.',
    face: 'l_right',
  },
  {
    title: 'Business development',
    blurb: 'Finding the opportunities worth going after and starting the right conversations. A lot of it is research before the first message.',
    face: 'base',
  },
  {
    title: 'Website design',
    blurb: 'Layouts and visuals that look like your business and make it obvious what a visitor should do next.',
    face: 'l_left',
  },
  {
    title: 'Website development',
    blurb: 'Building the site so it loads fast, works on a phone and can be found by search engines from day one.',
    face: 'x_intense',
  },
  {
    title: 'AI',
    blurb: 'Putting AI tools to work on research, content and repetitive tasks, and being honest about where a person still does it better.',
    face: 'l_right',
  },
]

export const sideQuest = 'Outside work I’m usually travelling, or planning the next trip.'

/** Add real roles here and a timeline appears. Left empty on purpose: no dates or employers are made up. */
export const roles: { role: string; company: string; period: string; note?: string }[] = []

export const approach = [
  {
    title: 'Start with the conversation',
    note: 'Most of what matters isn’t in the brief. I’d rather ask a few awkward questions early than guess.',
  },
  {
    title: 'Look at what’s already there',
    note: 'Search data, the site itself, competitors, how people actually behave. The thinking behind the work matters too.',
  },
  {
    title: 'Lay out the options',
    note: 'There’s usually more than one way to solve a problem. You get the options and my pick, with reasons.',
  },
  {
    title: 'Ship it, then keep watching',
    note: 'Launching is the start. See what moves, drop what doesn’t.',
  },
]

export const contactNote = 'Tell me what you’re working on, even if the brief is still a napkin sketch.'
export const whatsappText = 'Hi Pallav, I saw your portfolio and I’ve got something I’d like to talk about.'
