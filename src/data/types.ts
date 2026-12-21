export type CityId = 'london' | 'paris';

export type TransitMode = 'train' | 'plane';

export type ExperienceSlot =
  | 'friday-afternoon'
  | 'saturday-morning'
  | 'flexible';

export interface MediaAsset {
  src: string;
  alt: string;
  caption: string;
}

export interface MapPoint {
  /** Horizontal coordinate in SVG viewBox 0..1000 */
  x: number;
  /** Vertical coordinate in SVG viewBox 0..640 */
  y: number;
  neighborhood: string;
}

export interface ReviewHighlight {
  quote: string;
  source: string;
}

export interface WeekendEvent {
  id: string;
  title: string;
  timing: string;
  venue: string;
  note: string;
  googleMapsUrl?: string;
}

export interface TransitOption {
  id: string;
  mode: TransitMode;
  carrier: string;
  title: string;
  subtitle: string;
  departureTerminal: string;
  arrivalTerminal: string;
  outboundDepart: string;
  outboundArrive: string;
  returnDepart: string;
  returnArrive: string;
  duration: string;
  /** Internal guardrail only — never rendered in UI */
  estimatedPricePP: number;
  priceRangeLabel?: string;
  arrivalAdvantage: string;
  earlyFridayLunch: boolean;
  highlights: string[];
  conciergeNote: string;
  image: MediaAsset;
}

export interface HotelOption {
  id: string;
  name: string;
  brandVibe: string;
  neighborhood: string;
  address: string;
  suiteConfigName: string;
  bedSetup: string;
  /** Internal guardrail only — never rendered in UI */
  estimatedTotalUSD: number;
  priceRangeLabel?: string;
  rating: number;
  reviewCount: string;
  reviewHighlight: ReviewHighlight;
  googleMapsUrl: string;
  tagline: string;
  description: string;
  conciergeNote: string;
  amenities: string[];
  walkNote: string;
  officialUrl: string;
  mapPoint: MapPoint;
  gallery: MediaAsset[];
}

export interface SignatureDish {
  name: string;
  detail: string;
}

export interface DinnerOption {
  id: string;
  name: string;
  cuisine: string;
  neighborhood: string;
  address: string;
  isBrittanyPick?: boolean;
  vibeTag: string;
  /** Internal guardrail only — never rendered in UI */
  estimatedPP: number;
  rating: number;
  reviewCount: string;
  reviewHighlight: ReviewHighlight;
  googleMapsUrl: string;
  tagline: string;
  description: string;
  conciergeNote: string;
  signatureDishes: SignatureDish[];
  aperitifPairing: string;
  seatingTimes: string[];
  bookingTip: string;
  officialUrl: string;
  mapPoint: MapPoint;
  gallery: MediaAsset[];
}

export interface ExperienceOption {
  id: string;
  name: string;
  slot: ExperienceSlot;
  slotLabel: string;
  isWeekendSpecial?: boolean;
  neighborhood: string;
  address: string;
  duration: string;
  /** Internal guardrail only — never rendered in UI */
  estimatedPP: number;
  rating: number;
  reviewCount: string;
  reviewHighlight: ReviewHighlight;
  googleMapsUrl: string;
  tagline: string;
  description: string;
  conciergeNote: string;
  highlights: string[];
  officialUrl: string;
  mapPoint: MapPoint;
  gallery: MediaAsset[];
}

export interface CityData {
  id: CityId;
  name: string;
  country: string;
  currency: string;
  timeZoneNote: string;
  editorialKicker: string;
  heroHeadline: string;
  heroSummary: string;
  weatherMarch: string;
  heroVideo: string;
  heroPoster: string;
  galleryStills: MediaAsset[];
  transitOptions: TransitOption[];
  hotels: HotelOption[];
  dinners: DinnerOption[];
  experiences: ExperienceOption[];
  weekendHighlights: WeekendEvent[];
  shoppingStreets: string[];
}
