// Winter crew hoodie + jacket offer (/offers/winter-crew-hoodies/).
//
// BLOCKING before ads run: Steve has not confirmed the winter price.
// Set WINTER_HOODIE_PRICE to a number (e.g. 25) once he does; until then the
// page shows "Ask for your price" everywhere a price would appear.
export const WINTER_HOODIE_PRICE: number | 'TBD' = 25 // Steve's confirmed $25 hoodie (24 pieces, two-color logo), 2026-10-20

// 24 matches the $25 hoodie minimum Steve confirmed on 2026-10-20
// (src/data/apparelOffers.js). Steve still has to confirm it holds for the
// winter garments, jackets included.
export const WINTER_MINIMUM = 24

export const winterPriceLabel =
  WINTER_HOODIE_PRICE === 'TBD' ? 'Ask for your price' : `Hoodies $${WINTER_HOODIE_PRICE} each`

// Value sent to the GHL "Website Form" field. The "00 Website Form Router"
// workflow has no branch for it yet, so leads fall to its default branch
// (tag contact-quote-request) until a winter-crew-hoodies branch is added.
export const WINTER_WEBSITE_FORM = 'winter-crew-hoodies'

export const quantityBands = ['24-47', '48-99', '100+'] as const

export const garmentChoices = [
  { key: 'hoodies', label: 'Hoodies' },
  { key: 'jackets', label: 'Jackets' },
  { key: 'booth-shirts', label: 'Trade show booth shirts' },
  { key: 'not-sure', label: 'Not sure yet' },
] as const
