export type PackageId = 'save-the-date' | 'signature' | 'bespoke';

export type DesignId =
  | 'olive-seal'
  | 'rose-ribbon'
  | 'golden-thread'
  | 'the-white-dove'
  | 'blooming-heart'
  | 'the-garden-door';

export interface StudioPackage {
  id: PackageId;
  name: string;
  priceLabel: string;
  priceEur: number;
  summary: string;
  features: string[];
  revisionCopy: string;
  hostingCopy?: string;
}

export interface DesignDemoData {
  coupleLine: string;
  partnerOne: string;
  partnerTwo: string;
  dateDisplay: string;
  isoDate: string;
  timeDisplay: string;
  venueName: string;
  venueCity: string;
  venueAddress: string;
  dressCode: string;
  openingNote: string;
  schedule: Array<{ time: string; title: string; detail: string }>;
  extras: string[];
}

export interface InvitationDesign {
  id: DesignId;
  indexLabel: string;
  name: string;
  kicker: string;
  description: string;
  fullDescription: string;
  defaultPackageId: PackageId;
  availablePackages: PackageId[];
  priceLabel: string;
  demoUrl: string;
  demoVideoUrl?: string;
  liveDemoUrl?: string;
  featuring: string[];
  includedItems?: string[];
  palette: {
    canvas: string;
    accent: string;
    ink: string;
    border: string;
    mutedInk: string;
    cardBg: string;
  };
  themeVariant: 'olive' | 'rose' | 'gold' | 'dove';
  demo: DesignDemoData;
}

export interface StudioCopy {
  brandName: string;
  headline: string;
  subline: string;
  primaryCta: string;
  skipCta: string;
  collectionHeading: string;
  steps: string[];
  deliveryNote: string;
  refundNote: string;
  faqs: Array<{ question: string; answer: string }>;
}

export const STUDIO_COPY: StudioCopy = {
  brandName: 'Vow & Verse',
  headline: "They'll want to open it twice.",
  subline: 'Digital wedding invitations, made for you and shared in one link.',
  primaryCta: 'Open a sample',
  skipCta: 'Skip to collection',
  collectionHeading: 'The Collection',
  steps: [
    'Pick your design and send a request.',
    'Confirm on WhatsApp, pay securely and share your details.',
    'Review your draft, then share your link.',
  ],
  deliveryNote:
    'First draft within 3 days of receiving all details (Bespoke timing agreed with you).',
  refundNote: 'Full refund if you cancel before we start your draft.',
  faqs: [
    {
      question: 'How long does it take to receive my first draft?',
      answer:
        'First draft within 3 days of receiving all details (Bespoke timing agreed with you).',
    },
    {
      question: 'What if I want to cancel my order?',
      answer: 'Full refund if you cancel before we start your draft.',
    },
    {
      question: 'How do guests open our invitation?',
      answer:
        'You receive one clean link to share on WhatsApp, text message, or email. Guests open it straight in their phone or desktop browser—no app required.',
    },
    {
      question: 'Can we update details after sharing the link?',
      answer:
        'Minor factual updates like a revised arrival time or parking note can be updated without changing your link.',
    },
  ],
};

export const STUDIO_PACKAGES: StudioPackage[] = [
  {
    id: 'save-the-date',
    name: 'Save the date',
    priceLabel: '$35',
    priceEur: 35,
    summary: 'Envelope opening, names, photos, date and venue.',
    features: [
      'Animated envelope opening',
      'Names, photos, date and venue',
      'One shareable link for guests',
    ],
    revisionCopy: '1 revision round',
  },
  {
    id: 'signature',
    name: 'Signature',
    priceLabel: '$79',
    priceEur: 79,
    summary:
      'Envelope with music, countdown, calendar, venue map, up to 3 extra sections, RSVP and private dashboard.',
    features: [
      'Envelope opening with optional music',
      'Countdown, calendar add and venue map',
      'Up to 3 extra sections',
      'RSVP form and private dashboard',
    ],
    revisionCopy: '2 revision rounds',
    hostingCopy: 'Online for 12 months',
  },
  {
    id: 'bespoke',
    name: 'Bespoke',
    priceLabel: 'from $179',
    priceEur: 179,
    summary:
      'Everything in Signature with a new art direction and one custom illustration.',
    features: [
      'Everything in Signature',
      'Original art direction tailored to your wedding',
      'One custom illustration',
    ],
    revisionCopy: '3 revision rounds',
    hostingCopy: 'Timing agreed with you',
  },
];

export const INVITATION_DESIGNS: InvitationDesign[] = [
  {
    id: 'olive-seal',
    indexLabel: '01',
    name: 'Olive Seal: A Digital Wedding Invitation',
    kicker: '01. Save the Date',
    description: 'An olive envelope, a burgundy wax seal and your love story inside.',
    fullDescription:
      "Your guests tap the wax seal and watch the envelope open to reveal your names and photo. As they scroll, they find a countdown to your day, your story, your venue and answers to their questions, all in one link that's easy to share.\n\nPersonalised with your names, photos and wedding details. Ideal for garden, riad and destination weddings.",
    defaultPackageId: 'save-the-date',
    availablePackages: ['save-the-date'],
    priceLabel: '$35',
    demoUrl: 'https://olive-seal.vercel.app/',
    liveDemoUrl: 'https://olive-seal.vercel.app/',
    demoVideoUrl:
      'https://res.cloudinary.com/dhkyla1rv/video/upload/v1798292550/Screen_Recording_2026-12-26_114913.mp4',
    featuring: [
      'Olive envelope & burgundy wax seal,',
      'countdown, story & venue details,',
      'personalised in one shareable link.',
    ],
    palette: {
      canvas: '#F6F4EF',
      accent: '#6B212E',
      ink: '#22291D',
      border: '#BFA26A',
      mutedInk: '#5B6353',
      cardBg: '#FBF9F4',
    },
    themeVariant: 'olive',
    demo: {
      coupleLine: 'Celebrate the marriage of',
      partnerOne: 'Clara',
      partnerTwo: 'Julian',
      dateDisplay: 'October 14, 2027',
      isoDate: '2027-10-14T15:30:00',
      timeDisplay: 'Three thirty in the afternoon',
      venueName: 'Villa San Lorenzo',
      venueCity: 'Siena, Tuscany',
      venueAddress: 'Strada delle Colline 18, 53100 Siena',
      dressCode: 'Garden black tie in muted earth tones',
      openingNote:
        'Together with our families, we joyfully invite you to gather beneath the olive trees for an autumn weekend of vows, dinner, and unhurried conversation.',
      schedule: [
        { time: '15:30', title: 'Ceremony', detail: 'South terrace courtyard' },
        { time: '17:00', title: 'Aperitivo', detail: 'Cypress lawn & string trio' },
        { time: '19:30', title: 'Dinner & Dancing', detail: 'Long candlelit table in the loggia' },
      ],
      extras: ['Travel & Stays', 'Weekend Menu', 'Guest Notes'],
    },
  },
  {
    id: 'rose-ribbon',
    indexLabel: '02',
    name: 'Rose Ribbon: Romantic Digital Wedding Invitation with RSVP',
    kicker: '02. Signature',
    description:
      "A blush rose invitation that opens with a wax seal and gathers your guests' replies.",
    fullDescription:
      "Your guests tap the wax seal, the ribbon opens and your celebration begins. Soft blush tones and rose details carry them through your day in one easy link.\n\nPerfect for romantic, garden and destination weddings.",
    defaultPackageId: 'signature',
    availablePackages: ['signature'],
    priceLabel: '$79',
    demoUrl: '#demo/rose-ribbon',
    demoVideoUrl:
      'https://res.cloudinary.com/dhkyla1rv/video/upload/v1798322506/Recording_2026-12-26_142921.mp4',
    featuring: [
      'Wax seal & ribbon opening with music,',
      'countdown, calendar & venue map,',
      'online RSVP & private couple dashboard.',
    ],
    includedItems: [
      'Envelope opening with wax seal and music',
      'Your names, date and welcome message',
      'Live countdown and add-to-calendar button',
      'Venue details, map and directions',
      'Your love story, dress code and photo gallery',
      'Online RSVP with a private couple dashboard',
      '2 rounds of changes, online for 12 months',
    ],
    palette: {
      canvas: '#F8F1F0',
      accent: '#7E3544',
      ink: '#342326',
      border: '#D6B4B8',
      mutedInk: '#755B60',
      cardBg: '#FCF7F6',
    },
    themeVariant: 'rose',
    demo: {
      coupleLine: 'Request the pleasure of your company',
      partnerOne: 'Elena',
      partnerTwo: 'Matteo',
      dateDisplay: 'June 19, 2027',
      isoDate: '2027-06-19T16:00:00',
      timeDisplay: 'Four o’clock in the afternoon',
      venueName: 'Masia del Vent',
      venueCity: 'Empordà, Girona',
      venueAddress: 'Camí de la Serra 4, 17111 Girona',
      dressCode: 'Romantic garden attire in soft blush & neutrals',
      openingNote:
        'A long table in the courtyard, late June light, and the people who have walked beside us. We would be honored to have you there.',
      schedule: [
        { time: '16:00', title: 'Welcome & Vows', detail: 'Stone chapel patio' },
        { time: '17:30', title: 'Cocktail Hour', detail: 'Rose garden overlooking the valley' },
        { time: '20:00', title: 'Feast Under Lanterns', detail: 'Main courtyard' },
      ],
      extras: ['Your Love Story', 'Dress Code', 'Photo Gallery'],
    },
  },
  {
    id: 'golden-thread',
    indexLabel: '03',
    name: 'Golden Thread: Animated Embroidery Save the Date',
    kicker: '03. Save the Date',
    description:
      'A wedding invitation that stitches itself, with your names at the heart of it.',
    fullDescription:
      "Your guests tap to open and watch a golden thread embroider an arch of blooming flowers, finished by two swallows. Then your names appear.\n\nThey scroll on to discover your photos, love story, wedding date and venue, all in one link that's easy to share.",
    defaultPackageId: 'save-the-date',
    availablePackages: ['save-the-date'],
    priceLabel: '$35',
    demoUrl: '#demo/golden-thread',
    demoVideoUrl:
      'https://res.cloudinary.com/dhkyla1rv/video/upload/v1798551593/Recording_2026-12-28_122614.mp4',
    featuring: [
      'Animated golden embroidery intro,',
      'love story, couple photos & venue,',
      'add-to-calendar & one shareable link.',
    ],
    includedItems: [
      'Cinematic embroidery intro',
      'Your names and couple photo',
      'Your love story',
      'Wedding date with add-to-calendar',
      'Venue details and photos',
      'Photo gallery',
      'One shareable link',
      '1 revision round',
    ],
    palette: {
      canvas: '#FAF7F0',
      accent: '#8B6D38',
      ink: '#2D261B',
      border: '#C9AD74',
      mutedInk: '#6E6350',
      cardBg: '#FDFBF6',
    },
    themeVariant: 'gold',
    demo: {
      coupleLine: 'Save the date for',
      partnerOne: 'Nadia',
      partnerTwo: 'Thomas',
      dateDisplay: 'September 4, 2027',
      isoDate: '2027-09-04T14:00:00',
      timeDisplay: 'Formal invitation to follow',
      venueName: 'Pavillon de Verre',
      venueCity: 'Lyon, France',
      venueAddress: '12 Quai Saint-Antoine, 69002 Lyon',
      dressCode: 'Details shared with the full invitation',
      openingNote:
        'Please mark your calendar for our autumn celebration along the river in Lyon. Scroll through our story, favorite photographs, and venue details below.',
      schedule: [
        { time: '14:00', title: 'Ceremony', detail: 'City hall courtyard' },
        { time: '18:00', title: 'Evening Reception', detail: 'Pavillon de Verre' },
      ],
      extras: ['Your Love Story', 'Venue Photos', 'Photo Gallery'],
    },
  },
  {
    id: 'the-white-dove',
    indexLabel: '04',
    name: 'The White Dove: Cinematic Digital Wedding Invitation',
    kicker: '04. Save the Date',
    description: 'The doors open, a white dove leads the way, and your names appear.',
    fullDescription:
      'Your guests tap to enter as ivory doors open onto a candlelit hall. A white dove guides them down a flower-lined aisle before your names appear.\n\nThey scroll on through your love story, wedding date, venue and favorite photos, framed by soft drapes and growing flowers, all in one link.',
    defaultPackageId: 'save-the-date',
    availablePackages: ['save-the-date'],
    priceLabel: '$35',
    demoUrl: '#demo/the-white-dove',
    demoVideoUrl:
      'https://res.cloudinary.com/dhkyla1rv/video/upload/v1798657160/Recording_2026-12-30_120855.mp4',
    featuring: [
      'Cinematic door-and-dove intro,',
      'love story, venue & photo gallery,',
      'soft drapes & growing floral framing.',
    ],
    includedItems: [
      'Cinematic door-and-dove intro',
      'Your names and couple photo',
      'Your love story',
      'Wedding date with add-to-calendar',
      'Venue details and photos',
      'Photo gallery',
      'One shareable link',
      '1 revision round',
    ],
    palette: {
      canvas: '#FAF9F6',
      accent: '#7A6B57',
      ink: '#2A2622',
      border: '#D6CEC1',
      mutedInk: '#6D655B',
      cardBg: '#FEFDFA',
    },
    themeVariant: 'dove',
    demo: {
      coupleLine: 'Save the date for',
      partnerOne: 'Sofia',
      partnerTwo: 'Lucas',
      dateDisplay: 'November 14, 2027',
      isoDate: '2027-11-14T16:00:00',
      timeDisplay: 'Four o’clock in the afternoon',
      venueName: 'Grand Salon Ivory',
      venueCity: 'Paris, France',
      venueAddress: '24 Rue du Faubourg, 75008 Paris',
      dressCode: 'Details shared with the full invitation',
      openingNote:
        'Step through ivory doors into our candlelit celebration. Scroll through our story, favorite photographs, and venue details below.',
      schedule: [
        { time: '16:00', title: 'Ceremony', detail: 'Main candlelit hall' },
        { time: '18:30', title: 'Evening Reception', detail: 'Floral conservatory' },
      ],
      extras: ['Your Love Story', 'Venue Photos', 'Photo Gallery'],
    },
  },
  {
    id: 'blooming-heart',
    indexLabel: '05',
    name: 'Blooming Heart: Burgundy & Blush Digital Save the Date',
    kicker: '05. Save the Date',
    description: 'One tap, and a rose blooms into your love story.',
    fullDescription:
      'Your guests tap to watch a deep burgundy rose open into a candlelit floral aisle, leading to your names. They scroll on through your photos, love story, wedding date and venue, surrounded by burgundy and blush flowers.\n\nPerfect for fall, winter and romantic candlelit weddings, and easy to share in one link.',
    defaultPackageId: 'save-the-date',
    availablePackages: ['save-the-date'],
    priceLabel: '$35',
    demoUrl: '#demo/blooming-heart',
    demoVideoUrl:
      'https://res.cloudinary.com/dhkyla1rv/video/upload/v1798736999/Recording_2026-12-30_201827.mp4',
    featuring: [
      'Blooming rose video intro,',
      'burgundy & blush floral framing,',
      'tap-to-enlarge gallery & map link.',
    ],
    includedItems: [
      'Blooming rose video intro',
      'Your names and couple photo',
      'Your love story',
      'Wedding date with add-to-calendar',
      'Venue photo and map link',
      'Photo gallery with tap-to-enlarge',
      'Floating flowers and floral wreath ending',
      'One shareable link',
      '1 revision round',
    ],
    palette: {
      canvas: '#F9F2F3',
      accent: '#6E1F32',
      ink: '#2E1C21',
      border: '#D7B4BC',
      mutedInk: '#72555E',
      cardBg: '#FDF8F9',
    },
    themeVariant: 'rose',
    demo: {
      coupleLine: 'Save the date for',
      partnerOne: 'Maya',
      partnerTwo: 'Adam',
      dateDisplay: 'December 12, 2027',
      isoDate: '2027-12-12T17:00:00',
      timeDisplay: 'Five o’clock in the evening',
      venueName: 'Maison des Roses',
      venueCity: 'Bordeaux, France',
      venueAddress: '18 Cours de Verdun, 33000 Bordeaux',
      dressCode: 'Burgundy, blush & black tie optional',
      openingNote:
        'Under candlelight and winter roses, we invite you to celebrate the beginning of our next chapter together.',
      schedule: [
        { time: '17:00', title: 'Ceremony', detail: 'Candlelit floral aisle' },
        { time: '19:00', title: 'Dinner & Toasts', detail: 'Main conservatory' },
      ],
      extras: ['Your Love Story', 'Venue Map', 'Photo Gallery'],
    },
  },
  {
    id: 'the-garden-door',
    indexLabel: '06',
    name: 'The Garden Door | Digital Save the Date',
    kicker: '06. Signature',
    description:
      'A save the date that opens like a garden door. Your guests tap, step inside, and see your photo, your story, and your big day, all on their phone.',
    fullDescription:
      'Make your guests feel invited before the invitation even arrives.\n\nThe Garden Door is a personalized digital save the date designed for mobile. One tap swings open a floral door and reveals the two of you, followed by everything guests need to hold your date.\n\nNo app to download and no stamps to buy. Just text or email your private link.\n\nSkip the spreadsheet. Every RSVP lands in your private dashboard, so you can see your guest list take shape in real time.',
    defaultPackageId: 'signature',
    availablePackages: ['signature'],
    priceLabel: '$79',
    demoUrl: '#demo/the-garden-door',
    demoVideoUrl:
      'https://res.cloudinary.com/dhkyla1rv/video/upload/v1798747944/Recording_2026-12-31_191327.mp4',
    featuring: [
      'Animated floral garden door intro,',
      '3-moment Our Story timeline & map,',
      'early RSVP & private couple dashboard.',
    ],
    includedItems: [
      'Animated door-opening intro',
      'Your names, photo, wedding date, and location',
      '"Our Story" timeline with 3 moments and photos',
      'Calendar section with "Add to calendar" button',
      'Venue details, address, and map directions',
      'Photo gallery',
      'Early RSVP form with guest count and dietary notes',
      "Private couple dashboard: see who's coming, who can't make it, total guest count, and dietary notes or messages",
      'Your own link to share by text, email, or social media',
    ],
    palette: {
      canvas: '#F5F7F2',
      accent: '#3F5A42',
      ink: '#222E23',
      border: '#B9C7B5',
      mutedInk: '#586958',
      cardBg: '#FBFCF9',
    },
    themeVariant: 'olive',
    demo: {
      coupleLine: 'Save the date for',
      partnerOne: 'Hannah',
      partnerTwo: 'Daniel',
      dateDisplay: 'May 22, 2027',
      isoDate: '2027-05-22T15:00:00',
      timeDisplay: 'Three o’clock in the afternoon',
      venueName: 'The Conservatory Gardens',
      venueCity: 'Cotswolds, UK',
      venueAddress: '14 Meadow Lane, GL54 1AB Cheltenham',
      dressCode: 'Garden formal in soft spring tones',
      openingNote:
        'Step through our garden door and hold the date. Explore our story, venue directions, gallery, and share your early RSVP below.',
      schedule: [
        { time: '15:00', title: 'Ceremony', detail: 'Walled garden pergola' },
        { time: '16:30', title: 'Garden Drinks', detail: 'South conservatory lawn' },
        { time: '19:00', title: 'Dinner & Dancing', detail: 'Glasshouse pavilion' },
      ],
      extras: ['Our Story Timeline', 'Venue Map', 'Early RSVP Dashboard'],
    },
  },
];

export function getDesignById(id: DesignId): InvitationDesign {
  return INVITATION_DESIGNS.find((design) => design.id === id) ?? INVITATION_DESIGNS[0];
}

export function getPackageById(id: PackageId): StudioPackage {
  return STUDIO_PACKAGES.find((pkg) => pkg.id === id) ?? STUDIO_PACKAGES[1];
}
