// Quoted text is word for word from "Lauren Zillow reviews - website selects.md" and the
// approved mockup. "…" marks where the pulled text was cut. Do not fill gaps from memory:
// get the full wording from Zillow first. People who posted under a username whose real
// name isn't clear are labelled by what they did, not by a guessed name.
export interface Review { quote: string; who: string; date: string }

export const reviews = {
  anmol: {
    quote: 'We are a military family that was PCSing to Fort Riley. She not only helped make the move smooth but she considered all of our needs and wants…',
    who: 'Buyer, Wamego',
    date: 'August 2024',
  },
  december: {
    quote: 'She made everything feel so easy, stress free, and genuinely fun.',
    who: 'First-time buyers, Manhattan',
    date: 'December 2026',
  },
  // Same review as above, with its second pulled line.
  decemberFull: {
    quote: 'She made everything feel so easy, stress free, and genuinely fun. … we gained a friend along the way.',
    who: 'First-time buyers, Manhattan',
    date: 'December 2026',
  },
  firstPurchase: {
    quote: '…a lot less stressful…',
    who: 'First-time buyer',
    date: 'December 2025',
  },
  lindsay: {
    quote: 'Lauren provided detailed video tours, helpful area information, inspection scheduling, repair coordination and every other thing we needed…',
    who: 'Lindsay B., bought from out of state',
    date: 'September 2025',
  },
  cheyenne: {
    quote: '…she video chatted so many houses for me…',
    who: 'Cheyenne B., bought virtually, then sold',
    date: 'June 2026',
  },
  covid: {
    quote: '…our advocate on the ground…',
    who: 'Military family, virtual-only tours',
    date: 'January 2021',
  },
  linnea: {
    quote: '…knowledgeable, responsive, and genuinely invested…',
    who: 'Linnea R., sold in Manhattan',
    date: 'June 2026',
  },
  courtney: {
    quote: 'A Manhattan native, she is very familiar with the area. … She is extremely responsive and handles everything for each transaction seamlessly on the back end.',
    who: 'Courtney K., bought and sold',
    date: 'June 2026',
  },
  courtneyCommunity: {
    quote: '…volunteers a lot of her time in the community…',
    who: 'Courtney K., bought and sold',
    date: 'June 2026',
  },
} satisfies Record<string, Review>;
