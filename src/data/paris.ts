import type { CityData } from './types';

export const PARIS_DATA: CityData = {
  id: 'paris',
  name: 'Paris',
  country: 'France',
  currency: 'EUR (€)',
  timeZoneNote: 'CET (Same clock as Amsterdam — zero jet lag, pure momentum)',
  editorialKicker: 'Edition No. 02 · The Paris Dossier',
  heroHeadline: 'Blooming magnolias, Marais boutiques & golden-hour Seine water',
  heroSummary:
    'Thirty unhurried hours of Palais-Royal magnolias, candlelit neo-bistros, Marais boutique browsing, natural wine paired with olive-oil gelato, and quiet Monet mornings — while Christian holds the Amsterdam fort.',
  weatherMarch:
    'Mid-March: 7–14°C · Magnolias bursting in Palais-Royal and the Tuileries, crisp sunshine, classic trench coat weather.',
  heroVideo: '/videos/paris-reel.mp4',
  heroPoster: '/images/paris/hero-marais.jpg',
  galleryStills: [
    {
      src: '/images/paris/hero-marais.jpg',
      alt: 'Sunlit cobblestone street in Le Marais with limestone facades and bistro chairs',
      caption: 'Le Marais in early spring — pale limestone, wicker bistro chairs, and zero urgency.',
    },
    {
      src: '/images/paris/hero-seine-gold.jpg',
      alt: 'Golden-hour light reflecting across the Seine and historic Parisian stone bridges',
      caption: 'Five-thirty on the Seine, when Haussmann stone turns to honey.',
    },
    {
      src: '/images/paris/hero-cafe.jpg',
      alt: 'Classic Parisian cafe table with espresso, flaky croissants, and morning paper',
      caption: 'Saturday morning fuel: laminated butter, hot café crème, and three best friends.',
    },
  ],
  transitOptions: [
    {
      id: 'paris-eurostar',
      mode: 'train',
      carrier: 'Eurostar (ex-Thalys)',
      title: 'Eurostar Direct to Gare du Nord',
      subtitle: 'Effortless high-speed rail · No passport queues',
      departureTerminal: 'Amsterdam Centraal',
      arrivalTerminal: 'Paris Gare du Nord',
      outboundDepart: '10:10 CET',
      outboundArrive: '13:35 CET',
      returnDepart: '15:25 CET',
      returnArrive: '18:45 CET',
      duration: '3h 25m direct',
      estimatedPricePP: 175,
      arrivalAdvantage:
        'Board at Centraal five minutes before departure (Schengen — zero border control!), roll straight into the 10e, and reach Hôtel Providence, Grands Boulevards, or Rochechouart in ten minutes.',
      earlyFridayLunch: false,
      highlights: [
        'Fastest door-to-door rhythm: 3h 25m straight from Centraal to Paris’s 10th arrondissement',
        'No Schengen passport lines or liquid limits — bring home Buly bottles, French skincare & wine freely',
        'Step off at Gare du Nord minutes from your hotel and straight into afternoon wandering',
      ],
      conciergeNote:
        'The undisputed champion of Amsterdam–Paris escapes. Grab a table-for-four in Comfort or Premier, pack pastries from Fort Negen for the ride south, and arrive completely unhurried.',
      image: {
        src: '/images/paris/transit-eurostar.jpg',
        alt: 'High-speed train interior gliding toward Paris with espresso and pastries on table',
        caption: 'Three hours and twenty-five minutes from Amsterdam Centraal to Paris’s 10e — no borders, no queues.',
      },
    },
    {
      id: 'paris-flight-cdg',
      mode: 'plane',
      carrier: 'Air France / KLM',
      title: 'Schiphol to Paris CDG',
      subtitle: 'Early morning hop · Unlocks a long Friday lunch',
      departureTerminal: 'Amsterdam Schiphol (AMS)',
      arrivalTerminal: 'Paris Charles de Gaulle (CDG)',
      outboundDepart: '10:00 CET',
      outboundArrive: '11:20 CET',
      returnDepart: '16:00 CET',
      returnArrive: '17:20 CET',
      duration: '1h 20m direct',
      estimatedPricePP: 215,
      arrivalAdvantage:
        'Land at 11:20 CET, hop an official Right Bank taxi straight from the rank, and claim a 12:45 Friday lunch table in the 2e or Marais before afternoon strolling.',
      earlyFridayLunch: true,
      highlights: [
        'Wheels down at 11:20 CET — unlocks a full Friday bistro lunch with chilled Sancerre',
        'Back at Schiphol by 17:20 Saturday, home in time for bedtime stories with Christian, Oliver, Luca & Finn',
        'Frequent hourly departures on Air France and KLM for maximum flexibility',
      ],
      conciergeNote:
        'Travel carry-on only and take an official licensed Paris taxi from the marked terminal rank. You’ll be clinking glasses over steak tartare and warm bread by 12:45.',
      image: {
        src: '/images/paris/transit-flight.jpg',
        alt: 'Sunlit morning flight view descending above clouds toward Paris',
        caption: 'Quick 80-minute hop from Schiphol that buys you an extra Parisian Friday lunch.',
      },
    },
  ],
  hotels: [
    {
      id: 'hotel-providence',
      name: 'Hôtel Providence',
      brandVibe: 'House of Hackney Chic · Intimate 18-Room Gem',
      neighborhood: '10e · Porte Saint-Martin',
      address: '90 Rue René Boulanger, 75010 Paris',
      suiteConfigName: 'Top-Floor Suite (King + Salon Daybed) or 2 Connecting Velvet Rooms',
      bedSetup: '3 beds across our top-floor suite + adjacent double (private bar in every room)',
      estimatedTotalUSD: 540,
      rating: 4.3,
      reviewCount: '594 Google reviews',
      reviewHighlight: {
        quote:
          'Dreamy velvet wallpapers, a private marble cocktail station in every bedroom, and a beloved 4.6★ fireside bistro downstairs — pure bohemian Paris.',
        source: 'Google Reviews Consensus',
      },
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Hotel+Providence+90+Rue+Rene+Boulanger+Paris',
      tagline: 'Velvet wallpapers, private in-room cocktail bars, and Montmartre roofs out the window.',
      description:
        'Set on a quiet lane tucked behind Porte Saint-Martin, this 18-room love letter to bohemian Paris dresses every bedroom in lush House of Hackney botanicals, vintage velvet armchairs, marble baths, and its own stocked cocktail mixing tray. Downstairs, the 4.6★ fireplace bistro glows late into the night.',
      conciergeNote:
        'Every room comes with a real cocktail bar — crystal shaker, ice bucket, and glassware — so the three of you can mix French 75s while getting ready for dinner at Parcelles or Kubri.',
      amenities: [
        'In-room marble cocktail bar with shaker & glassware',
        '4.6★ fireside ground-floor bistro & hidden leafy terrace',
        'Only 18 intimate, individually wallpapered bedrooms',
        '8-minute cab from Gare du Nord; walkable to Haut-Marais boutiques',
      ],
      walkNote: '10 min walk to Haut-Marais & Canal Saint-Martin · 12 min walk to Parcelles',
      officialUrl: 'https://hotelprovidenceparis.com/en/',
      mapPoint: { x: 615, y: 248, neighborhood: '10e · Porte Saint-Martin' },
      gallery: [
        {
          src: '/images/paris/hotel-providence-1.jpg',
          alt: 'Parisian boutique hotel lounge draped in botanical floral velvet wallpaper with deep green banquette and marble cocktail bar',
          caption: 'The velvet botanical lounge and marble bar — built for late-night debriefs and morning espressos.',
        },
        {
          src: '/images/paris/hotel-providence-2.jpg',
          alt: 'Romantic Haut-Marais floral boutique suite with tapestry wall, crisp linen bed, and brass cocktail cabinet',
          caption: 'Patterned tapestry walls, tall French doors, and your own built-in brass cocktail cabinet.',
        },
      ],
    },
    {
      id: 'grands-boulevards',
      name: 'Hôtel des Grands Boulevards Experimental',
      brandVibe: 'Dorothée Meilichzon · 18th-Century Courtyard Glamour',
      neighborhood: '2e · Grands Boulevards',
      address: '17 Boulevard Poissonnière, 75002 Paris',
      suiteConfigName: 'Grand Boulevard Junior Suite + Adjacent Classic Room',
      bedSetup: 'Canopy king suite + neighboring queen room overlooking the tranquil courtyard',
      estimatedTotalUSD: 555,
      rating: 4.5,
      reviewCount: '772 Google reviews',
      reviewHighlight: {
        quote:
          'Stepping off the boulevard into that glass-roofed courtyard feels like discovering a secret 1780s palace — canopy beds, olive trees, and immaculate Experimental cocktails.',
        source: 'Google Reviews Consensus',
      },
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Hotel+des+Grands+Boulevards+17+Boulevard+Poissonniere+Paris',
      tagline: 'A secret 1780s courtyard, canopy linen beds, and Experimental Group cocktails downstairs.',
      description:
        'Slip through a discreet passageway off Boulevard Poissonnière into a hushed 18th-century mansion styled by Dorothée Meilichzon: dusty-rose canopies, terracotta tile, brass accents, and a sunlit glass-roofed restaurant. The Shell Bar pours some of the sharpest aperitifs in the 2nd.',
      conciergeNote:
        'Location perfection: you are a five-minute walk from Rue du Nil (Frenchie), ten minutes from Palais-Royal and Rue Saint-Honoré shopping, and right above a courtyard restaurant that makes Saturday morning coffee feel cinematic.',
      amenities: [
        'The Shell cocktail bar by the Experimental Cocktail Club team',
        'Sunlit glass-roofed courtyard restaurant & rooftop terrace',
        'Canopy beds with custom linen drapery and marble vanities',
        'Ultra-central 2e address — walkable to Palais-Royal, Louvre & Marais',
      ],
      walkNote: '6 min walk to Frenchie (Rue du Nil) · 12 min walk to Palais-Royal & Rue Saint-Honoré',
      officialUrl: 'https://www.experimentalgroup.com/paris/grands-boulevards-experimental',
      mapPoint: { x: 488, y: 278, neighborhood: '2e · Grands Boulevards' },
      gallery: [
        {
          src: '/images/paris/hotel-boulevards-1.jpg',
          alt: 'Parisian boutique hotel courtyard restaurant under glass canopy with lush greenery',
          caption: 'The hidden 18th-century courtyard — light-flooded at breakfast, candlelit at dusk.',
        },
        {
          src: '/images/paris/hotel-boulevards-2.jpg',
          alt: 'Stylish Paris hotel bedroom with blush canopy bed and brass sconces',
          caption: 'Dorothée Meilichzon’s signature palette: canopy linen, pale marble, and warm brass.',
        },
      ],
    },
    {
      id: 'hotel-rochechouart',
      name: 'Hôtel Rochechouart',
      brandVibe: '1920s Art Deco Revival · Sacré-Cœur Views',
      neighborhood: '9e · Montmartre Edge',
      address: '55 Bd Marguerite de Rochechouart, 75009 Paris',
      suiteConfigName: 'Connecting Art Deco Deluxe Twin + Sacré-Cœur View Queen',
      bedSetup: '3 proper beds across 2 connecting Art Deco bedrooms with marble bathrooms',
      estimatedTotalUSD: 570,
      rating: 4.6,
      reviewCount: '2,513 Google reviews',
      reviewHighlight: {
        quote:
          'Roaring Twenties perfection from the glowing brasserie brass to the balcony views of Sacré-Cœur — and Rue des Martyrs bakeries are just around the corner.',
        source: 'Google Reviews Consensus',
      },
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Hotel+Rochechouart+55+Boulevard+Marguerite+de+Rochechouart+Paris',
      tagline: 'Roaring Twenties terrazzo, glowing brasserie brass, and a rooftop gazing straight up at Sacré-Cœur.',
      description:
        'Reimagined by Festen Architecture, this 1929 Montmartre landmark glows with smoked oak, sage-green lacquer, terracotta baths, and one of the most magnetic ground-floor brasseries in the 9th. Slip up to the rooftop terrace at dusk or downstairs to Mikado, the velvet-lined nightcap bar.',
      conciergeNote:
        'Request the upper-floor rooms facing Montmartre so you wake up to Sacré-Cœur’s white domes in the morning mist — and you’re minutes from Rue des Martyrs boutiques and Gare du Nord.',
      amenities: [
        'Iconic Art Deco brasserie & basement Mikado cocktail bar',
        'Panoramic rooftop terrace facing Sacré-Cœur',
        'Restored 1920s alabaster lighting & terracotta marble bathrooms',
        '8 minutes from Gare du Nord; steps from Rue des Martyrs shops',
      ],
      walkNote: '5 min walk to Montmartre & Rue des Martyrs · 8 min cab to Gare du Nord',
      officialUrl: 'https://www.orsohotels.com/en/hotel-rochechouart',
      mapPoint: { x: 508, y: 162, neighborhood: '9e · Montmartre Edge' },
      gallery: [
        {
          src: '/images/paris/hotel-rochechouart-1.jpg',
          alt: '1920s Art Deco Parisian hotel brasserie with warm brass lamps and mosaic floor',
          caption: '1920s glamour reborn — gleaming brass, white tablecloths, and Montmartre energy.',
        },
        {
          src: '/images/paris/hotel-rochechouart-2.jpg',
          alt: 'Sun-drenched Parisian Art Deco suite opening onto a balcony with sweeping rooftop views toward Montmartre dome',
          caption: 'Sun-drenched Art Deco warmth opening onto a balcony with Montmartre’s white dome overhead.',
        },
      ],
    },
  ],
  dinners: [
    {
      id: 'parcelles',
      name: 'Parcelles',
      cuisine: 'Neo-Classic Parisian Bistro',
      neighborhood: '3e · Le Marais',
      address: '13 Rue Chapon, 75003 Paris',
      vibeTag: 'The Marais Darling · Candlelit Romance',
      estimatedPP: 92,
      rating: 4.4,
      reviewCount: '554 Google reviews',
      reviewHighlight: {
        quote:
          'Mosaic floors, lace curtains, a deep Burgundy cellar, and the kind of soulful French cooking that makes you never want to leave the table.',
        source: 'Google Reviews & Michelin Guide',
      },
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Parcelles+13+Rue+Chapon+75003+Paris',
      tagline: 'Tiled floors, crisp linen, phenomenal Burgundy bottles, and pure Parisian joy.',
      description:
        'Everything you dream a Paris bistro will be — and almost impossible to get right without feeling staged. Tucked on quiet Rue Chapon, Parcelles pairs old-world warmth (mosaic tiles, handwritten chalkboard wines, zero pretension) with laser-focused seasonal French cooking that locals fight over.',
      conciergeNote:
        'Let the sommelier steer you into a chilled Jura white or silky red Burgundy from their extraordinary cellar, and do not skip the house-made choux pastry with warm chocolate at the end.',
      signatureDishes: [
        {
          name: 'Céleri Rémoulade & Smoked Eel',
          detail: 'A revelation of a classic bistro starter — crisp, bright, and deeply savoury.',
        },
        {
          name: 'Roasted Poultry or Line-Caught Fish with Vin Jaune',
          detail: 'Impeccably roasted main bathed in glossy, nutty Jura cream sauce and tender spring greens.',
        },
        {
          name: 'House Choux à la Crème & Hot Chocolate',
          detail: 'Crisp choux filled to order with Madagascar vanilla cream, finished tableside with dark ganache.',
        },
      ],
      aperitifPairing: 'A glass of grower Champagne or sparkling Chenin Blanc while reading the blackboard.',
      seatingTimes: ['19:30', '20:30', '21:30'],
      bookingTip:
        'Books out weeks ahead via Zenchef on parcelles-paris.fr — set a calendar ping 30 days prior for Friday March 12.',
      officialUrl: 'https://www.parcelles-paris.fr/en/',
      mapPoint: { x: 585, y: 342, neighborhood: '3e · Le Marais' },
      gallery: [
        {
          src: '/images/paris/dinner-parcelles.jpg',
          alt: 'Intimate candlelit Le Marais bistro with vintage tiles, linen napkins, and wine glasses',
          caption: 'Rue Chapon by candlelight — vintage tiles, crisp linen, and Paris’s best-kept bistro cellar.',
        },
      ],
    },
    {
      id: 'frenchie',
      name: 'Frenchie',
      cuisine: 'Contemporary Seasonal French (1 Michelin Star)',
      neighborhood: '2e · Sentier',
      address: '5 Rue du Nil, 75002 Paris',
      vibeTag: 'Michelin Tasting · Cobblestone Gem',
      estimatedPP: 135,
      rating: 4.6,
      reviewCount: '2,225 Google reviews',
      reviewHighlight: {
        quote:
          'Warm stone walls, maple-glazed bacon scones, and a thrilling five-course tasting menu — one of the most consistently joyful Michelin rooms in Paris.',
        source: 'Google Reviews & Michelin Guide',
      },
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Frenchie+5+Rue+du+Nil+75002+Paris',
      tagline: 'Grégory Marchand’s beloved cobblestone lane — bold flavors, warm stone, zero fuss.',
      description:
        'A tiny pedestrian street in Sentier where Marchand built an entire culinary village. Inside the 1-star dining room, exposed timber beams and warm stone frame a five-course surprise tasting menu that blends French technique with bright global sparks — smoky, floral, deeply memorable.',
      conciergeNote:
        'Arrive 30 minutes early and claim a corner across the cobblestones at Frenchie Bar à Vins (No. 6 Rue du Nil) for a glass of natural white and bacon scones before dinner.',
      signatureDishes: [
        {
          name: 'Warm Maple-Glazed Bacon Scones & Clotted Cream',
          detail: 'Marchand’s cult signature bite — salty, smoky, and impossible to forget.',
        },
        {
          name: 'Five-Course Early-Spring Tasting Menu',
          detail: 'Daily-shifting progression of wild Brittany shellfish, spring morels, and bright herb broths.',
        },
        {
          name: 'Sommelier’s Natural & Classic Pairing',
          detail: 'Expressive small-domain French and European pours curated course by course.',
        },
      ],
      aperitifPairing: 'Start across the cobblestones at Frenchie Bar à Vins with a crisp pét-nat or Meursault.',
      seatingTimes: ['19:00', '20:15', '21:00'],
      bookingTip:
        'Reservations open 60 days ahead at 10:00 CET on frenchie-restaurant.com (set a reminder for January 11!).',
      officialUrl: 'https://www.frenchie-restaurant.com/en/home/',
      mapPoint: { x: 525, y: 312, neighborhood: '2e · Sentier' },
      gallery: [
        {
          src: '/images/paris/dinner-frenchie.jpg',
          alt: 'Cozy stone-walled Parisian dining room on Rue du Nil with plated fine-dining dish',
          caption: 'Exposed stone, glowing candlelight, and Grégory Marchand’s joyful five-course menu on Rue du Nil.',
        },
      ],
    },
    {
      id: 'kubri',
      name: 'Kubri',
      cuisine: 'Contemporary Levantine & Lebanese',
      neighborhood: '11e · Oberkampf',
      address: '108 Rue Amelot, 75011 Paris',
      vibeTag: 'Vibrant Sharing Feast · 11e Energy',
      estimatedPP: 78,
      rating: 4.6,
      reviewCount: '620+ Google reviews',
      reviewHighlight: {
        quote:
          'Electric female-led hospitality, cloud-like hummus, molten halloumi rolls, and fig-arak cocktails — built for three friends sharing everything on the menu.',
        source: 'Google Reviews & Paris by Mouth',
      },
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Kubri+108+Rue+Amelot+75011+Paris',
      tagline: 'Arak cocktails, pillowy halloumi rolls, and the most electric Levantine table in Paris.',
      description:
        'Run by an all-female trio (Chef Rita Higgins with sisters Mayfrid and Ingrid Chehlaoui), Kubri is pure joy for three friends: dusty-rose plaster walls, warm buzzing room, and vibrant mezze designed to cover every inch of the table with color, crunch, and spice.',
      conciergeNote:
        'Kubri is a three-minute stroll from Folderol (natural wine + artisan ice cream), making it the easiest, happiest Friday evening pairing in the entire city.',
      signatureDishes: [
        {
          name: 'Hummus with Crispy Chickpeas & Brown Butter Pine Nuts',
          detail: 'Whipped to cloud-like silkiness and drizzled with fragrant spiced butter.',
        },
        {
          name: 'Fried Halloumi Rolls with Date Molasses & Za’atar',
          detail: 'Golden, shattering pastry tubes filled with molten halloumi and sweet-tart glaze.',
        },
        {
          name: 'Charred Octopus & Crispy Chicken with Labneh & Toum',
          detail: 'Vibrant herb-laced plates alongside golden poultry and whipped garlic cloud.',
        },
      ],
      aperitifPairing: 'A house Kubri cocktail laced with fig-infused arak, pomegranate, and citrus.',
      seatingTimes: ['19:30', '20:30', '21:30'],
      bookingTip:
        'Books smoothly online 3–4 weeks ahead on kubri-restaurant.com; ask for a corner table near the bar for maximum buzz.',
      officialUrl: 'https://www.kubri-restaurant.com/',
      mapPoint: { x: 675, y: 352, neighborhood: '11e · Oberkampf' },
      gallery: [
        {
          src: '/images/paris/dinner-kubri-1.jpg',
          alt: 'Vibrant modern Lebanese sharing feast with charred octopus, whipped chickpeas, herb mezze, and roasted chicken on dusty-rose linen',
          caption: 'A table-filling spread of charred octopus, silky hummus, and bright Levantine spice.',
        },
        {
          src: '/images/paris/dinner-kubri-2.jpg',
          alt: 'Chic Paris 11e restaurant interior with warm dusty-rose plaster walls, stoneware, and glowing open kitchen counter',
          caption: 'Dusty-rose plaster, sculpted stoneware, and the unmistakable Friday pulse of Rue Amelot.',
        },
      ],
    },
    {
      id: 'septime',
      name: 'Septime',
      cuisine: 'Modern French Neo-Bistro (1 Michelin Star · World’s 50 Best)',
      neighborhood: '11e · Charonne',
      address: '80 Rue de Charonne, 75011 Paris',
      vibeTag: 'Bucket-List Trophy · Effortless Elegance',
      estimatedPP: 145,
      rating: 4.3,
      reviewCount: '1,468 Google reviews',
      reviewHighlight: {
        quote:
          'Bare pale oak, poetic seasonal plates, and effortless warmth — the dining room that defined modern Parisian gastronomy still earns every bit of its legend.',
        source: 'Google Reviews & World’s 50 Best',
      },
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Septime+80+Rue+de+Charonne+75011+Paris',
      tagline: 'Bare oak tables, botanical brilliance, and Paris’s hardest-to-land Friday reservation.',
      description:
        'Bertrand Grébaut’s iconic 11th-arrondissement dining room invented the modern Parisian neo-bistro — stripped-back timber, warm steel, effortless service, and a seven-course seasonal tasting menu that turns humble roots, wild fish, and blossoms into pure poetry.',
      conciergeNote:
        'Have a pre-dinner glass around the corner at Septime La Cave (3 Rue Basfroi) — tiny, lively, natural wines by the glass, and the ideal warm-up to the main event.',
      signatureDishes: [
        {
          name: 'Seven-Course Carte Blanche Tasting',
          detail: 'Light, vegetable-forward modern French cooking celebrating micro-seasonal producers.',
        },
        {
          name: 'Wild Shellfish & Fermented Citrus Broth',
          detail: 'Razor-sharp acidity and delicate ocean sweetness served in handmade stoneware.',
        },
        {
          name: 'Signature Roast Vegetable & Herb Glaze',
          detail: 'Grébaut’s trademark: elevating early-spring produce to Michelin-star heights.',
        },
      ],
      aperitifPairing: 'Walk 3 minutes to Septime La Cave at 19:15 for a chilled skin-contact pour and anchovy toast.',
      seatingTimes: ['19:30', '20:30', '21:15'],
      bookingTip:
        'Releases EXACTLY 3 weeks ahead at 10:00 CET sharp (Friday Feb 19 at 10:00 CET for March 12). Refresh at 09:59!',
      officialUrl: 'https://www.septime-charonne.fr/en/',
      mapPoint: { x: 760, y: 418, neighborhood: '11e · Charonne' },
      gallery: [
        {
          src: '/images/paris/dinner-septime.jpg',
          alt: 'Minimalist rustic-chic Parisian dining room with bare wood tables and candlelight',
          caption: 'Bare oak, handmade ceramics, and the dining room that reshaped modern Paris.',
        },
      ],
    },
    {
      id: 'clamato',
      name: 'Clamato',
      cuisine: 'Raw Bar & Contemporary Seafood',
      neighborhood: '11e · Charonne',
      address: '80 Rue de Charonne, 75011 Paris',
      vibeTag: 'No-Reservation Walk-In · Iconic Maple Tart',
      estimatedPP: 85,
      rating: 4.4,
      reviewCount: '1,681 Google reviews',
      reviewHighlight: {
        quote:
          'Brittany oysters on crushed ice, chilled Muscadet, and the single greatest maple syrup tart in France — totally spontaneous, zero booking stress.',
        source: 'Google Reviews & Michelin Bib Gourmand',
      },
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Clamato+80+Rue+de+Charonne+75011+Paris',
      tagline: 'Septime’s breezy seafood sister — oysters, sea urchin, crisp whites, and that maple syrup tart.',
      description:
        'Right next door to Septime, Clamato trades tasting-menu formality for gleaming seafood platters, zingy crudos, chilled Muscadet, and high-spirited energy. Best of all, it’s walk-in only — meaning zero booking stress if you want spontaneity on Friday night.',
      conciergeNote:
        'Put your name down at 18:45, pop around the corner to Septime La Cave for an aperitif while they text you, and save room for two slices of the legendary Quebecois maple syrup tart with whipped cream.',
      signatureDishes: [
        {
          name: 'Brittany Oysters & Razor Clams a la Plancha',
          detail: 'Briny, sweet, and kissed with chili oil, lemon zest, and fresh herbs.',
        },
        {
          name: 'Sea Bream Ceviche with Blood Orange',
          detail: 'Silky raw fish brightened with late-winter citrus and toasted corn crunch.',
        },
        {
          name: 'Maple Syrup Tart with Crème Chantilly',
          detail: 'The single most talked-about dessert in the 11th — glossy, deeply caramelized, and cloud-topped.',
        },
      ],
      aperitifPairing: 'Mineral Muscadet or salty Jura Chardonnay poured ice-cold at the timber counter.',
      seatingTimes: ['19:00', '20:15', '21:15'],
      bookingTip:
        'Walk-ins only (no bookings)! Arrive around 18:45–19:00 to snag the first seating, or drop your name and sip at Septime La Cave.',
      officialUrl: 'https://www.clamato-charonne.fr/en/',
      mapPoint: { x: 792, y: 442, neighborhood: '11e · Charonne' },
      gallery: [
        {
          src: '/images/paris/dinner-clamato.jpg',
          alt: 'Breezy Paris seafood bar with fresh oysters on crushed ice and chilled white wine',
          caption: 'Oysters on crushed ice, crisp white wine, and the maple tart worth crossing borders for.',
        },
      ],
    },
  ],
  experiences: [
    {
      id: 'palais-royal-magnolias',
      name: 'Magnolias in Bloom at Palais-Royal, Buly & Rue Saint-Honoré',
      slot: 'friday-afternoon',
      slotLabel: 'Friday Afternoon · Spring Bloom',
      isWeekendSpecial: true,
      neighborhood: '1er · Palais-Royal',
      address: 'Jardin du Palais-Royal & 29 Rue de Richelieu, 75001 Paris',
      duration: '2.5 hours',
      estimatedPP: 30,
      rating: 4.7,
      reviewCount: '11,200+ Google reviews',
      reviewHighlight: {
        quote:
          'Mid-March turns the Palais-Royal colonnades into a blush-pink cloud of magnolias — grab a Café Kitsuné latte, browse vintage couture, and monogram balms at Buly.',
        source: 'Google Reviews Consensus',
      },
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Jardin+du+Palais+Royal+75001+Paris',
      tagline: 'Mid-March pink magnolias under limestone arcades, Café Kitsuné, and monogrammed French apothecary.',
      description:
        'Mid-March is Paris’s secret floral peak, when the saucer magnolias of Jardin du Palais-Royal burst into luminous blush blossoms against pale limestone arcades. Sip espresso under the colonnades, drift through Didier Ludot’s vintage couture and Officine Universelle Buly (custom gold-monogrammed combs and balms), then wander straight onto Rue Saint-Honoré.',
      conciergeNote:
        'Buly’s 19th-century apothecary shelves make the dreamiest take-home keepsake for Brittany, Mal & Jenna — hand-calligraphed labels and velvet-cased combs engraved with initials while you browse.',
      highlights: [
        'Mid-March magnolia peak framing the colonnaded Palais-Royal garden',
        'Custom gold-monogrammed combs & botanical balms at Officine Universelle Buly',
        'Seamless stroll straight onto Rue Saint-Honoré & Musée des Arts Décoratifs',
      ],
      officialUrl: 'https://www.domaine-palais-royal.fr/en/',
      mapPoint: { x: 438, y: 345, neighborhood: '1er · Palais-Royal' },
      gallery: [
        {
          src: '/images/paris/exp-bourse-palais.jpg',
          alt: 'Palais-Royal stone colonnade gardens and fountain in Paris bathed in golden spring light',
          caption: 'Colonnaded gardens in March bloom, warm espresso, and gilded French apothecary bottles.',
        },
      ],
    },
    {
      id: 'seine-golden-hour',
      name: 'Golden-Hour Private Wooden Boat on the Seine',
      slot: 'friday-afternoon',
      slotLabel: 'Friday Afternoon',
      neighborhood: 'Île Saint-Louis',
      address: 'Port de l’Arsenal / Pont Neuf Embarkation, 75004 Paris',
      duration: '1.5 hours (17:15–18:45)',
      estimatedPP: 115,
      rating: 4.9,
      reviewCount: '350+ Google reviews',
      reviewHighlight: {
        quote:
          'Cashmere throws, chilled Champagne, and Paris’s bridges gliding overhead at sunset — infinitely more intimate than any tour barge.',
        source: 'Google Reviews Consensus',
      },
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Ile+Saint-Louis+Quai+de+Bourbon+Paris',
      tagline: 'Mahogany decks, wool blankets, chilled Champagne, and Paris lighting up at sunset.',
      description:
        'Skip the crowded tour barges and step aboard a gleaming private mahogany motorboat for just the three of you and a discreet skipper. Timed for Paris’s ~18:50 March sunset, you glide past Île Saint-Louis, Notre-Dame, Pont Alexandre III, and the Eiffel Tower right as the streetlamps flicker amber.',
      conciergeNote:
        'March evenings on the water are brisk — the boat supplies thick wool throws, and you can bring a chilled bottle of Champagne and Comté gougères so it becomes your floating aperitif before Friday dinner.',
      highlights: [
        'Private polished-wood Venetian-style cruiser exclusively for Brittany, Mal & Jenna',
        'Timed for 17:15–18:45 golden hour right into the Eiffel Tower’s first sparkle',
        'Champagne flutes & warm blankets on deck — zero crowds',
      ],
      officialUrl: 'https://www.seine-avenue.com/en/',
      mapPoint: { x: 472, y: 412, neighborhood: 'Île Saint-Louis' },
      gallery: [
        {
          src: '/images/paris/exp-seine-boat.jpg',
          alt: 'Classic polished mahogany wooden boat gliding along the Seine at golden sunset with champagne',
          caption: 'Polished mahogany, warm throws, and Paris turning gold as the bridges slip overhead.',
        },
      ],
    },
    {
      id: 'marais-shopping-folderol',
      name: 'Le Marais Boutiques (Sézane, Merci) & Folderol Wine + Gelato',
      slot: 'flexible',
      slotLabel: 'Anytime · Unhurried Favorite',
      neighborhood: 'Le Marais / 11e',
      address: 'Rue des Francs-Bourgeois & 10 Rue du Grand Prieuré, 75011 Paris',
      duration: '2.5 hours',
      estimatedPP: 32,
      rating: 4.6,
      reviewCount: '1,100+ Google reviews',
      reviewHighlight: {
        quote:
          'Spend two dreamy hours browsing Merci and Haut-Marais independents, then lean on Folderol’s marble counter with natural wine in one hand and olive-oil gelato in the other.',
        source: 'Google Reviews & Michelin Guide',
      },
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Folderol+10+Rue+du+Grand+Prieure+75011+Paris',
      tagline: 'Effortless Haut-Marais boutique wandering capped with natural wine and small-batch gelato.',
      description:
        'The quintessential unhurried Parisian afternoon-into-evening: weave along Rue des Francs-Bourgeois, Rue Vieille-du-Temple, and Boulevard Beaumarchais (Merci’s iconic red Fiat courtyard, Sézane, Officine Générale, Diptyque), then drift five minutes to Folderol — the cult marble-counter wine bar scooping extra-virgin olive oil and roasted pistachio gelato from 16:00 till 23:00.',
      conciergeNote:
        'No reservation, zero clock-watching — whether you pop in for an afternoon scoop mid-shopping or stroll over after dinner at Kubri or Parcelles, order three flavors and pass spoons.',
      highlights: [
        'Merci concept store, Sézane, and Haut-Marais independent design boutiques',
        'Folderol’s cult small-batch scoops: olive oil, roasted pistachio & blood orange',
        'Biodynamic French wines poured by the glass right alongside the gelato counter',
      ],
      officialUrl: 'https://www.instagram.com/folderolparis/',
      mapPoint: { x: 645, y: 345, neighborhood: 'Le Marais / 11e' },
      gallery: [
        {
          src: '/images/paris/exp-marais-folderol.jpg',
          alt: 'Cozy candlelit Paris wine bar counter with natural wine glasses and artisan ice cream scoops',
          caption: 'Haut-Marais shopping bags in hand, natural wine poured, and small-batch scoops on the marble.',
        },
      ],
    },
    {
      id: 'orangerie-st-germain',
      name: "Quiet Morning at Musée de l'Orangerie & Saint-Germain Cafés",
      slot: 'saturday-morning',
      slotLabel: 'Saturday Morning',
      neighborhood: 'Tuileries / 6e',
      address: 'Jardin des Tuileries (75001) → Boulevard Saint-Germain (75006)',
      duration: '3 hours',
      estimatedPP: 55,
      rating: 4.7,
      reviewCount: '48,000+ Google reviews',
      reviewHighlight: {
        quote:
          'Forty-five transcendent minutes inside Monet’s sunlit oval Water Lilies rooms, then straight across the footbridge for café crème and Left Bank shopping.',
        source: 'Google Reviews Consensus',
      },
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Musee+de+l+Orangerie+Jardin+des+Tuileries+Paris',
      tagline: 'Monet’s oval Water Lilies rooms at 09:00, then across the Seine for Left Bank cafés & boutiques.',
      description:
        'Book the first 09:00 timed slot at Musée de l’Orangerie to stand in hushed daylight surrounded by Monet’s wrap-around Water Lilies canvases — forty-five transcendent minutes with zero museum fatigue. Then cross the footbridge to Saint-Germain-des-Prés for café crème at Café de Flore, boutique browsing toward Le Bon Marché, and a box of Pierre Hermé macarons for Christian, Oliver, Luca & Finn.',
      conciergeNote:
        'A pastel box of Ispahan and pistachio macarons from Pierre Hermé (72 Rue Bonaparte) is the ultimate homecoming gift when walking back through the front door in Amsterdam.',
      highlights: [
        'First-entry 09:00 timed admission to Monet’s luminous oval Nymphéas galleries',
        'Walk across Passerelle Léopold-Sédar-Senghor into classic Saint-Germain-des-Prés',
        'Left Bank cafés, Le Bon Marché browsing & Pierre Hermé macarons for the family',
      ],
      officialUrl: 'https://www.musee-orangerie.fr/en',
      mapPoint: { x: 378, y: 405, neighborhood: 'Tuileries / 6e' },
      gallery: [
        {
          src: '/images/paris/exp-orangerie.jpg',
          alt: 'Luminous oval art gallery with impressionist water lilies and sunlit Saint-Germain cafe',
          caption: 'Quiet morning light inside Monet’s oval sanctuary, followed by Left Bank café crème.',
        },
      ],
    },
  ],
  weekendHighlights: [
    {
      id: 'par-wh-magnolias',
      title: 'Palais-Royal & Tuileries Magnolias in Peak Bloom',
      timing: 'Mid-March · All Weekend',
      venue: 'Jardin du Palais-Royal & Jardin des Tuileries',
      note: 'Paris’s famous saucer magnolias burst into blush-pink canopies right around mid-March — breathtaking morning light.',
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Jardin+du+Palais+Royal+75001+Paris',
    },
    {
      id: 'par-wh-orsay',
      title: "Musée d'Orsay (Vuillard: Intimate Theaters) & Grand Palais (Gilles Caron)",
      timing: 'March 2027 · Open Fri & Sat',
      venue: "Musée d'Orsay & Grand Palais",
      note: 'Two landmark spring exhibitions on opposite banks of the Seine — lush Parisian interiors at Orsay and iconic photojournalism under the Grand Palais glass.',
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Musee+d+Orsay+Paris',
    },
    {
      id: 'par-wh-mad',
      title: 'Musée des Arts Décoratifs — Look! 40 Years of Fashion at the Museum',
      timing: 'Open Fri until 21:00 · Sat 11:00–18:00',
      venue: 'MAD Paris, 107 Rue de Rivoli (1er)',
      note: 'Forty iconic haute-couture silhouettes celebrating four decades of Parisian fashion craftsmanship — steps from Rue Saint-Honoré.',
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Musee+des+Arts+Decoratifs+107+Rue+de+Rivoli+Paris',
    },
    {
      id: 'par-wh-angele',
      title: 'Angèle Live at Accor Arena',
      timing: 'Fri Mar 12 · 20:00',
      venue: 'Accor Arena, 12e',
      note: 'Belgian-French pop darling Angèle takes the Paris stage on Friday night — giving the whole city a celebratory spring hum.',
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Accor+Arena+8+Boulevard+de+Bercy+Paris',
    },
  ],
  shoppingStreets: [
    'Rue des Francs-Bourgeois & Le Marais',
    'Palais-Royal & Rue Saint-Honoré',
    'Rue des Martyrs (SoPi)',
    'Saint-Germain-des-Prés & Le Bon Marché',
  ],
};
