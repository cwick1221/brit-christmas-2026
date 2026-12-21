import type { CityData } from './types';

export const LONDON_DATA: CityData = {
  id: 'london',
  name: 'London',
  country: 'United Kingdom',
  currency: 'GBP (£)',
  timeZoneNote: 'GMT (1 hour behind Amsterdam — you gain an extra hour on Friday morning)',
  editorialKicker: 'Edition No. 01 · The London Dossier',
  heroHeadline: 'Soho candlelight, Georgian squares & an extra hour on the clock',
  heroSummary:
    'Thirty unhurried hours of Sri Lankan hoppers, silver-trolley martinis, Kit Kemp drawing rooms, Liberty London browsing, and Saturday mornings in Notting Hill — while Amsterdam stays happily in Christian’s hands.',
  weatherMarch:
    'Mid-March: 7–13°C · Crisp skies, early daffodils in the garden squares, pack a trench and a silk scarf.',
  heroVideo: '/videos/london-reel.mp4',
  heroPoster: '/images/london/hero-soho.jpg',
  galleryStills: [
    {
      src: '/images/london/hero-soho.jpg',
      alt: 'Sunlit Soho street lined with Georgian brick facades and flower boxes',
      caption: 'Soho at four o’clock — Georgian brick, flower boxes, and the hum before aperitif hour.',
    },
    {
      src: '/images/london/hero-twilight.jpg',
      alt: 'London rooftops and glowing pub windows at twilight',
      caption: 'Blue hour over W1, when every pub window turns amber and dinner feels imminent.',
    },
    {
      src: '/images/london/hero-courtyard.jpg',
      alt: 'Leafy hidden boutique hotel courtyard garden in London',
      caption: 'Quiet morning coffee in a tucked-away London courtyard before the city wakes.',
    },
  ],
  transitOptions: [
    {
      id: 'london-eurostar',
      mode: 'train',
      carrier: 'Eurostar',
      title: 'Eurostar Direct from Centraal',
      subtitle: 'City-center to city-center · St Pancras arrival',
      departureTerminal: 'Amsterdam Centraal (UK Terminal)',
      arrivalTerminal: "London St Pancras Int'l",
      outboundDepart: '10:40 CET',
      outboundArrive: '13:57 GMT',
      returnDepart: '15:04 GMT',
      returnArrive: '20:11 CET',
      duration: '4h 17m direct',
      estimatedPricePP: 215,
      arrivalAdvantage:
        'Step off under the Victorian ironwork of St Pancras right into central London — 10 minutes by black cab to Holborn or Marylebone, zero airport security liquids fuss.',
      earlyFridayLunch: false,
      highlights: [
        'Unbroken four hours of coffee, gossip, and zero interruptions from Oliver, Luca & Finn',
        'Two full bags each with no liquid limits for Liberty London or Marylebone finds',
        'Direct rail into Zone 1 — straight to hotel bag drop and Friday afternoon wandering',
      ],
      conciergeNote:
        'Book seats around a table in Coach 8–10 so Brittany, Mal & Jenna have a private salon on rails. Arrive at Centraal 45 minutes prior for UK passport control — grab cardamom buns beforehand.',
      image: {
        src: '/images/london/transit-eurostar.jpg',
        alt: 'High-speed Eurostar window table with morning espresso and magazines',
        caption: 'Four uninterrupted hours of espresso, catch-ups, and countryside rolling past.',
      },
    },
    {
      id: 'london-flight-lcy',
      mode: 'plane',
      carrier: 'KLM Cityhopper',
      title: 'Schiphol to London City (LCY)',
      subtitle: 'The insider’s fast-track · Unlocks Friday lunch in town',
      departureTerminal: 'Amsterdam Schiphol (AMS)',
      arrivalTerminal: 'London City Airport (LCY)',
      outboundDepart: '10:15 CET',
      outboundArrive: '10:25 GMT',
      returnDepart: '16:15 GMT',
      returnArrive: '18:25 CET',
      duration: '1h 10m direct',
      estimatedPricePP: 190,
      arrivalAdvantage:
        'Thanks to the one-hour GMT shift, you touch down at 10:25 AM local time — bags dropped by 11:30 AM with a full extra Friday lunch and bonus boutique browsing in Soho or Marylebone.',
      earlyFridayLunch: true,
      highlights: [
        'Touch down at 10:25 GMT — ten minutes after you left Amsterdam on the clock',
        'London City’s tiny terminal clears immigration in under 12 minutes; Elizabeth line / DLR straight West',
        'Home in Amsterdam by 19:00 Saturday — just in time to admire Christian’s surviving kitchen',
      ],
      conciergeNote:
        'London City is the secret weapon of the 30-hour escape. Travel light, sail through LCY, and claim a sunny Friday lunch table at Barrafina or Lina Stores before hotel check-in.',
      image: {
        src: '/images/london/transit-flight.jpg',
        alt: 'Morning sunlight across an aircraft wing descending toward London',
        caption: 'The time-zone magic trick: leave Schiphol at 10:15, land in London at 10:25.',
      },
    },
  ],
  hotels: [
    {
      id: 'dorset-square',
      name: 'Dorset Square Hotel',
      brandVibe: 'Firmdale Townhouse · Kit Kemp Maximalist',
      neighborhood: 'Marylebone',
      address: '39–40 Dorset Square, London NW1 6QN',
      suiteConfigName: 'Connecting Deluxe King/Twin + Classic Single',
      bedSetup: '3 proper beds across 2 connecting townhouse rooms (no rollaway compromises)',
      estimatedTotalUSD: 665,
      rating: 4.5,
      reviewCount: '189 Google reviews',
      reviewHighlight: {
        quote:
          'Stepping inside feels like visiting the chicest friend in Marylebone — vibrant Kit Kemp fabrics, private garden views, and staff who remember your morning coffee.',
        source: 'Google & Firmdale Guest Consensus',
      },
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Dorset+Square+Hotel+39-40+Dorset+Square+London',
      tagline: 'Botanical fabrics, a private Regency garden square, and cricket-heritage charm.',
      description:
        'Tim and Kit Kemp’s original 1985 townhouse hotel overlooks the leafy private square where Thomas Lord founded his very first cricket ground. Inside, every room sings with hand-embroidered headboards, bold textiles, fireplaces, and that unmistakable Firmdale polish.',
      conciergeNote:
        'Request the outer-corridor connecting Deluxe Twin + Classic Single overlooking the garden trees. Start Saturday morning with poached eggs at The Potting Shed downstairs, then wander Marylebone High Street.',
      amenities: [
        'Private key access to Regency Dorset Square gardens',
        'The Potting Shed brasserie & honesty drawing room',
        'RikRak by Kit Kemp botanical bath products',
        '10-minute cab from St Pancras International',
      ],
      walkNote: '8 min walk to Marylebone High Street · 18 min stroll or 7 min black cab to Soho',
      officialUrl: 'https://www.firmdalehotels.com/hotels/london/dorset-square-hotel/',
      mapPoint: { x: 355, y: 195, neighborhood: 'Marylebone' },
      gallery: [
        {
          src: '/images/london/hotel-dorset-1.jpg',
          alt: 'Kit Kemp style Georgian townhouse drawing room with botanical fabrics and fireplace',
          caption: 'The townhouse drawing room: bold English textiles, tall sash windows, and zero formality.',
        },
        {
          src: '/images/london/hotel-dorset-2.jpg',
          alt: 'Bright boutique bedroom with patterned linen headboard looking onto leafy trees',
          caption: 'Sunlit bedrooms with signature Firmdale headboards and crisp Egyptian cotton.',
        },
      ],
    },
    {
      id: 'hoxton-holborn',
      name: 'The Hoxton, Holborn',
      brandVibe: 'Midtown Social Hub · Design-Forward Ease',
      neighborhood: 'Holborn',
      address: '199–206 High Holborn, London WC1V 7BD',
      suiteConfigName: 'Roomy Twin + Adjacent Cosy Double (Same-Floor Pair)',
      bedSetup: '2 plush twins + 1 king across adjacent rooms with shared getting-ready space',
      estimatedTotalUSD: 525,
      rating: 4.5,
      reviewCount: '3,973 Google reviews',
      reviewHighlight: {
        quote:
          'Effortless Soho and Covent Garden walkability with the warmest fireside lobby in London — we started and ended every day over flat whites and negronis downstairs.',
        source: 'Google Reviews Consensus',
      },
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=The+Hoxton+Holborn+199-206+High+Holborn+London',
      tagline: 'Fireside cognac sofas, Soho ten minutes on foot, and London’s liveliest lobby.',
      description:
        'Set on the nexus of Soho, Covent Garden, and Bloomsbury, The Hoxton nails effortless London hospitality: glowing brass lamps, velvet armchairs around a humming coffee-to-cocktail lobby, and Rondo La Cave pouring natural wines downstairs.',
      conciergeNote:
        'Ask for high-floor courtyard-facing rooms so late-night catch-ups stay hush-quiet while you’re still an easy ten-minute walk from Soho dinners and Liberty shopping.',
      amenities: [
        'Rondo restaurant & Rondo La Cave natural wine bar',
        'Cheeky nail salon & morning espresso bar on-site',
        'Complimentary breakfast bags hung on your door',
        'Direct Elizabeth line link to London City & 10 min from St Pancras',
      ],
      walkNote: '10 min walk to Hoppers Soho & Covent Garden · 15 min stroll to Clerkenwell',
      officialUrl: 'https://thehoxton.com/london/holborn/',
      mapPoint: { x: 585, y: 278, neighborhood: 'Holborn' },
      gallery: [
        {
          src: '/images/london/hotel-hoxton-1.jpg',
          alt: 'Warm Holborn hotel lobby lounge with cognac leather sofas and emerald velvet chairs',
          caption: 'The Holborn fireside lobby — equally magnetic for flat whites at 9 AM or negronis at 6 PM.',
        },
        {
          src: '/images/london/hotel-hoxton-2.jpg',
          alt: 'Chic London boutique bedroom with parquet flooring and ochre velvet throw',
          caption: 'Parquet floors, Roberts radios, and tall mullioned windows above Midtown.',
        },
      ],
    },
    {
      id: 'zetter-marylebone',
      name: 'The Zetter Marylebone',
      brandVibe: 'Georgian Cocktail Townhouse · Moody Glamour',
      neighborhood: 'Marylebone',
      address: '28–30 Seymour Street, London W1H 7JB',
      suiteConfigName: 'Junior Suite + Adjacent Deluxe Townhouse Room',
      bedSetup: 'Four-poster king suite (with parlour space) + neighboring king room for 3',
      estimatedTotalUSD: 630,
      rating: 4.6,
      reviewCount: '432 Google reviews',
      reviewHighlight: {
        quote:
          'Velvet parlour magic right off Portman Square — unforgettable house cocktails downstairs and steps from Chiltern Street boutiques and Mayfair.',
        source: 'Google Reviews Consensus',
      },
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=The+Zetter+Marylebone+28-30+Seymour+Street+London',
      tagline: 'Velvet parlours, legendary botanical cocktails, and Mayfair across the avenue.',
      description:
        'Imagine a deliciously eccentric Georgian aunt who inherited an apothecary and a serious martini habit. Just off Portman Square, The Zetter’s candlelit Parlour is one of London’s most atmospheric cocktail salons, with 24 sumptuously draped bedrooms upstairs.',
      conciergeNote:
        'You are a five-minute walk from Selfridges, Chiltern Street independent boutiques, and Mayfair’s Connaught Bar — ideal if your weekend orbits shopping and polished glamour.',
      amenities: [
        'Award-winning Parlour cocktail lounge right downstairs',
        '24 theatrical Georgian townhouse rooms with four-poster beds',
        'Steps from Chiltern Street independent boutiques & bakeries',
        'Bespoke bottled house cocktails in the in-room bar',
      ],
      walkNote: '6 min walk to Chiltern Street & Mayfair · 14 min walk to Soho',
      officialUrl: 'https://thezetter.com/marylebone/',
      mapPoint: { x: 375, y: 278, neighborhood: 'Marylebone' },
      gallery: [
        {
          src: '/images/london/hotel-zetter-1.jpg',
          alt: 'Moody Georgian townhouse cocktail parlour with emerald walls and tufted sofas',
          caption: 'The Parlour at dusk — antique sofas, amber lamps, and Seymour’s famous house infusions.',
        },
        {
          src: '/images/london/hotel-zetter-2.jpg',
          alt: 'Romantic London townhouse suite with teal drapery and four-poster bed',
          caption: 'Deep teal drapery, antique mirrors, and four-poster serenity above Seymour Street.',
        },
      ],
    },
  ],
  dinners: [
    {
      id: 'hoppers',
      name: 'Hoppers (Soho)',
      cuisine: 'Sri Lankan & South Indian',
      neighborhood: 'Soho',
      address: '49 Frith Street, Soho, London W1D 4SG',
      isBrittanyPick: true,
      vibeTag: "Brittany's Favorite · Frith Street Buzz",
      estimatedPP: 72,
      rating: 4.6,
      reviewCount: '4,444 Google reviews',
      reviewHighlight: {
        quote:
          'Lace-crisp egg hoppers, bone marrow varuval scooped with flaky roti, and the warmest candlelit Soho hum — easily the meal we talk about for months afterward.',
        source: 'Google Reviews & Condé Nast Traveler',
      },
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Hoppers+Soho+49+Frith+Street+London',
      tagline: 'Lacy-edged egg hoppers, molten bone marrow varuval, and Soho’s warmest glow.',
      description:
        'The original Frith Street dining room that made London fall headlong in love with Sri Lankan toddy-shop cooking. Rattan pendants cast amber pools over dark timber booths while waiters parade towering bowls of crispy fermented rice hoppers, fragrant kari pots, and cold-spiced arrack cocktails.',
      conciergeNote:
        'Order the Feast for Three — or go rogue with two egg hoppers each, the bone marrow varuval with extra flaky roti, black pork kari, and devilled paneer. Pure, joyful Soho comfort.',
      signatureDishes: [
        {
          name: 'Egg Hopper & Trio of Sambols',
          detail:
            'Paper-thin crispy rice-and-coconut bowl cradling a runny yolk, pol sambol, seeni sambol & coriander chutney.',
        },
        {
          name: 'Bone Marrow Varuval & Roti',
          detail:
            'Roasted spiced marrow glazed in dark South Indian masala, built for tearing and scooping with flaky roti.',
        },
        {
          name: 'Black Pork Kari',
          detail: 'Deeply aromatic roasted-curry-powder braised pork with tamarind heat and tender richness.',
        },
        {
          name: 'Devilled Paneer & Mutton Rolls',
          detail: 'Wok-tossed sweet-heat chilli paneer alongside crisp spiced Sri Lankan short-eats.',
        },
      ],
      aperitifPairing:
        'Toddy Tapper or Ceylon Arrack Sour with burnt cinnamon and lime — right at the Frith Street bar.',
      seatingTimes: ['19:00', '20:15', '21:15'],
      bookingTip:
        'Frith Street reservations release 60 days out (mark January 11 for March 12!). Counter seats also welcome early walk-ins.',
      officialUrl: 'https://www.hopperslondon.com/soho/',
      mapPoint: { x: 525, y: 310, neighborhood: 'Soho' },
      gallery: [
        {
          src: '/images/london/dinner-hoppers-1.jpg',
          alt: 'Overhead Sri Lankan feast with crispy egg hopper, flaky roti, and rich black pork curry',
          caption: 'The Frith Street ritual: lace-crisp egg hoppers, flaky roti, and bowls of deeply spiced kari.',
        },
        {
          src: '/images/london/dinner-hoppers-2.jpg',
          alt: 'Candlelit Soho restaurant interior with rattan lamps and spiced amber cocktails',
          caption: 'Rattan lanterns, dark timber booths, and Ceylon arrack coupes in the heart of Soho.',
        },
      ],
    },
    {
      id: 'sessions-arts-club',
      name: 'Sessions Arts Club',
      cuisine: 'Seasonal British-Mediterranean',
      neighborhood: 'Clerkenwell',
      address: '24 Clerkenwell Green, London EC1R 0NA',
      vibeTag: 'Architectural Drama · Candlelit Courthouse',
      estimatedPP: 115,
      rating: 4.2,
      reviewCount: '844 Google reviews',
      reviewHighlight: {
        quote:
          'Possibly the single most breathtaking dining room in London — weathered pink plaster, roaring open hearth, and sharp Mediterranean plates that match the setting.',
        source: 'Google Reviews & National Restaurant Awards',
      },
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Sessions+Arts+Club+24+Clerkenwell+Green+London',
      tagline: 'Dinner inside an 18th-century judges’ dining room with soaring arches and roaring fires.',
      description:
        'Take the discreet brass lift to the fourth floor of Old Sessions House and step into London’s most cinematic dining room: distressed pink-ochre plaster, towering arched windows, contemporary canvases, and a flickering open hearth. The cooking is confident, Mediterranean-tilted, and quietly brilliant.',
      conciergeNote:
        'Ask for a table near the fireplace or arched windows, and arrive 25 minutes early for a cocktail at the marble bar — this is the room that makes everyone immediately lower their voice in awe.',
      signatureDishes: [
        {
          name: 'Crab, Blood Orange & Fennel Tartlet',
          detail: 'Delicate pastry shell piled with sweet hand-picked Devon crab and bright early-spring citrus.',
        },
        {
          name: 'Wood-Roasted Turbot & Wild Garlic Butter',
          detail: 'Thick-cut line-caught turbot roasted on the bone with glossy herb emulsion and sea greens.',
        },
        {
          name: 'Caramelised Brioche, Hazelnut & Mascarpone',
          detail: 'Warm, crisp-edged brioche built to be split three ways with dessert wine.',
        },
      ],
      aperitifPairing: 'A razor-cold Vesper Martini or Fig Leaf Negroni in the mezzanine salon before sitting.',
      seatingTimes: ['19:15', '20:30', '21:15'],
      bookingTip:
        'Releases 30 days ahead at 10:00 GMT on SevenRooms (mark February 10 for March 12). Friday prime tables vanish in minutes.',
      officialUrl: 'https://sessionsartsclub.com/',
      mapPoint: { x: 675, y: 230, neighborhood: 'Clerkenwell' },
      gallery: [
        {
          src: '/images/london/dinner-sessions.jpg',
          alt: 'Soaring 18th-century Georgian courthouse dining room with plaster arches and candlelight',
          caption: 'Old Sessions House at night — weathered plaster arches, candlelight, and London’s grandest backdrop.',
        },
      ],
    },
    {
      id: 'mountain',
      name: 'Mountain',
      cuisine: 'Wood-Fired Basque-Welsh (1 Michelin Star)',
      neighborhood: 'Soho',
      address: '16–18 Beak Street, Soho, London W1F 9RD',
      vibeTag: 'Michelin-Starred Fire · Electric Soho Energy',
      estimatedPP: 110,
      rating: 4.4,
      reviewCount: '1,607 Google reviews',
      reviewHighlight: {
        quote:
          'Oak smoke, sobrasada flatbread straight from the hearth, and the spider crab omelette of your dreams — high-energy Michelin cooking with zero stuffiness.',
        source: 'Google Reviews & Michelin Guide',
      },
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Mountain+Restaurant+16-18+Beak+Street+Soho+London',
      tagline: 'Tomos Parry’s oak-ember temple on Beak Street — loud, smoky, and thrilling.',
      description:
        'From the chef behind Brat comes a two-story Soho powerhouse anchored by glowing wood-fired ovens and a sweeping counter where lobsters, spider crab, and Welsh lamb meet Welsh oak smoke. It has a Michelin star, zero starchiness, and one of the best low-intervention wine lists in W1.',
      conciergeNote:
        'For three friends, request a corner booth downstairs or seats along the open kitchen pass so you can watch whole spider crab omelettes and wood-oven flatbreads fly off the embers.',
      signatureDishes: [
        {
          name: 'Sobrasada & Honey Flatbread',
          detail: 'Blistered wood-oven flatbread spread with warm Mallorcan sobrasada and wildflower honey.',
        },
        {
          name: 'Spider Crab Omelette',
          detail: 'Silky, barely set Basque-style omelette folded with sweet Cornish crab and bisque glaze.',
        },
        {
          name: 'Whole Wood-Roasted Turbot or Caldereta',
          detail: 'Cooked over oak embers in copper pans, designed for sharing down the center of the table.',
        },
      ],
      aperitifPairing: 'Chilled Txakoli poured high or a smoky Mezcal Paloma at the Beak Street marble bar.',
      seatingTimes: ['19:00', '20:15', '21:30'],
      bookingTip:
        'Bookings open one month in advance via Resy; the downstairs counter holds walk-in spots for early arrivals.',
      officialUrl: 'https://mountainbeakstreet.com/',
      mapPoint: { x: 482, y: 325, neighborhood: 'Soho' },
      gallery: [
        {
          src: '/images/london/dinner-mountain.jpg',
          alt: 'Wood-fire open kitchen counter with oak embers, roasted fish in copper pan, and wine',
          caption: 'Oak smoke, copper pans, and Michelin-starred cooking with the pulse of Beak Street.',
        },
      ],
    },
    {
      id: 'the-devonshire',
      name: 'The Devonshire',
      cuisine: 'Classic British Pub & Wood-Ember Grill',
      neighborhood: 'Soho',
      address: '17 Denman Street, Soho, London W1D 7HW',
      vibeTag: 'The Hottest Table in Soho · Iconic Upstairs Grill',
      estimatedPP: 88,
      rating: 4.5,
      reviewCount: '3,574 Google reviews',
      reviewHighlight: {
        quote:
          'Velvet pints in the buzzing pub below, then crisp white linen and ember-seared scallops upstairs — pure modern London magic.',
        source: 'Google Reviews & Top 50 Gastropubs',
      },
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=The+Devonshire+17+Denman+Street+Soho+London',
      tagline: 'London’s best pint of Guinness downstairs; crisp tablecloths and ember-seared feasts upstairs.',
      description:
        'Oisín Rogers and Ashley Palmer-Watts revived this landmark corner pub off Piccadilly into a cultural phenomenon. Downstairs is mahogany-panelled magic with silky Guinness; climb the stairs to the intimate white-clothed grill room for hand-dived scallops, dry-aged beef, and sticky toffee perfection.',
      conciergeNote:
        'Start with a half-pint or chilled Gibson downstairs in the buzz at 19:30, then float upstairs to your linen-dressed table. You will feel like absolute London insiders.',
      signatureDishes: [
        {
          name: 'Hand-Dived Scallops, Bacon & Malt Vinegar',
          detail: 'Roasted in the half-shell over wood embers with crisp smoked streaky bacon and bright vinegar butter.',
        },
        {
          name: 'Prawn & Langoustine Cocktail',
          detail: 'A joyful, unapologetically luxe tribute to classic British dining with Cognac-laced Marie Rose.',
        },
        {
          name: 'Ember-Grilled Ribeye & Beef-Fat Chips',
          detail: 'In-house butchered, dry-aged British beef charred over oak with golden, shatteringly crisp chips.',
        },
      ],
      aperitifPairing:
        'A velvet pint of Guinness downstairs (even non-beer drinkers convert) or a dry Champagne coupe.',
      seatingTimes: ['19:00', '20:00', '21:15'],
      bookingTip:
        'Upstairs grill tables open every Thursday at 10:30 GMT for three weeks ahead — set an alarm, they go in seconds.',
      officialUrl: 'https://www.devonshiresoho.co.uk/',
      mapPoint: { x: 505, y: 368, neighborhood: 'Soho' },
      gallery: [
        {
          src: '/images/london/dinner-devonshire.jpg',
          alt: 'Historic Soho pub upstairs grill room with mahogany panelling and white tablecloths',
          caption: 'Mahogany, crisp white linen, brass lamps, and Soho’s most coveted Friday-night dining room.',
        },
      ],
    },
    {
      id: 'sabor',
      name: 'Sabor',
      cuisine: 'Spanish & Basque Tapas · El Asador (1 Michelin Star)',
      neighborhood: 'Mayfair / Soho',
      address: '35–37 Heddon Street, Mayfair, London W1B 4BR',
      vibeTag: '1 Michelin Star · Heddon Street Gem',
      estimatedPP: 112,
      rating: 4.6,
      reviewCount: '2,493 Google reviews',
      reviewHighlight: {
        quote:
          'Climb the spiral stairs to El Asador for copper-pan Galician octopus and crisp-skinned Castilian roasts — electric hospitality, bold Spanish wines, and total joy.',
        source: 'Google Reviews & Michelin Guide',
      },
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Sabor+35-37+Heddon+Street+Mayfair+London',
      tagline: 'Nieves Barragán’s joyful Michelin-starred Spanish house tucked down pedestrian Heddon Street.',
      description:
        'Steps off Regent Street in quiet pedestrian Heddon Street, Sabor splits into two irresistible worlds: a vibrant ground-floor counter where chefs plate luminous tapas inches away, and upstairs El Asador — tiled, sunlit-warm, and scented with wood-oven Castilian roasts and Galician copper pans.',
      conciergeNote:
        'Book upstairs at El Asador for the three of you so you have a guaranteed table overlooking the open pass, and order the Galician octopus, prawn croquetas, and a crisp bottle of Albariño.',
      signatureDishes: [
        {
          name: 'Pulpo a la Gallega (Galician Copper-Pan Octopus)',
          detail: 'Tender Atlantic octopus simmered in hammered copper pans from Galicia, finished with smoky pimentón and sea salt.',
        },
        {
          name: 'Prawn Croquetas & Tortilla Gallega',
          detail: 'Velvety, shatteringly crisp croquetas alongside a barely set, molten-centered Spanish tortilla.',
        },
        {
          name: 'Wood-Oven Segovian Roast & Piquillo Peppers',
          detail: 'Slow-roasted in Sabor’s bespoke Castilian clay oven — crackling skin, rich jus, built to share.',
        },
      ],
      aperitifPairing: 'Chilled Fino sherry on the rocks or a bright Spanish Gin Tonic with rosemary at the Heddon Street bar.',
      seatingTimes: ['19:00', '20:15', '21:15'],
      bookingTip:
        'El Asador and The Counter book online via SevenRooms on saborrestaurants.co.uk; Friday tables release one month in advance.',
      officialUrl: 'https://www.saborrestaurants.co.uk/',
      mapPoint: { x: 472, y: 342, neighborhood: 'Mayfair / Soho' },
      gallery: [
        {
          src: '/images/london/dinner-sabor.jpg',
          alt: 'Warm Michelin-starred Spanish dining counter with copper pans, tapas plates, and wine glasses on Heddon Street',
          caption: 'Copper pans, warm tiles, and Michelin-starred Galician and Basque cooking off Regent Street.',
        },
      ],
    },
  ],
  experiences: [
    {
      id: 'afternoon-tea',
      name: "Champagne Afternoon Tea at Claridge's",
      slot: 'friday-afternoon',
      slotLabel: 'Friday Afternoon',
      neighborhood: 'Mayfair',
      address: '49 Brook Street, Mayfair, London W1K 4HR',
      duration: '2 hours',
      estimatedPP: 115,
      rating: 4.7,
      reviewCount: '4,302 Google reviews',
      reviewHighlight: {
        quote:
          'Live cello, endless warm scones with Marco Polo jelly, and Laurent-Perrier under the Art Deco glass sculpture — the gold standard of London rituals.',
        source: 'Google Reviews Consensus',
      },
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Claridges+49+Brook+Street+Mayfair+London',
      tagline: 'Art Deco grandeur, warm raisin scones, and a first toast to 30 unhurried hours.',
      description:
        'Nothing marks the official border between Amsterdam weekday routines and a proper London escape quite like hearing a Champagne cork pop beneath Claridge’s Art Deco chandeliers — surrounded by Mayfair’s finest boutiques on Mount Street and New Bond Street right outside the revolving doors.',
      conciergeNote:
        'Book the 15:00 or 15:30 seating so even Eurostar arrivals have time to drop bags and freshen up. Remember: tea sandwiches and scones are endlessly replenished — pace yourselves for Friday dinner!',
      highlights: [
        'Laurent-Perrier Champagne poured beneath Claridge’s Foyer glass sculpture',
        'Warm Devon scones with clotted cream and Marco Polo jelly',
        'Step straight outside to browse Mount Street and Mayfair’s independent boutiques',
      ],
      officialUrl: 'https://www.claridges.co.uk/restaurants-bars/afternoon-tea/',
      mapPoint: { x: 432, y: 332, neighborhood: 'Mayfair' },
      gallery: [
        {
          src: '/images/london/exp-afternoon-tea.jpg',
          alt: 'Art Deco champagne afternoon tea stand with warm scones and delicate pastries',
          caption: 'Tiered pastries, warm scones, and an afternoon toast where nobody asks for a snack pouch.',
        },
      ],
    },
    {
      id: 'va-punk-to-pop',
      name: 'Opening Day: V&A Punk to Pop (1972–85) & Brompton Cross',
      slot: 'saturday-morning',
      slotLabel: 'Saturday Morning · Opening Day',
      isWeekendSpecial: true,
      neighborhood: 'South Kensington',
      address: 'Cromwell Road, South Kensington, London SW7 2RL',
      duration: '2.5 hours',
      estimatedPP: 32,
      rating: 4.8,
      reviewCount: '70,050 Google reviews',
      reviewHighlight: {
        quote:
          'World-class fashion and design storytelling inside London’s grandest museum — followed by coffee in the tiled Gamble Room and boutiques on Walton Street.',
        source: 'Google Reviews Consensus',
      },
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Victoria+and+Albert+Museum+Cromwell+Road+London',
      tagline: 'Be among the very first through the doors on Saturday Opening Day — Westwood, Bowie & Peter Saville.',
      description:
        'Timed to perfection for your exact weekend: Saturday, March 13, 2027 is public Opening Day of the V&A’s landmark fashion-and-music blockbuster, Punk to Pop (1972–85). Walk through Vivienne Westwood couture, David Bowie stagewear, Grace Jones silhouettes, and iconic album art — then stroll five minutes to Brompton Cross and Walton Street for chic Chelsea boutiques.',
      conciergeNote:
        'Book the 10:00 AM timed entry right when tickets drop, linger in the historic tiled V&A café for an espresso, and leave an unhurried hour afterward to browse Joseph, Diptyque, and Brompton Cross.',
      highlights: [
        'Public Opening Day (Sat Mar 13, 2027) of V&A’s flagship 1972–85 fashion & music exhibition',
        'Vivienne Westwood, Bowie, Grace Jones & Peter Saville archives up close',
        'Five-minute stroll to Brompton Cross, Walton Street & King’s Road boutiques',
      ],
      officialUrl: 'https://www.vam.ac.uk/exhibitions/punk-to-pop',
      mapPoint: { x: 280, y: 455, neighborhood: 'South Kensington' },
      gallery: [
        {
          src: '/images/london/exp-va-punk-pop.jpg',
          alt: 'Dramatic sunlit fashion and design exhibition gallery inside the V&A museum in South Kensington',
          caption: 'Opening Day at the V&A — fashion, music, and South Kensington boutiques right outside.',
        },
      ],
    },
    {
      id: 'liberty-connaught',
      name: 'Liberty London Shopping & Martini at The Connaught Bar',
      slot: 'flexible',
      slotLabel: 'Anytime · Unhurried Favorite',
      neighborhood: 'Mayfair / Soho',
      address: 'Regent Street (W1B 5AH) & Carlos Place, Mayfair (W1K 2AL)',
      duration: '2.5 hours',
      estimatedPP: 45,
      rating: 4.7,
      reviewCount: '2,519 Google reviews',
      reviewHighlight: {
        quote:
          'Lose an afternoon among Liberty’s Tudor timber galleries and floral silks, then slide into The Connaught’s cubist silver salon for the finest tableside martini on earth.',
        source: 'Google Reviews & World’s 50 Best Bars',
      },
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=The+Connaught+Bar+Carlos+Place+Mayfair+London',
      tagline: 'Tudor timber galleries, silk scarves, and Mayfair’s legendary silver martini trolley.',
      description:
        'The dreamiest unstructured London pairing: wander all four creaking timber floors of Liberty London — scent hall, silk haberdashery, independent designers, and jewel-box homewares — before drifting ten minutes west into Mayfair for a pre-dinner or late-afternoon coupe rolled right to your velvet banquette at The Connaught Bar.',
      conciergeNote:
        'Zero rigid schedules required: browse Liberty & Carnaby at your own pace, drop shopping bags at the cloakroom, and arrive at The Connaught Bar right around 17:30 for the sweetest golden-hour glow.',
      highlights: [
        'Four historic Tudor-beamed floors of Liberty London’s fragrance, fashion & fabric halls',
        'Tableside martini choreography from The Connaught Bar’s iconic silver trolley',
        'Effortless stroll along Mount Street and New Bond Street in between',
      ],
      officialUrl: 'https://www.the-connaught.co.uk/restaurants-bars/connaught-bar/',
      mapPoint: { x: 438, y: 318, neighborhood: 'Mayfair / Soho' },
      gallery: [
        {
          src: '/images/london/exp-jazz-martini.jpg',
          alt: 'Sultry low-lit Mayfair bar with silver martini trolley and crystal coupe glass',
          caption: 'Silk shopping bags at your feet, silver trolley rolling up, lemon twist catching the light.',
        },
      ],
    },
    {
      id: 'portobello-notting-hill',
      name: 'Slow Saturday in Notting Hill: Portobello & Westbourne Grove',
      slot: 'saturday-morning',
      slotLabel: 'Saturday Morning',
      neighborhood: 'Notting Hill',
      address: 'Portobello Road & Westbourne Grove, London W11',
      duration: '3 hours',
      estimatedPP: 35,
      rating: 4.6,
      reviewCount: '19,400+ Google reviews',
      reviewHighlight: {
        quote:
          'Arrive before ten for pastel crescents, vintage silver stalls, warm Buns from Home pastries, and the best boutique strolling on Westbourne Grove.',
        source: 'Google Reviews Consensus',
      },
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Portobello+Road+Market+Notting+Hill+London',
      tagline: 'Pastel townhouses, vintage silver arcades, warm buns, and Westbourne Grove boutiques.',
      description:
        'Saturday morning is Notting Hill’s golden hour. Arrive around 09:30 to stroll past mint-and-blush Victorian crescents, hunt vintage brassware and linen along the Portobello arcades, then drift lazily down Westbourne Grove for Sézane, Toast, Couverture & The Garbstore, coffee at Daylesford, and warm pastries from Buns from Home.',
      conciergeNote:
        'Start at the Notting Hill Gate end and weave onto Westbourne Grove and Ledbury Road — you’ll beat the midday surge and still be back at the hotel by 13:00 to grab your weekender bags.',
      highlights: [
        'Peak Saturday morning antiques arcades before the afternoon crowds roll in',
        'Cinnamon buns at Buns from Home & sourdough viennoiserie at Layla Bakery',
        'Unhurried boutique browsing along Westbourne Grove and Ledbury Road',
      ],
      officialUrl: 'https://www.visitportobello.com/',
      mapPoint: { x: 175, y: 260, neighborhood: 'Notting Hill' },
      gallery: [
        {
          src: '/images/london/exp-portobello.jpg',
          alt: 'Sunny Saturday morning Portobello Road pastel Victorian houses and flower stalls',
          caption: 'Pastel terraces, fresh flowers, vintage brassware, and warm Saturday pastries.',
        },
      ],
    },
  ],
  weekendHighlights: [
    {
      id: 'lon-wh-va',
      title: 'V&A South Kensington — Punk to Pop (1972–85) Opening Day',
      timing: 'Sat Mar 13 · Opens 10:00',
      venue: 'Victoria and Albert Museum, South Kensington',
      note: 'Public opening day of the V&A’s headline 2027 fashion & music exhibition featuring Vivienne Westwood, Bowie, and Peter Saville.',
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Victoria+and+Albert+Museum+Cromwell+Road+London',
    },
    {
      id: 'lon-wh-cassatt',
      title: 'National Portrait Gallery — Mary Cassatt: Radical Impressionist',
      timing: 'Opening Weekend (Opened Thu Mar 11)',
      venue: 'National Portrait Gallery, St Martin’s Place',
      note: 'The first major UK retrospective of the pioneering American Impressionist — open Friday & Saturday evenings until 21:00.',
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=National+Portrait+Gallery+St+Martins+Place+London',
    },
    {
      id: 'lon-wh-sixnations',
      title: 'Guinness Six Nations “Super Saturday”',
      timing: 'Sat Mar 13 · Kickoff 16:40',
      venue: 'Twickenham & Central London Pubs',
      note: 'England vs. Scotland brings electric afternoon pub atmosphere — and deliciously calm morning boutiques before kickoff!',
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Soho+London',
    },
    {
      id: 'lon-wh-langlang',
      title: 'Lang Lang Live at Barbican Hall',
      timing: 'Fri Mar 12 · 19:00',
      venue: 'Barbican Centre, Silk Street EC2',
      note: 'Virtuoso solo piano evening in the City if classical glamour ever tempts your Friday night.',
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Barbican+Centre+Silk+Street+London',
    },
  ],
  shoppingStreets: [
    'Marylebone High Street',
    'Liberty London & Carnaby',
    'Mount Street & Mayfair',
    'Chiltern Street',
  ],
};
