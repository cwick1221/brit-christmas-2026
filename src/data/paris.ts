import type { CityData } from './types';

export const PARIS_DATA: CityData = {
  id: 'paris',
  name: 'Paris',
  country: 'France',
  currency: 'EUR (€)',
  timeZoneNote: 'CET (Same clock as Amsterdam — zero jet lag, pure momentum)',
  editorialKicker: 'Edition No. 02 · The Paris Dossier',
  heroHeadline: 'Marais courtyards, golden-hour Seine water & late-night scoops',
  heroSummary:
    'Thirty effortless hours of Palais-Royal arcades, candlelit neo-bistros, natural wine paired with olive-oil gelato, and Saturday morning treasure-hunting at Saint-Ouen — while Dad holds the Amsterdam fort.',
  weatherMarch: 'Mid-March: 7–14°C · First magnolias blooming in Palais-Royal, crisp sunshine, classic trench coat weather.',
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
      priceRangeLabel: '$135–$210 pp RT',
      arrivalAdvantage:
        'Board at Centraal five minutes before departure (Schengen — zero border control!), roll straight into the 10e, and walk or cab to Pigalle or Grands Boulevards in ten minutes.',
      earlyFridayLunch: false,
      highlights: [
        'Fastest door-to-door rhythm: 3h 25m straight from Centraal to Paris’s 10th arrondissement',
        'No Schengen passport lines or airport baggage rules — bring home Buly bottles and wine freely',
        'Step off at Gare du Nord minutes from Hôtel Providence, Le Pigalle, and Hôtel Rochechouart',
      ],
      conciergeNote:
        'This is the undisputed champion of Amsterdam–Paris escapes. Grab a table-for-four in Comfort or Premier, pack pastries from Fort Negen for the ride south, and arrive completely unhurried.',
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
      priceRangeLabel: '$185–$240 pp RT',
      arrivalAdvantage:
        'Land at 11:20 CET, hop a flat-rate Paris taxi (€56 to Right Bank), and claim a 12:45 Friday lunch table in the 2e or Marais before afternoon exploring.',
      earlyFridayLunch: true,
      highlights: [
        'Wheels down at 11:20 CET — unlocks a full Friday bistro lunch with chilled Sancerre',
        'Back at Schiphol by 17:20 Saturday, home in time for bedtime stories with Oliver, Luca & Finn',
        'Frequent hourly departures on Air France and KLM for maximum flexibility',
      ],
      conciergeNote:
        'Travel carry-on only and take an official flat-rate taxi from the CDG rank (never unlicensed drivers inside the terminal). You’ll be clinking glasses over steak tartare by 12:45.',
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
      priceRangeLabel: '$490–$580 total / night',
      tagline: 'Velvet wallpapers, private in-room cocktail bars, and Montmartre roofs out the window.',
      description:
        'Set on a quiet lane tucked behind Porte Saint-Martin, this 18-room love letter to bohemian Paris dresses every bedroom in lush House of Hackney botanicals, vintage velvet armchairs, marble baths, and its own stocked cocktail mixing tray. Downstairs, the fireplace salon glows late into the night.',
      conciergeNote:
        'Every room comes with a real cocktail bar — crystal shaker, ice bucket, and spirits — so the three of you can mix French 75s while getting ready for dinner at Parcelles or Kubri.',
      amenities: [
        'In-room marble cocktail bar with shaker & glassware',
        'Fireside ground-floor bistro & hidden leafy terrace',
        'Only 18 intimate, individually wallpapered bedrooms',
        '8-minute cab from Gare du Nord; walkable to Haut-Marais',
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
      priceRangeLabel: '$510–$590 total / night',
      tagline: 'A secret 1780s courtyard, canopy linen beds, and Experimental Group cocktails downstairs.',
      description:
        'Slip through a discreet passageway off Boulevard Poissonnière into a hushed 18th-century mansion styled by Dorothée Meilichzon: dusty-rose canopies, terracotta tile, brass accents, and a sunlit glass-roofed restaurant. The Shell Bar pours some of the sharpest aperitifs in the 2nd.',
      conciergeNote:
        'Location perfection: you are a five-minute walk from Rue du Nil (Frenchie), ten minutes from Palais-Royal, and right above a courtyard restaurant that makes Saturday morning coffee feel cinematic.',
      amenities: [
        'The Shell cocktail bar by the Experimental Cocktail Club team',
        'Sunlit glass-roofed courtyard restaurant & seasonal rooftop bar',
        'Canopy beds with custom linen drapery and marble vanities',
        'Ultra-central 2e address — walkable to Louvre, Palais-Royal & Marais',
      ],
      walkNote: '6 min walk to Frenchie (Rue du Nil) · 12 min walk to Palais-Royal & Bourse de Commerce',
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
      id: 'le-pigalle',
      name: 'Le Pigalle',
      brandVibe: 'Vinyl-Spinning SoPi Cool · Neighborhood Soul',
      neighborhood: '9e · Pigalle',
      address: '9 Rue Frochot, 75009 Paris',
      suiteConfigName: 'Suite Pigalle 35 (King + Lounge) + Adjacent Pigalle 17',
      bedSetup: 'Vinyl-decked 35m² suite + neighboring queen room (ideal trio split)',
      estimatedTotalUSD: 485,
      priceRangeLabel: '$440–$530 total / night',
      tagline: 'Curated vinyl in the bedrooms, Rue des Martyrs pastries next door, and pure Paris buzz.',
      description:
        'Forget stiff lobby chandeliers: Le Pigalle is South Pigalle distilled into one effortlessly cool corner building. Everything inside is sourced from the neighborhood — bakery croissants, books from the local shop, and vinyl sleeves curated by a Pigalle DJ. Downstairs hums from morning espresso to midnight cocktails.',
      conciergeNote:
        'At $485 total for two rooms, this is our sharpest value in Paris — and you are two minutes from Rue des Martyrs for Saturday morning butter-pastry raids before Saint-Ouen.',
      amenities: [
        'In-room vinyl turntable & curated Pigalle record library',
        'All-day lively café, natural wine counter & local DJ sets',
        'Steps from Rue des Martyrs gourmet shops & boulangeries',
        'Direct Metro Line 4/12 access and 10-minute cab from Gare du Nord',
      ],
      walkNote: '2 min walk to Rue des Martyrs · 12 min cab to Marché aux Puces de Saint-Ouen',
      officialUrl: 'https://lepigalle.paris/en/',
      mapPoint: { x: 448, y: 185, neighborhood: '9e · Pigalle' },
      gallery: [
        {
          src: '/images/paris/hotel-pigalle-1.jpg',
          alt: 'Eclectic Paris 9e hotel lobby cafe with vinyl shelves and warm brass lighting',
          caption: 'The neighborhood living room on Rue Frochot — vinyl humming, glasses clinking.',
        },
        {
          src: '/images/paris/hotel-pigalle-2.jpg',
          alt: 'Chic Parisian bedroom with parquet floor, vintage books, and tall French window',
          caption: 'Sunlit herringbone parquet, vintage finds, and your own turntable for getting-ready playlists.',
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
      priceRangeLabel: '$520–$620 total / night',
      tagline: 'Roaring Twenties terrazzo, glowing brasserie brass, and a rooftop gazing straight up at Sacré-Cœur.',
      description:
        'Reimagined by Festen Architecture, this 1929 Montmartre landmark glows with smoked oak, sage-green lacquer, terracotta baths, and one of the most magnetic ground-floor brasseries in the 9th. Slip up to the rooftop terrace at dusk or downstairs to Mikado, the velvet-lined nightcap bar.',
      conciergeNote:
        'Request the upper-floor rooms facing Montmartre so you wake up to Sacré-Cœur’s white domes in the morning mist — and you’re only eight minutes from Gare du Nord for the Saturday train home.',
      amenities: [
        'Iconic Art Deco brasserie & basement Mikado dancing/cocktail bar',
        'Panoramic rooftop terrace facing Sacré-Cœur',
        'Restored 1920s alabaster lighting & terracotta marble bathrooms',
        '8 minutes from Gare du Nord; closest hop to Saint-Ouen flea market',
      ],
      walkNote: '5 min walk to Montmartre stairs · 10 min cab to Saint-Ouen flea market & Gare du Nord',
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
      tagline: 'Tiled floors, crisp linen, phenomenal Burgundy bottles, and pure Parisian joy.',
      description:
        'Everything you dream a Paris bistro will be — and almost impossible to get right without feeling staged. Tucked on quiet Rue Chapon, Parcelles pairs old-world warmth (mosaic tiles, handwritten chalkboard wines, zero pretension) with laser-focused seasonal French cooking that locals fight over.',
      conciergeNote:
        'Let the sommelier steer you into a chilled Jura white or silky red Burgundy from their extraordinary cellar, and do not skip the sweetbreads or the house-made choux pastry at the end.',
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
      tagline: 'Arak cocktails, pillowy halloumi rolls, and the most electric Levantine table in Paris.',
      description:
        'Run by an all-female trio (Chef Rita Higgins with sisters Mayfrid and Ingrid Chehlaoui), Kubri is pure joy for a group of three friends: terracotta tones, warm buzzing room, and vibrant mezze designed to cover every inch of the table with color, crunch, and spice.',
      conciergeNote:
        'Kubri is a three-minute walk from Folderol (natural wine + artisan ice cream), making it the easiest, happiest Friday night double-feature in the entire city.',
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
          name: 'Spiced Lamb Tartare & Crispy Chicken with Toum',
          detail: 'Vibrant herb-laced kibbeh nayeh alongside golden poultry and whipped garlic cloud.',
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
          alt: 'Vibrant contemporary Lebanese sharing feast with hummus, crispy halloumi rolls, and herbs',
          caption: 'A table-filling spread of silky hummus, golden halloumi rolls, and bright Levantine spice.',
        },
        {
          src: '/images/paris/dinner-kubri-2.jpg',
          alt: 'Warm terracotta-toned Paris 11e restaurant interior with glowing pendants and cocktails',
          caption: 'Terracotta warmth, arak coupes, and the unmistakable Friday pulse of Rue Amelot.',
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
      id: 'paris-bourse-palais',
      name: 'Bourse de Commerce, Palais-Royal & Officine Universelle Buly',
      slot: 'friday-afternoon',
      slotLabel: 'Friday Afternoon',
      neighborhood: '1er · Palais-Royal',
      address: '2 Rue de Viarmes & 29 Rue de Richelieu, 75001 Paris',
      duration: '2.5 hours',
      estimatedPP: 30,
      tagline: 'Tadao Ando’s concrete rotunda, blooming Palais-Royal magnolias, and monogrammed French apothecary.',
      description:
        'Begin beneath the soaring glass dome of the Pinault Collection at Bourse de Commerce — where Tadao Ando dropped a sculptural concrete cylinder into an 18th-century rotunda. Five minutes away, stroll the arcades of Palais-Royal (magnolias often burst in mid-March), sip espresso at Café Kitsuné, and have lip balms or combs gold-monogrammed at Officine Universelle Buly.',
      conciergeNote:
        'Buly’s 19th-century apothecary shelves make the dreamiest take-home keepsake for Brittany, Mal & Jenna — engraved with initials in velvet cases while you wait.',
      highlights: [
        'Pinault Collection contemporary art inside Tadao Ando’s breathtaking rotunda',
        'Espresso in the colonnaded Palais-Royal garden beside early spring blossoms',
        'Custom gold-monogrammed combs & botanical balms at Officine Universelle Buly',
      ],
      officialUrl: 'https://www.pinaultcollection.com/en/boursedecommerce',
      mapPoint: { x: 438, y: 345, neighborhood: '1er · Palais-Royal' },
      gallery: [
        {
          src: '/images/paris/exp-bourse-palais.jpg',
          alt: 'Palais-Royal stone colonnade gardens and soaring architectural glass rotunda in Paris',
          caption: 'Colonnaded gardens, contemporary art under glass, and gilded apothecary bottles.',
        },
      ],
    },
    {
      id: 'paris-seine-boat',
      name: 'Golden-Hour Private Wooden Boat on the Seine',
      slot: 'friday-afternoon',
      slotLabel: 'Friday Afternoon',
      neighborhood: 'Seine · Central Quays',
      address: 'Port de l’Arsenal / Pont Neuf Embarkation, 75001 Paris',
      duration: '1.5 hours (17:15–18:45)',
      estimatedPP: 115,
      tagline: 'Mahogany decks, wool blankets, chilled Champagne, and Paris lighting up at sunset.',
      description:
        'Skip the crowded tour barges and step aboard a gleaming private Riva-style mahogany motorboat for just the three of you and a discreet skipper. Timed for Paris’s ~18:50 March sunset, you glide past Notre-Dame, Pont Alexandre III, and the Eiffel Tower right as the streetlamps flicker amber.',
      conciergeNote:
        'March evenings on the water are brisk — the boat supplies cashmere throws, and we’ll bring a bottle of Champagne and Comté gougères so it becomes your floating aperitif before Friday dinner.',
      highlights: [
        'Private polished-wood Venetian-style cruiser exclusively for Brittany, Mal & Jenna',
        'Timed for 17:15–18:45 golden hour right into Eiffel Tower’s first sparkle',
        'Champagne flutes & warm wool blankets on deck — zero crowds',
      ],
      officialUrl: 'https://www.seine-avenue.com/en/',
      mapPoint: { x: 472, y: 412, neighborhood: 'Seine · Central Quays' },
      gallery: [
        {
          src: '/images/paris/exp-seine-boat.jpg',
          alt: 'Classic polished mahogany wooden boat gliding along the Seine at golden sunset with champagne',
          caption: 'Polished mahogany, wool throws, and Paris turning gold as the bridges slip overhead.',
        },
      ],
    },
    {
      id: 'paris-perfume-atelier',
      name: 'Private Perfume Atelier in Le Marais',
      slot: 'friday-afternoon',
      slotLabel: 'Friday Afternoon',
      neighborhood: '3e · Le Marais',
      address: 'Haut-Marais & Rue des Francs-Bourgeois, 75003 Paris',
      duration: '2 hours',
      estimatedPP: 95,
      tagline: 'Blend your own signature Parisian eau de parfum — bottled, labeled, and ready for the trip home.',
      description:
        'Step into a sunlit Marais perfumer’s organ studio lined with hundreds of amber glass flacons — bergamot, fig leaf, iris butter, cedarwood, white musk. Guided by a trained nose, Brittany, Mal & Jenna each compose a bespoke 50ml fragrance that forever smells like March 2027 in Paris.',
      conciergeNote:
        'Follow the workshop with a 30-minute boutique loop down Rue Vieille-du-Temple (Sézane, Merci, and Fleux) — you’re already steps from Parcelles and Kubri for dinner.',
      highlights: [
        'Private 90-minute fragrance creation session with a Parisian perfumer',
        'Custom-engraved 50ml flacon of your signature scent to take home',
        'Surrounded by Haut-Marais’s best independent fashion & homeware boutiques',
      ],
      officialUrl: 'https://www.candora.fr/en/',
      mapPoint: { x: 622, y: 382, neighborhood: '3e · Le Marais' },
      gallery: [
        {
          src: '/images/paris/exp-perfume-atelier.jpg',
          alt: 'Sunlit Parisian perfume atelier table with amber glass apothecary bottles and blotters',
          caption: 'Amber flacons, bergamot and cedarwood — a souvenir that outlasts any tote bag.',
        },
      ],
    },
    {
      id: 'paris-marais-folderol',
      name: 'Le Marais Natural Wine & Folderol Ice Cream Nightcap',
      slot: 'friday-nightcap',
      slotLabel: 'Friday Nightcap',
      neighborhood: '11e · Haut-Marais Edge',
      address: '10 Rue du Grand Prieuré, 75011 Paris',
      duration: '1.5 hours (until 23:00)',
      estimatedPP: 32,
      tagline: 'Paris’s cult natural wine bar that happens to scoop olive-oil and pistachio gelato till 11 PM.',
      description:
        'Only in Paris would a Michelin-pedigree chef and pastry chef open a tiny marble-counter hybrid serving biodynamic pours alongside small-batch scoops scribbled in marker on a mirror. Lean against the marble with a chilled Gamay in one hand and a cone of olive-oil or blood-orange ice cream in the other.',
      conciergeNote:
        'Open Friday until 23:00 — it’s a three-minute stroll from Kubri and ten minutes from Parcelles. Order three different scoops and pass spoons like teenagers with better wine.',
      highlights: [
        'Small-batch cult flavors: extra-virgin olive oil, roasted pistachio & blood orange',
        'Curated natural & biodynamic French wines poured by the glass',
        'Lively, unpretentious Parisian nightcap right on the Marais/11e border',
      ],
      officialUrl: 'https://www.instagram.com/folderolparis/',
      mapPoint: { x: 695, y: 312, neighborhood: '11e · Haut-Marais Edge' },
      gallery: [
        {
          src: '/images/paris/exp-marais-folderol.jpg',
          alt: 'Cozy candlelit Paris wine bar counter with natural wine glasses and artisan ice cream scoops',
          caption: 'Natural wine meets olive-oil gelato — the single happiest nightcap in Paris.',
        },
      ],
    },
    {
      id: 'paris-puces',
      name: 'Saturday Marché aux Puces de Saint-Ouen (Paul Bert Serpette)',
      slot: 'saturday-morning',
      slotLabel: 'Saturday Morning',
      neighborhood: 'Saint-Ouen · Les Puces',
      address: '110 Rue des Rosiers, 93400 Saint-Ouen-sur-Seine',
      duration: '3 hours',
      estimatedPP: 35,
      tagline: 'Mid-century mirrors, vintage Hermès scarves, and espresso at the world’s chicest flea market.',
      description:
        'Saturday morning is prime hunting time at Paul Bert Serpette — the crown jewel of the Saint-Ouen flea market where Parisian interior designers source brass sconces, 1970s Murano glass, vintage silver, and archive scarves. Fuel up on the terrace at La Crème Café or lunch early at Philippe Starck’s Ma Cocotte.',
      conciergeNote:
        'Go straight to Paul Bert & Serpette (skip the souvenir stalls near the Metro exit) around 10:00 AM. Eurostar has no weight limits on brass candlesticks or vintage frames!',
      highlights: [
        '350+ curated antique, design & vintage fashion dealers across Paul Bert Serpette',
        'Morning café crème watching dealers unwrap freshly arrived treasures',
        '12-minute taxi back to Gare du Nord or the 9e to collect bags before departure',
      ],
      officialUrl: 'https://www.paulbert-serpette.com/en/',
      mapPoint: { x: 482, y: 88, neighborhood: 'Saint-Ouen · Les Puces' },
      gallery: [
        {
          src: '/images/paris/exp-puces.jpg',
          alt: 'Parisian antique flea market alleyway filled with gilded mirrors, vintage ceramics, and morning light',
          caption: 'Gilded mirrors, mid-century glass, and Saturday morning treasure-hunting at Paul Bert Serpette.',
        },
      ],
    },
    {
      id: 'paris-orangerie-brunch',
      name: "Musée de l'Orangerie & Saint-Germain Brunch",
      slot: 'saturday-morning',
      slotLabel: 'Saturday Morning',
      neighborhood: '1er & 6e · Tuileries & Saint-Germain',
      address: 'Jardin des Tuileries (75001) → Boulevard Saint-Germain (75006)',
      duration: '3 hours',
      estimatedPP: 55,
      tagline: 'Monet’s oval Water Lilies rooms at 09:00, then across the Seine for Left Bank pastries.',
      description:
        'Book the first 09:00 timed slot at Musée de l’Orangerie to stand in hushed daylight surrounded by Monet’s wrap-around Water Lilies canvases — forty-five transcendent minutes with zero museum fatigue. Then cross the footbridge to Saint-Germain-des-Prés for café crème at Café de Flore or a long brunch at Café Louise, plus a quick stop at Pierre Hermé for macarons to bring home to Oliver, Luca & Finn.',
      conciergeNote:
        'A box of Ispahan and pistachio macarons from Pierre Hermé (72 Rue Bonaparte) is the ultimate peace offering when walking back through the front door in Amsterdam.',
      highlights: [
        'First-entry 09:00 timed admission to Monet’s luminous oval Nymphéas galleries',
        'Walk across Passerelle Léopold-Sédar-Senghor into classic Saint-Germain-des-Prés',
        'Left Bank brunch & Pierre Hermé macaron stop for the boys back home',
      ],
      officialUrl: 'https://www.musee-orangerie.fr/en',
      mapPoint: { x: 378, y: 458, neighborhood: '1er & 6e · Tuileries & Saint-Germain' },
      gallery: [
        {
          src: '/images/paris/exp-orangerie.jpg',
          alt: 'Luminous oval art gallery with impressionist water lilies and sunlit Saint-Germain cafe',
          caption: 'Quiet morning light inside Monet’s oval sanctuary, followed by Left Bank café crème.',
        },
      ],
    },
  ],
};
