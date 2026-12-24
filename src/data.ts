/**
 * Everything on offer. Facts were checked on 24 December 2026; train and flight times follow the
 * current timetables and get confirmed at booking. Prices stay out: this ships to a public page.
 */
export type CityId = 'london' | 'paris';
export const CITY_IDS: readonly CityId[] = ['london', 'paris'];
export const OTHER: Record<CityId, CityId> = { london: 'paris', paris: 'london' };

export type Part = 'journey' | 'hotel' | 'dinner' | 'extras';
export const PARTS: readonly Part[] = ['journey', 'hotel', 'dinner', 'extras'];

export interface Option {
  id: string;
  name: string;
  area: string;
  line: string;
  facts: string[];
  photo: string;
  photo2?: string;
  /** Where to hold the crop, as a CSS object-position. */
  focus?: string;
  badge?: string;
  link?: string;
  /** Dinner times to choose from. A single entry is fixed. */
  times?: string[];
  day?: 'fri' | 'sat';
  trip?: {
    out: { leave: string; arrive: string; how: string; to: string };
    back: { leave: string; arrive: string; how: string };
  };
}

export interface City {
  name: string;
  line: string;
  journey: Option[];
  hotel: Option[];
  dinner: Option[];
  extras: Option[];
}

const lon = (f: string) => `/images/london/${f}.jpg`;
const par = (f: string) => `/images/paris/${f}.jpg`;

export const CITIES: Record<CityId, City> = {
  london: {
    name: 'London',
    line: 'Hoppers, martinis, and Marylebone',
    journey: [
      {
        id: 'london-train',
        name: 'Take the train',
        area: 'Eurostar from Centraal',
        line: 'Four hours with a coffee, a window, and nobody asking for a snack.',
        facts: [
          'Friday 10:40, in London by 13:57',
          'Saturday afternoon home, by train or plane',
          'No changes on the way there',
        ],
        photo: lon('transit-eurostar'),
        trip: {
          out: { leave: '10:40', arrive: '13:57', how: 'Eurostar to London', to: 'St Pancras' },
          back: { leave: 'Afternoon', arrive: 'evening', how: 'Home to Amsterdam' },
        },
      },
      {
        id: 'london-plane',
        name: 'Fly',
        area: 'Schiphol to London City',
        line: 'Leave at half past nine, land ten minutes later on the clock. That buys you a London lunch.',
        facts: [
          'Friday 09:30, in London by 09:40',
          'Saturday afternoon, home from Heathrow',
          'Just over an hour in the air',
        ],
        photo: lon('transit-flight'),
        trip: {
          out: { leave: '09:30', arrive: '09:40', how: 'Fly to London', to: 'London City' },
          back: { leave: 'Afternoon', arrive: 'evening', how: 'Fly home from Heathrow' },
        },
      },
    ],
    hotel: [
      {
        id: 'dorset-square',
        name: 'Dorset Square Hotel',
        area: 'Marylebone',
        line: 'The pretty one. Loud fabrics, a fire in the drawing room, and its own garden square.',
        facts: [
          'Just 38 rooms',
          'The Potting Shed downstairs, breakfast to dinner',
          'Marylebone’s shops around the corner',
        ],
        photo: lon('hotel-dorset-1'),
        photo2: lon('hotel-dorset-2'),
        link: 'https://www.firmdalehotels.com/hotels/dorset-square-hotel',
      },
      {
        id: 'hoxton-holborn',
        name: 'The Hoxton, Holborn',
        area: 'Holborn, by Covent Garden',
        line: 'The lively one. Leather sofas, a lobby full of people, and everything in walking distance.',
        facts: [
          'Walk home from a Soho dinner',
          'Rondo downstairs for food and wine',
          'A breakfast bag on your door',
        ],
        photo: lon('hotel-hoxton-1'),
        photo2: lon('hotel-hoxton-2'),
        link: 'https://thehoxton.com/london/holborn/',
      },
      {
        id: 'zetter-marylebone',
        name: 'The Zetter Marylebone',
        area: 'Marylebone',
        line: 'The eccentric one. A townhouse full of antiques and very good cocktails.',
        facts: [
          'Just 24 rooms, some with four-posters',
          'Cocktails in the Parlour downstairs',
          'Five minutes’ walk to Selfridges',
        ],
        photo: lon('hotel-zetter-1'),
        photo2: lon('hotel-zetter-2'),
        link: 'https://thezetter.com/marylebone/',
      },
    ],
    dinner: [
      {
        id: 'hoppers',
        name: 'Hoppers',
        area: 'Soho',
        badge: 'Your favorite',
        line: 'You know this one. Egg hoppers, bone marrow with roti, and black pork kari.',
        facts: ['Sri Lankan', 'Order the feast and share everything'],
        photo: lon('dinner-hoppers-1'),
        photo2: lon('dinner-hoppers-2'),
        times: ['18:30', '19:30', '20:30'],
        link: 'https://www.hopperslondon.com/soho/',
      },
      {
        id: 'sessions-arts-club',
        name: 'Sessions Arts Club',
        area: 'Clerkenwell',
        line: 'The most beautiful room in London, hidden at the top of an old courthouse.',
        facts: ['Sharing plates that change all the time', 'Go for the room as much as the food'],
        photo: lon('dinner-sessions'),
        times: ['18:30', '19:30', '20:30'],
        link: 'https://sessionsartsclub.com/',
      },
      {
        id: 'mountain',
        name: 'Mountain',
        area: 'Soho',
        line: 'Everything comes off the wood fire. Get the spider crab omelette.',
        facts: ['One Michelin star', 'Loud, smoky, and fun'],
        photo: lon('dinner-mountain'),
        focus: '50% 72%',
        times: ['18:30', '19:30', '20:30'],
        link: 'https://mountainbeakstreet.com/',
      },
      {
        id: 'the-devonshire',
        name: 'The Devonshire',
        area: 'Soho',
        line: 'A proper pub. Guinness downstairs, then steak and duck fat chips upstairs.',
        facts: ['Scallops, suet pudding, big steaks', 'The bar is half the fun'],
        photo: lon('dinner-devonshire'),
        times: ['18:30', '19:30', '20:30'],
        link: 'https://www.devonshiresoho.co.uk/',
      },
      {
        id: 'sabor',
        name: 'Sabor',
        area: 'Heddon Street, by Soho',
        line: 'Spain for a night: prawn croquetas, octopus, and suckling pig from the wood oven.',
        facts: ['One Michelin star', 'Upstairs at El Asador, by the oven'],
        photo: lon('dinner-sabor'),
        times: ['18:30', '19:30', '20:30'],
        link: 'https://www.saborrestaurants.co.uk/',
      },
    ],
    extras: [
      {
        id: 'claridges-tea',
        name: 'Tea at Claridge’s',
        area: 'Mayfair',
        day: 'fri',
        line: 'Champagne, tiny sandwiches, warm scones, and nobody spilling anything.',
        facts: ['About two hours', 'Mount Street’s shops right after'],
        photo: lon('exp-afternoon-tea'),
        link: 'https://www.claridges.co.uk/restaurants-bars/afternoon-tea/',
      },
      {
        id: 'liberty-connaught',
        name: 'Liberty, then a martini',
        area: 'Soho and Mayfair',
        day: 'fri',
        line: 'Get lost in Liberty, then have a martini mixed at your table at the Connaught Bar.',
        facts: ['Six floors of Liberty', 'The bar opens at 16:00 and takes no bookings'],
        photo: lon('exp-jazz-martini'),
        focus: '46% 50%',
        link: 'https://www.maybourne.com/en/hotels/the-connaught/restaurants-bars/connaught-bar',
      },
      {
        id: 'punk-to-pop',
        name: 'Punk to Pop at the V&A',
        area: 'South Kensington',
        day: 'sat',
        badge: 'Opens that morning',
        line: 'The V&A’s big fashion and music show opens to the public the day you’re there.',
        facts: ['Doors at 10:00', 'Coffee in the tiled V&A cafe after'],
        photo: lon('exp-va-punk-pop'),
        focus: '50% 74%',
        link: 'https://www.vam.ac.uk/exhibitions/punk-to-pop',
      },
      {
        id: 'portobello',
        name: 'Portobello Road',
        area: 'Notting Hill',
        day: 'sat',
        line: 'Antiques, flowers, and a warm bun from Buns From Home. Then the shops on Westbourne Grove.',
        facts: ['The antiques arcades only open on Saturdays', 'Go early, before the crowds'],
        photo: lon('exp-portobello'),
        focus: '50% 25%',
        link: 'https://www.visitportobello.com/',
      },
    ],
  },

  paris: {
    name: 'Paris',
    line: 'Long dinners, the Marais, and Monet',
    journey: [
      {
        id: 'paris-train',
        name: 'Take the train',
        area: 'Eurostar from Centraal',
        line: 'Croissant in Amsterdam, late lunch in Paris. No airport at either end.',
        facts: [
          'Friday 10:10, in Paris by 13:35',
          'Saturday afternoon, home for the evening',
          'No changes, center to center',
        ],
        photo: par('transit-eurostar'),
        trip: {
          out: { leave: '10:10', arrive: '13:35', how: 'Eurostar to Paris', to: 'Gare du Nord' },
          back: { leave: 'Afternoon', arrive: 'evening', how: 'Eurostar to Amsterdam' },
        },
      },
      {
        id: 'paris-plane',
        name: 'Fly',
        area: 'Schiphol to Charles de Gaulle',
        line: 'An earlier start, and you’re sitting down to a proper Paris lunch.',
        facts: [
          'Friday 09:20, in Paris by 10:45',
          'Saturday afternoon, home for the evening',
          'About an hour and a half in the air',
        ],
        photo: par('transit-flight'),
        trip: {
          out: { leave: '09:20', arrive: '10:45', how: 'Fly to Paris', to: 'Charles de Gaulle' },
          back: { leave: 'Afternoon', arrive: 'evening', how: 'Fly home from Charles de Gaulle' },
        },
      },
    ],
    hotel: [
      {
        id: 'hotel-providence',
        name: 'Hôtel Providence',
        area: 'By the Marais',
        line: 'The romantic one. Dark florals, velvet, and a bar you won’t want to leave.',
        facts: [
          'Just 18 rooms',
          'A fireplace, a garden terrace, and live piano on Fridays',
          'On a quiet street near Canal Saint-Martin',
        ],
        photo: par('hotel-providence-1'),
        photo2: par('hotel-providence-2'),
        link: 'https://hotelprovidenceparis.com/en/',
      },
      {
        id: 'grands-boulevards',
        name: 'Grands Boulevards',
        area: 'Right in the middle',
        line: 'The secret one. Off the boulevard, through a passage, and into a glass-roofed courtyard.',
        facts: [
          'Canopy beds',
          'The Shell for cocktails, plus a rooftop bar',
          'Frenchie is minutes away',
        ],
        photo: par('hotel-boulevards-1'),
        photo2: par('hotel-boulevards-2'),
        link: 'https://www.experimentalgroup.com/paris/grands-boulevards-experimental',
      },
      {
        id: 'hotel-rochechouart',
        name: 'Hôtel Rochechouart',
        area: 'Foot of Montmartre',
        line: 'The 1920s one. A brass-trimmed brasserie, and Sacré-Cœur up the hill.',
        facts: [
          'Open since 1929, with the original mosaic floor',
          'Mikado downstairs, for dancing until late',
          'Rue des Martyrs for bakeries and shops',
        ],
        photo: par('hotel-rochechouart-1'),
        photo2: par('hotel-rochechouart-2'),
        link: 'https://en.orsohotels.com/hotel-rochechouart',
      },
    ],
    dinner: [
      {
        id: 'parcelles',
        name: 'Parcelles',
        area: 'The Marais',
        line: 'The Paris bistro you picture: tiled floor, white tablecloths, and a long wine list.',
        facts: ['Classic French cooking', 'Let them choose the wine'],
        photo: par('dinner-parcelles'),
        times: ['19:00', '20:00', '21:00'],
        link: 'https://www.parcelles-paris.fr/en/',
      },
      {
        id: 'frenchie',
        name: 'Frenchie',
        area: 'Rue du Nil',
        line: 'Five courses, chef’s choice, on a tiny cobbled street.',
        facts: ['One Michelin star', 'Two seatings, early or late'],
        photo: par('dinner-frenchie'),
        focus: '50% 77%',
        times: ['18:30', '21:15'],
        link: 'https://www.frenchie-restaurant.com/en/home/',
      },
      {
        id: 'kubri',
        name: 'Kubri',
        area: 'Oberkampf',
        line: 'Modern Lebanese, all to share. The fun table.',
        facts: ['Start with the hummus', 'Warm, busy, and loud'],
        photo: par('dinner-kubri-1'),
        photo2: par('dinner-kubri-2'),
        times: ['19:30', '20:30', '21:30'],
        link: 'https://www.kubri-restaurant.com/',
      },
      {
        id: 'septime',
        name: 'Septime',
        area: 'Charonne',
        badge: 'Hardest table in town',
        line: 'Seven courses that change with the season.',
        facts: ['One Michelin star', 'Tables go in minutes, so add a backup in the note at the end'],
        photo: par('dinner-septime'),
        focus: '50% 74%',
        times: ['19:30', '20:30'],
        link: 'https://www.septime-charonne.fr/en/',
      },
      {
        id: 'clamato',
        name: 'Clamato',
        area: 'Charonne',
        line: 'Septime’s seafood bar next door. Oysters, cold white wine, and a maple tart.',
        facts: ['No bookings: be there when it opens at 19:00', 'Small plates to share'],
        photo: par('dinner-clamato'),
        focus: '50% 74%',
        times: ['19:00'],
        link: 'https://www.clamato-charonne.fr/en/',
      },
    ],
    extras: [
      {
        id: 'seine-boat',
        name: 'A boat on the Seine',
        area: 'Central Paris',
        day: 'fri',
        line: 'A wooden boat, just the three of you, with Champagne on ice.',
        facts: ['Late afternoon, before dinner', 'About an hour and twenty minutes'],
        photo: par('exp-seine-boat'),
        focus: '55% 82%',
        link: 'https://seineavenue.com/en/cruises/',
      },
      {
        id: 'palais-royal',
        name: 'Palais-Royal',
        area: 'By the Louvre',
        day: 'fri',
        line: 'Coffee under the arcades, then the old apothecary Buly for something with your initials on it.',
        facts: ['The magnolias might be out', 'Rue Saint-Honoré for shopping'],
        photo: par('exp-bourse-palais'),
        link: 'https://www.domaine-palais-royal.fr/en/',
      },
      {
        id: 'marais-folderol',
        name: 'Shops, then Folderol',
        area: 'The Marais and Oberkampf',
        day: 'fri',
        line: 'Merci and Sézane, then natural wine and gelato in the same place.',
        facts: ['Folderol opens at 16:00', 'Expect a line. It moves.'],
        photo: par('exp-marais-folderol'),
        link: 'https://folderol.fr/',
      },
      {
        id: 'orangerie',
        name: 'Monet’s Water Lilies',
        area: 'The Orangerie, in the Tuileries',
        day: 'sat',
        line: 'First in at 09:00, before anyone else. Then over the river for a long coffee in Saint-Germain.',
        facts: ['Two oval rooms, painted all the way around', 'Pierre Hermé opens at 10:00'],
        photo: par('exp-orangerie'),
        link: 'https://www.musee-orangerie.fr/en',
      },
    ],
  },
};
