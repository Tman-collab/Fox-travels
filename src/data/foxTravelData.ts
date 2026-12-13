export const DISPATCH_PHONE_E164 = '+263788651123';
export const DISPATCH_PHONE_DISPLAY = '+263 78 865 1123';
export const WHATSAPP_NUMBER = '263788651123';
export const BASE_ADDRESS = '7109, 6647 Mkhosana Township, Victoria Falls, Zimbabwe';
export const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Fox+Travel+Taxis+Victoria+Falls';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const IMAGES = {
  heroAirport: '/src/assets/images/hero_airport_transfer_1795911655869.jpg',
  chauffeur: '/src/assets/images/chauffeur_portrait_1795911656283.jpg',
  fallsGorge: '/src/assets/images/victoria_falls_gorge_1795911656941.jpg',
  safariHighway: '/src/assets/images/safari_highway_transfer_1795911657421.jpg',
  airportMinivan: '/src/assets/images/airport_minivan_fleet_1795911657979.jpg',
} as const;

export type TabId = 'book-ride' | 'airport-transfers' | 'tours-safari' | 'rate-card' | 'contact-fleet';

export interface RouteOption {
  id: string;
  route: string;
  shortLabel: string;
  subtitle: string;
  fareUsd: string;
  minUsd: number;
  maxUsd: number;
  duration: string;
  distance: string;
  category: 'airport' | 'town' | 'safari';
  icon: 'plane' | 'waterfall' | 'trees' | 'compass';
}

export const ROUTE_OPTIONS: RouteOption[] = [
  {
    id: 'vfa-town',
    route: 'Victoria Falls Airport (VFA) to Town / Hotels',
    shortLabel: 'VFA Airport → Hotels & Town',
    subtitle: 'Estimated 20 mins · Terminal meet & greet',
    fareUsd: '$30 – $35',
    minUsd: 30,
    maxUsd: 35,
    duration: '20 min',
    distance: '21.5 km',
    category: 'airport',
    icon: 'plane',
  },
  {
    id: 'mkhosana-falls',
    route: 'Mkhosana to Rainforest / Falls',
    shortLabel: 'Mkhosana → Rainforest / Falls',
    subtitle: 'Estimated 10 mins · Park gates drop-off',
    fareUsd: '$5 – $10',
    minUsd: 5,
    maxUsd: 10,
    duration: '10 min',
    distance: '5.2 km',
    category: 'town',
    icon: 'waterfall',
  },
  {
    id: 'vicfalls-lodges',
    route: 'Victoria Falls to Safari Lodges',
    shortLabel: 'Town → Safari Lodges',
    subtitle: 'Bush lodge & game reserve connections',
    fareUsd: '$15 – $25',
    minUsd: 15,
    maxUsd: 25,
    duration: '15 min',
    distance: '9.5 km',
    category: 'safari',
    icon: 'trees',
  },
  {
    id: 'vicfalls-kazungula',
    route: 'Victoria Falls to Kazungula / Botswana Border',
    shortLabel: 'Vic Falls → Kazungula Border',
    subtitle: 'Chobe day trips & cross-border link',
    fareUsd: '$80 – $95',
    minUsd: 80,
    maxUsd: 95,
    duration: '55 min',
    distance: '70 km',
    category: 'safari',
    icon: 'compass',
  },
];

export interface RateCardItem {
  id: string;
  route: string;
  notes: string;
  sedanUsd: [number, number];
  minivanUsd: [number, number];
  duration: string;
  distance: string;
  category: 'airport' | 'town' | 'safari';
}

export const RATE_CARD_ITEMS: RateCardItem[] = [
  {
    id: 'rc-vfa-town',
    route: 'VFA Airport ↔ Town Centre / Kingdom / Shearwater',
    notes: 'Includes live flight tracking & nameboard meet-and-greet',
    sedanUsd: [30, 35],
    minivanUsd: [40, 50],
    duration: '20 min',
    distance: '21.5 km',
    category: 'airport',
  },
  {
    id: 'rc-vfa-safari',
    route: 'VFA Airport ↔ Victoria Falls Safari Lodge / Elephant Hills',
    notes: 'Direct lodge reception drop-off with luggage handling',
    sedanUsd: [35, 40],
    minivanUsd: [45, 55],
    duration: '25 min',
    distance: '24 km',
    category: 'airport',
  },
  {
    id: 'rc-town-local',
    route: 'Mkhosana / Chinotimba ↔ Victoria Falls CBD',
    notes: '24/7 rush hour, errands, market & evening dining rides',
    sedanUsd: [5, 8],
    minivanUsd: [10, 15],
    duration: '5–8 min',
    distance: '3.8 km',
    category: 'town',
  },
  {
    id: 'rc-rainforest',
    route: 'Town / Hotels ↔ Victoria Falls Rainforest Gate',
    notes: 'Optional wait-and-return pickup after falls tour',
    sedanUsd: [5, 10],
    minivanUsd: [12, 18],
    duration: '10 min',
    distance: '5.2 km',
    category: 'town',
  },
  {
    id: 'rc-lodges',
    route: 'Victoria Falls ↔ Surrounding Safari Lodges & Jetties',
    notes: 'Sunset cruise jetties, helipads & Zambezi river lodges',
    sedanUsd: [15, 25],
    minivanUsd: [25, 35],
    duration: '15 min',
    distance: '8–14 km',
    category: 'safari',
  },
  {
    id: 'rc-kazungula',
    route: 'Victoria Falls ↔ Kazungula / Botswana Border Post',
    notes: 'Private cross-border link for Chobe & Kasane transfers',
    sedanUsd: [80, 95],
    minivanUsd: [110, 130],
    duration: '55 min',
    distance: '70 km',
    category: 'safari',
  },
  {
    id: 'rc-livingstone',
    route: 'Victoria Falls ↔ Livingstone / Zambia Border Bridge',
    notes: 'Pre-arranged border drop-off & customs coordination',
    sedanUsd: [15, 20],
    minivanUsd: [25, 35],
    duration: '12 min',
    distance: '6.5 km',
    category: 'safari',
  },
  {
    id: 'rc-hwange',
    route: 'Victoria Falls ↔ Hwange National Park Main Gate',
    notes: 'Full private charter with air-conditioned comfort',
    sedanUsd: [160, 190],
    minivanUsd: [210, 250],
    duration: '2h 15m',
    distance: '175 km',
    category: 'safari',
  },
];

export interface ServiceItem {
  id: string;
  kicker: string;
  badge: string;
  title: string;
  description: string;
  fareSummary: string;
  image?: string;
  imageAlt?: string;
  scopes: string[];
  ctaLabel: string;
  whatsappText: string;
  featured?: boolean;
}

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: 'airport',
    kicker: 'Flagship Service · Synced 24/7',
    badge: 'Most Requested · Flight Synced',
    title: 'Victoria Falls Airport (VFA) Transfers',
    description:
      'Punctual private airport pickups and drop-offs synchronized with your flight arrival time. Enjoy air-conditioned comfort and friendly luggage assistance directly to your hotel or lodge.',
    fareSummary: 'From $30–$35 USD · Fixed Route Rate',
    image: IMAGES.airportMinivan,
    imageAlt:
      'Modern white air-conditioned passenger minivan outside Victoria Falls International Airport terminal',
    scopes: [
      'Personalized flight monitoring',
      'Meet-and-greet pickup at arrivals hall',
      'Full luggage handling',
      'Direct hotel & lodge drop-off',
    ],
    ctaLabel: 'Book Airport Transfer',
    whatsappText: 'Hi Fox Travel Taxis, I would like to book an Airport Transfer (VFA)',
    featured: true,
  },
  {
    id: 'sightseeing',
    kicker: 'On-Demand Return · Beat Midday Heat',
    badge: 'Rainforest & Jetties',
    title: 'Rainforest & Activity Sightseeing Transit',
    description:
      'Seamless transport to Victoria Falls Rainforest, helicopter landing pads, sunset cruise jetties, and adventure parks. Eliminate walking under midday heat with on-demand return pickups.',
    fareSummary: 'From $5–$15 USD · Point-to-Point',
    image: IMAGES.fallsGorge,
    imageAlt: 'Panoramic view of Victoria Falls waterfall spray rising above the Zambezi river gorge',
    scopes: [
      'Point-to-point activity drop-off',
      'Flexible wait-and-return scheduling',
      'Guided local transit advice',
    ],
    ctaLabel: 'Book Activity Transit',
    whatsappText: 'Hi Fox Travel Taxis, I would like to book Activity & Sightseeing Transit',
  },
  {
    id: 'city',
    kicker: 'Fast Local Dispatch · Urban & Towns',
    badge: '24/7 Urban Rides',
    title: 'Rush Hour & City On-Demand Taxi',
    description:
      'Fast, dependable point-to-point urban rides connecting Mkhosana, Chinotimba, Victoria Falls CBD, and local shopping centers. Ideal for daily errands, dinner dining, and rush hour travel.',
    fareSummary: 'From $5–$10 USD · Town & Townships',
    scopes: [
      'Rapid city dispatch (< 12 min)',
      'Direct door-to-door transit',
      'Safe nighttime rides',
      'Shopping & luggage transport',
    ],
    ctaLabel: 'Request City Taxi',
    whatsappText: 'Hi Fox Travel Taxis, I need a city taxi pickup in Victoria Falls',
  },
  {
    id: 'cross-border',
    kicker: 'Chobe & Hwange Links · Private Charter',
    badge: 'Regional & Borders',
    title: 'Cross-Border & Regional Excursion Transfers',
    description:
      'Comfortable long-distance and border transfers connecting Victoria Falls to Kazungula, Botswana border posts, and Hwange safari corridors. Travel smoothly with experienced regional drivers.',
    fareSummary: 'From $80–$95 USD · Kazungula Border',
    image: IMAGES.safariHighway,
    imageAlt: 'Clean white passenger transfer van along an acacia-lined highway toward the Botswana border',
    scopes: [
      'Pre-arranged private charter',
      'Border post drop-off & coordination',
      'Regional safari lodge transit',
      'Round-trip charter options',
    ],
    ctaLabel: 'Inquire Regional Transfer',
    whatsappText: 'Hi Fox Travel Taxis, I would like to inquire about a regional or cross-border transfer',
  },
];

export interface ReviewItem {
  id: string;
  initials: string;
  author: string;
  originOrContext: string;
  tripTag: string;
  quote: string;
  dateLabel: string;
  dateIso: string;
  category: 'airport' | 'local';
}

export const VERIFIED_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    initials: 'FT',
    author: 'Verified Traveler',
    originOrContext: 'Victoria Falls Airport & Tour Experience',
    tripTag: 'Google Maps Review',
    quote:
      'In essence, if you seek a reliable, customer-centric travel service for an unforgettable trip to Victoria Falls, look no further than Fox Travel Taxis - they deliver a flawless and enriching experience.',
    dateLabel: 'December 12, 2023',
    dateIso: '2023-12-12',
    category: 'airport',
  },
  {
    id: 'rev-2',
    initials: 'LR',
    author: 'Verified Local Rider',
    originOrContext: 'Mkhosana & CBD Rush Hour Ride',
    tripTag: 'Google Maps Review',
    quote: 'Good taxis for Rush hours',
    dateLabel: 'September 23, 2024',
    dateIso: '2024-09-23',
    category: 'local',
  },
  {
    id: 'rev-3',
    initials: 'VT',
    author: 'Verified Traveler',
    originOrContext: 'Victoria Falls Ground Transportation',
    tripTag: 'Google Maps Review',
    quote: 'Without a doubt, this is the best taxi service in Victoria falls.',
    dateLabel: 'December 12, 2023',
    dateIso: '2023-12-12',
    category: 'airport',
  },
  {
    id: 'rev-4',
    initials: 'SM',
    author: 'Sarah M.',
    originOrContext: 'United Kingdom · VFA Airport Transfer',
    tripTag: 'Verified Google Review',
    quote:
      'Punctual airport pickup right at international arrivals hall with a name sign. Smooth ride to our lodge.',
    dateLabel: 'November 2024',
    dateIso: '2024-11-04',
    category: 'airport',
  },
  {
    id: 'rev-5',
    initials: 'DK',
    author: 'David K.',
    originOrContext: 'South Africa · Early Morning VFA',
    tripTag: 'Verified Google Review',
    quote:
      'Arranged our early morning 5:30 AM transfer to VFA Airport without a hitch. Clean air-conditioned van.',
    dateLabel: 'October 2024',
    dateIso: '2024-10-18',
    category: 'airport',
  },
  {
    id: 'rev-6',
    initials: 'ER',
    author: 'Elena R.',
    originOrContext: 'Germany · Town Transit & Tours',
    tripTag: 'Verified Google Review',
    quote:
      'Best local taxi service in Vic Falls. Reliable, fair fixed prices, and direct WhatsApp communication.',
    dateLabel: 'September 2024',
    dateIso: '2024-09-14',
    category: 'local',
  },
];

export interface CoverageHub {
  id: string;
  name: string;
  subtitle: string;
  time: string;
  distance: string;
  fareEstimate: string;
  mapX: number;
  mapY: number;
}

export const COVERAGE_HUBS: CoverageHub[] = [
  {
    id: 'hub-mkhosana',
    name: 'Mkhosana & Chinotimba',
    subtitle: 'Local base HQ & residential township transits',
    time: 'Immediate',
    distance: 'Local Base',
    fareEstimate: '$5 – $8',
    mapX: 46,
    mapY: 56,
  },
  {
    id: 'hub-town',
    name: 'Victoria Falls Town Centre',
    subtitle: 'Curio markets, hotels, cafes & tour operators',
    time: '5 min',
    distance: '3.8 km',
    fareEstimate: '$5 – $8',
    mapX: 56,
    mapY: 42,
  },
  {
    id: 'hub-rainforest',
    name: 'Rainforest Entrance',
    subtitle: 'Main falls gate, viewpoints & gorge walk',
    time: '10 min',
    distance: '5.2 km',
    fareEstimate: '$5 – $10',
    mapX: 70,
    mapY: 34,
  },
  {
    id: 'hub-lodges',
    name: 'Surrounding Safari Lodges',
    subtitle: 'Zambezi River, gorge camps & private reserves',
    time: '15 min',
    distance: '9.5 km',
    fareEstimate: '$15 – $25',
    mapX: 60,
    mapY: 22,
  },
  {
    id: 'hub-vfa',
    name: 'Victoria Falls Airport (VFA)',
    subtitle: 'Direct flight pickup & luggage escort',
    time: '20 min',
    distance: '21.5 km',
    fareEstimate: '$30 – $35',
    mapX: 72,
    mapY: 78,
  },
  {
    id: 'hub-kazungula',
    name: 'Kazungula Border',
    subtitle: 'Botswana / Chobe day trip customs post',
    time: '55 min',
    distance: '70 km',
    fareEstimate: '$80 – $95',
    mapX: 16,
    mapY: 26,
  },
];

export type TravelLocationId =
  | 'vfa'
  | 'town'
  | 'mkhosana'
  | 'rainforest'
  | 'lodges'
  | 'livingstone'
  | 'kazungula'
  | 'hwange';

export interface TravelLocation {
  id: TravelLocationId;
  label: string;
  shortName: string;
  keywords: string[];
}

export const TRAVEL_LOCATIONS: TravelLocation[] = [
  {
    id: 'vfa',
    label: 'Victoria Falls Airport (VFA)',
    shortName: 'VFA Airport',
    keywords: ['vfa', 'airport', 'terminal', 'arrivals', 'flight'],
  },
  {
    id: 'town',
    label: 'Town Centre & Hotels (Kingdom, Shearwater)',
    shortName: 'Town / Hotels',
    keywords: ['town', 'cbd', 'kingdom', 'shearwater', 'hotel', 'centre', 'center', 'boma'],
  },
  {
    id: 'mkhosana',
    label: 'Mkhosana & Chinotimba Township',
    shortName: 'Mkhosana',
    keywords: ['mkhosana', 'chinotimba', 'township', 'base'],
  },
  {
    id: 'rainforest',
    label: 'Rainforest & Victoria Falls Gate',
    shortName: 'Rainforest / Falls',
    keywords: ['rainforest', 'falls gate', 'falls', 'waterfall', 'gorge', 'sightseeing'],
  },
  {
    id: 'lodges',
    label: 'Safari Lodges, Elephant Hills & Jetties',
    shortName: 'Safari Lodges',
    keywords: ['safari', 'lodge', 'elephant hills', 'jetty', 'jetties', 'zambezi', 'cruise', 'helipad'],
  },
  {
    id: 'livingstone',
    label: 'Livingstone / Zambia Border Bridge',
    shortName: 'Zambia Border',
    keywords: ['livingstone', 'zambia', 'bridge'],
  },
  {
    id: 'kazungula',
    label: 'Kazungula / Botswana Border Post',
    shortName: 'Kazungula Border',
    keywords: ['kazungula', 'botswana', 'chobe', 'kasane', 'cross-border', 'border'],
  },
  {
    id: 'hwange',
    label: 'Hwange National Park Main Gate',
    shortName: 'Hwange Park',
    keywords: ['hwange', 'national park', 'main camp'],
  },
];

interface TravelSegment {
  minutes: number;
  km: number;
}

const TRAVEL_MATRIX: Record<string, TravelSegment> = {
  'vfa|town': { minutes: 20, km: 21.5 },
  'vfa|mkhosana': { minutes: 18, km: 19.2 },
  'vfa|rainforest': { minutes: 23, km: 23.0 },
  'vfa|lodges': { minutes: 25, km: 24.5 },
  'vfa|livingstone': { minutes: 25, km: 24.8 },
  'vfa|kazungula': { minutes: 65, km: 82.0 },
  'vfa|hwange': { minutes: 125, km: 162.0 },
  'town|mkhosana': { minutes: 7, km: 3.8 },
  'town|rainforest': { minutes: 6, km: 2.4 },
  'town|lodges': { minutes: 12, km: 6.5 },
  'town|livingstone': { minutes: 10, km: 4.2 },
  'town|kazungula': { minutes: 55, km: 70.0 },
  'town|hwange': { minutes: 135, km: 175.0 },
  'mkhosana|rainforest': { minutes: 10, km: 5.2 },
  'mkhosana|lodges': { minutes: 15, km: 9.5 },
  'mkhosana|livingstone': { minutes: 12, km: 6.5 },
  'mkhosana|kazungula': { minutes: 55, km: 70.0 },
  'mkhosana|hwange': { minutes: 130, km: 172.0 },
  'rainforest|lodges': { minutes: 12, km: 6.8 },
  'rainforest|livingstone': { minutes: 6, km: 2.1 },
  'rainforest|kazungula': { minutes: 58, km: 72.5 },
  'rainforest|hwange': { minutes: 138, km: 177.0 },
  'lodges|livingstone': { minutes: 14, km: 7.8 },
  'lodges|kazungula': { minutes: 52, km: 66.0 },
  'lodges|hwange': { minutes: 140, km: 179.0 },
  'livingstone|kazungula': { minutes: 60, km: 74.0 },
  'livingstone|hwange': { minutes: 142, km: 180.0 },
  'kazungula|hwange': { minutes: 175, km: 235.0 },
};

export interface TravelTimeEstimate {
  fromId: TravelLocationId;
  toId: TravelLocationId;
  minMinutes: number;
  maxMinutes: number;
  formattedTime: string;
  km: number;
  planningNote: string;
}

export function formatMinutesDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const hrs = Math.floor(minutes / 60);
  const rem = minutes % 60;
  return rem === 0 ? `${hrs} hr` : `${hrs}h ${rem}m`;
}

export function estimateVictoriaFallsTravelTime(
  fromId: TravelLocationId,
  toId: TravelLocationId,
  isPeakTraffic: boolean
): TravelTimeEstimate {
  if (fromId === toId) {
    return {
      fromId,
      toId,
      minMinutes: 5,
      maxMinutes: 8,
      formattedTime: '5–8 min',
      km: 2.5,
      planningNote: 'Short local hop within the same Victoria Falls zone.',
    };
  }

  const key = TRAVEL_MATRIX[`${fromId}|${toId}`]
    ? `${fromId}|${toId}`
    : `${toId}|${fromId}`;
  const segment = TRAVEL_MATRIX[key] ?? { minutes: 15, km: 10.0 };

  const peakBuffer = Math.max(3, Math.round(segment.minutes * 0.2));
  const minMinutes = isPeakTraffic ? segment.minutes + Math.max(2, Math.round(peakBuffer * 0.5)) : segment.minutes;
  const maxMinutes = isPeakTraffic ? segment.minutes + peakBuffer : segment.minutes + Math.max(2, Math.round(segment.minutes * 0.1));

  const formattedTime = isPeakTraffic
    ? `${formatMinutesDuration(minMinutes)} – ${formatMinutesDuration(maxMinutes)}`
    : `~${formatMinutesDuration(segment.minutes)}`;

  let planningNote = 'Direct paved road transfer via Mkhosana 24/7 dispatch.';
  if (fromId === 'vfa' || toId === 'vfa') {
    planningNote = 'Includes flight monitoring; allow +15 min buffer before VFA departures.';
  } else if (fromId === 'kazungula' || toId === 'kazungula' || fromId === 'livingstone' || toId === 'livingstone') {
    planningNote = 'Allow an extra 15–25 min for border immigration & customs clearance.';
  } else if (fromId === 'hwange' || toId === 'hwange') {
    planningNote = 'Highway transfer along Bulawayo Rd; watch for occasional wildlife crossings.';
  } else if (fromId === 'rainforest' || toId === 'rainforest') {
    planningNote = 'Drop-off directly at main park entrance; quick return pickup on WhatsApp.';
  }

  return {
    fromId,
    toId,
    minMinutes,
    maxMinutes,
    formattedTime,
    km: segment.km,
    planningNote,
  };
}

export function detectLocationsFromRouteText(
  routeText: string,
  dropoffText?: string
): { fromId: TravelLocationId; toId: TravelLocationId } | null {
  const matchLocation = (text: string): TravelLocationId | null => {
    const lower = text.toLowerCase();
    for (const loc of TRAVEL_LOCATIONS) {
      if (loc.keywords.some((kw) => lower.includes(kw))) {
        return loc.id;
      }
    }
    return null;
  };

  // Try splitting route strings like "A to B" or "A ↔ B" or "A → B"
  const splitParts = routeText.split(/\s+(?:to|↔|→|->)\s+/i);
  if (splitParts.length >= 2) {
    const fromMatch = matchLocation(splitParts[0]);
    const toMatch = matchLocation(dropoffText?.trim() ? dropoffText : splitParts[1]);
    if (fromMatch && toMatch) {
      return { fromId: fromMatch, toId: toMatch };
    }
  }

  const fromMatch = matchLocation(routeText);
  const toMatch = dropoffText?.trim() ? matchLocation(dropoffText) : null;

  if (fromMatch && toMatch) {
    return { fromId: fromMatch, toId: toMatch };
  }

  if (fromMatch) {
    // Pick a sensible default destination for single-hub presets
    const defaultPair: Record<TravelLocationId, TravelLocationId> = {
      vfa: 'town',
      town: 'rainforest',
      mkhosana: 'town',
      rainforest: 'town',
      lodges: 'town',
      livingstone: 'town',
      kazungula: 'town',
      hwange: 'town',
    };
    return { fromId: fromMatch, toId: defaultPair[fromMatch] };
  }

  return null;
}

