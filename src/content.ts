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
