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
    'Thirty hours of Sri Lankan hoppers, silver-trolley martinis, Kit Kemp drawing rooms, and Saturday pastry walks in Notting Hill — while Amsterdam stays blissfully in Dad’s hands.',
  weatherMarch: 'Mid-March: 7–13°C · Crisp skies, early daffodils in the garden squares, pack a trench and a silk scarf.',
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
      priceRangeLabel: '$180–$245 pp RT',
      arrivalAdvantage:
        'Step off under the Victorian ironwork of St Pancras right into central London — 10 minutes by black cab to Holborn or Marylebone, zero airport security liquids fuss.',
      earlyFridayLunch: false,
      highlights: [
        'Unbroken four hours of coffee, gossip, and zero interruptions from Oliver, Luca & Finn',
        'Two full bags each with no liquid limits for Liberty or Redchurch Street finds',
        'Direct rail into Zone 1 — straight to hotel bag drop and Friday afternoon plans',
      ],
      conciergeNote:
        'Book four seats around a table in Standard Premier or Coach 8–10 so Brittany, Mal & Jenna have a private salon on rails. Arrive at Centraal 45 minutes prior for UK passport control — grab cardamom buns beforehand.',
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
      priceRangeLabel: '$155–$220 pp RT',
      arrivalAdvantage:
        'Thanks to the one-hour GMT shift, you touch down at 10:25 AM local time — bags dropped by 11:30 AM with a full extra Friday lunch in Soho or Marylebone.',
      earlyFridayLunch: true,
      highlights: [
        'Touch down at 10:25 GMT — ten minutes after you left Amsterdam on the clock',
        'London City’s tiny terminal clears immigration in under 12 minutes; Elizabeth line / DLR straight West',
        'Home in Amsterdam by 19:00 Saturday — just in time to admire Dad’s surviving kitchen',
      ],
      conciergeNote:
        'London City is the secret weapon of the 30-hour trip. Pack carry-on only, sail through LCY, and claim a sunny Friday lunch table at Barrafina or Lina Stores before hotel check-in.',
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
      priceRangeLabel: '$640–$690 total / night',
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
      priceRangeLabel: '$490–$560 total / night',
      tagline: 'Fireside cognac sofas, Soho ten minutes on foot, and London’s liveliest lobby.',
      description:
        'Set on the nexus of Soho, Covent Garden, and Bloomsbury, The Hoxton nails effortless London hospitality: glowing brass lamps, velvet armchairs around a humming coffee-to-cocktail lobby, and Rondo La Cave pouring natural wines downstairs.',
      conciergeNote:
        'At $525 for two rooms, this leaves generous room in the budget for extra bottles at dinner. Ask for high-floor courtyard-facing rooms so the late-night gossip is dead quiet.',
      amenities: [
        'Rondo restaurant & Rondo La Cave natural wine bar',
        'Cheeky nail salon & morning espresso bar on-site',
        'Complimentary breakfast bags hung on your door',
        'Direct Elizabeth line link to London City & 10 min from St Pancras',
      ],
      walkNote: '10 min walk to Hoppers Soho & West End theatres · 15 min stroll to Clerkenwell',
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
      id: 'artist-residence-london',
      name: 'Artist Residence London',
      brandVibe: '10-Room Bohemian Gem · Pimlico Secret',
      neighborhood: 'Pimlico',
      address: '52 Cambridge Street, London SW1V 4QQ',
      suiteConfigName: 'The Grand Suite (King + Luxury Daybed Lounge)',
      bedSetup: '1 super-king + bespoke full-size lounge sleeper + freestanding roll-top bath',
      estimatedTotalUSD: 495,
      priceRangeLabel: '$460–$540 total / night',
      tagline: 'A ten-bedroom townhouse filled with pop art, velvet booths, and a cellar cocktail bar.',
      description:
        'Tucked on a serene cream-stucco street in Pimlico, this tiny 10-room gem feels like borrowing a wildly stylish art-collector friend’s London flat. Downstairs, the Cambridge Street Kitchen dishes up golden brunch stacks while the neon-lit Cellar bar mixes late-night pours.',
      conciergeNote:
        'If Brittany, Mal & Jenna want one big slumber-party suite where nobody gets exiled down the hall, the Grand Suite’s freestanding tub and living area make getting ready for dinner half the fun.',
      amenities: [
        'Only 10 individually art-curated bedrooms',
        'Cambridge Street Kitchen & subterranean Cellar cocktail bar',
        'Freestanding roll-top bathtub & organic Bramley toiletries',
        'Leafy village-like Pimlico streets moments from Belgravia',
      ],
      walkNote: '12 min stroll to Belgravia & Elizabeth Street · 12 min cab to Soho & Mayfair',
      officialUrl: 'https://www.artistresidence.co.uk/our-hotels/london/',
      mapPoint: { x: 415, y: 505, neighborhood: 'Pimlico' },
      gallery: [
        {
          src: '/images/london/hotel-artist-1.jpg',
          alt: 'Eclectic bohemian hotel lounge bar with contemporary art and velvet banquettes',
          caption: 'The Clubhouse lounge: contemporary prints, brass counter, and zero hotel stiffness.',
        },
        {
          src: '/images/london/hotel-artist-2.jpg',
          alt: 'Vibrant boutique suite with Persian rug, tall windows, and roll-top bath',
          caption: 'Exposed brick, vintage rugs, and afternoon light spilling across the Grand Suite.',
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
      priceRangeLabel: '$590–$670 total / night',
      tagline: 'Velvet parlours, legendary botanical cocktails, and Mayfair across the avenue.',
      description:
        'Imagine a deliciously eccentric Georgian aunt who inherited an apothecary and a serious martini habit. Just off Portman Square, The Zetter’s candlelit Parlour is one of London’s most atmospheric cocktail salons, with 24 sumptuously draped bedrooms upstairs.',
      conciergeNote:
        'You are a five-minute walk from Selfridges, Chiltern Street boutiques, and Mayfair’s Connaught Bar — ideal if your Friday evening revolves around martinis and polished glamour.',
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
      id: 'hoppers-soho',
      name: 'Hoppers (Soho)',
      cuisine: 'Sri Lankan & South Indian',
      neighborhood: 'Soho',
      address: '49 Frith Street, Soho, London W1D 4SG',
      isBrittanyPick: true,
      vibeTag: "Brittany's Favorite · Frith Street Buzz",
      estimatedPP: 72,
      tagline: 'Lacy-edged egg hoppers, molten bone marrow varuval, and Soho’s warmest glow.',
      description:
        'The original Frith Street dining room that made London fall headlong in love with Sri Lankan toddy-shop cooking. Rattan pendants cast amber pools over dark timber booths while waiters parade towering bowls of crispy fermented rice hoppers, fragrant kari pots, and cold-spiced arrack cocktails.',
      conciergeNote:
        'Order the Feast for Three — or go rogue with two egg hoppers each, the bone marrow varuval with extra flaky roti, black pork kari, and devilled paneer. Ronnie Scott’s Jazz Club is literally two doors down at 47 Frith Street.',
      signatureDishes: [
        {
          name: 'Egg Hopper & Trio of Sambols',
          detail: 'Paper-thin crispy rice-and-coconut bowl cradling a runny yolk, pol sambol, seeni sambol & coriander chutney.',
        },
        {
          name: 'Bone Marrow Varuval & Roti',
          detail: 'Roasted spiced marrow glazed in dark South Indian masala, built for tearing and scooping with flaky roti.',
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
      aperitifPairing: 'Toddy Tapper or Ceylon Arrack Sour with burnt cinnamon and lime — right at the Frith Street bar.',
      seatingTimes: ['19:00', '20:15', '21:15'],
      bookingTip:
        'Frith Street reservations release 60 days out (set a January 11 reminder for March 12!). Counter seats also welcome early walk-ins.',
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
      id: 'mountain-soho',
      name: 'Mountain',
      cuisine: 'Wood-Fired Basque-Welsh',
      neighborhood: 'Soho',
      address: '16–18 Beak Street, Soho, London W1F 9RD',
      vibeTag: 'Michelin-Starred Fire · Electric Soho Energy',
      estimatedPP: 110,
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
      id: 'devonshire-soho',
      name: 'The Devonshire',
      cuisine: 'Classic British Pub & Wood-Ember Grill',
      neighborhood: 'Soho',
      address: '17 Denman Street, Soho, London W1D 7HW',
      vibeTag: 'The Hottest Table in Soho · Iconic Upstairs Grill',
      estimatedPP: 88,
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
      aperitifPairing: 'A velvet pint of Guinness downstairs (even non-beer drinkers convert) or a dry Champagne coupe.',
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
      id: 'dorian-notting-hill',
      name: 'Dorian',
      cuisine: 'Modern British Bistro (1 Michelin Star)',
      neighborhood: 'Notting Hill',
      address: '105–107 Talbot Road, Notting Hill, London W11 2AT',
      vibeTag: 'Notting Hill Cool · Counter-Side Glamour',
      estimatedPP: 125,
      tagline: 'Self-described "bistro for locals" — with a Michelin star, marble counter, and Champagne energy.',
      description:
        'Tucked on leafy Talbot Road, Dorian swaps formal fine-dining stiffness for marble counters, brass glow, and razor-sharp seasonal cooking sourced from the Notting Hill Fish Shop down the lane. It feels like a dinner party thrown by London’s sharpest neighborhood crowd.',
      conciergeNote:
        'Book three seats at the marble kitchen counter so you can chat with the chefs while sipping grower Champagne and sharing their legendary rösti bites.',
      signatureDishes: [
        {
          name: 'Potato Rösti with Smoked Eel & Caviar',
          detail: 'Golden, lacquered layers of crisp potato crowned with rich smoked eel and briny roe.',
        },
        {
          name: 'Cornish Crab & Almond Tart',
          detail: 'Delicate savoury tartlet balancing sweet white crab meat with toasted almond cream.',
        },
        {
          name: 'Dry-Aged Duck Breast over Wood Fire',
          detail: 'Burnished skin, rosy center, served with seasonal brassicas and deep Madeira jus.',
        },
      ],
      aperitifPairing: 'Grower Blanc de Blancs Champagne by the glass — Dorian’s cellar punches well above its size.',
      seatingTimes: ['19:00', '20:30', '21:15'],
      bookingTip:
        'Reservations open 60 days in advance on SevenRooms; specify kitchen counter or dining room when booking.',
      officialUrl: 'https://www.dorianrestaurant.com/',
      mapPoint: { x: 185, y: 285, neighborhood: 'Notting Hill' },
      gallery: [
        {
          src: '/images/london/dinner-dorian.jpg',
          alt: 'Notting Hill bistro marble bar with plated tartlet and champagne flutes',
          caption: 'Marble counter elegance, grower Champagne, and Michelin precision on Talbot Road.',
        },
      ],
    },
  ],
  experiences: [
    {
      id: 'london-afternoon-tea',
      name: "Champagne Afternoon Tea at Claridge's (or Sketch)",
      slot: 'friday-afternoon',
      slotLabel: 'Friday Afternoon',
      neighborhood: 'Mayfair',
      address: '49 Brook Street, Mayfair, London W1K 4HR',
      duration: '2 hours',
      estimatedPP: 115,
      tagline: 'Art Deco grandeur, warm raisin scones, and a first toast to 30 kid-free hours.',
      description:
        'Nothing marks the official border between "school run in Amsterdam" and "girls’ weekend in London" quite like hearing a Champagne cork pop beneath Claridge’s Art Deco chandeliers — or sinking into Sketch’s sun-drenched copper-and-gold Gallery around the corner on Conduit Street.',
      conciergeNote:
        'Book the 15:00 or 15:30 seating so even Eurostar arrivals have time to check in and freshen up. Remember: tea sandwiches and scones are endlessly replenished — pace yourselves for dinner!',
      highlights: [
        'Laurent-Perrier Champagne poured beneath Claridge’s Foyer glass sculpture',
        'Warm Devon scones with clotted cream and Marco Polo jelly',
        'Optional playful swap: Sketch Gallery’s David Shrigley art walls on Conduit Street',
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
      id: 'london-spa-redchurch',
      name: 'Soholistic Spa & Redchurch Street Boutiques',
      slot: 'friday-afternoon',
      slotLabel: 'Friday Afternoon',
      neighborhood: 'Shoreditch',
      address: 'Redchurch Street & 1 Ebor Street, Shoreditch, London E2 7DP',
      duration: '2.5 hours',
      estimatedPP: 110,
      tagline: 'Botanical facials, eucalyptus steam, and East London’s chicest independent boutiques.',
      description:
        'Slip east to Redchurch Street, where cobblestoned Victorian warehouses house Le Labo, Aesop, Labour and Wait, and independent fashion ateliers. Pair a slow browse with a 60-minute deep-tissue massage or radiance facial so everyone arrives at Friday dinner glowing.',
      conciergeNote:
        'Grab a cardamom knot and flat white at Jolene on Redchurch Street right after your treatments, then take a cab straight back west to dress for dinner.',
      highlights: [
        '60-minute bespoke massage or botanical glow facial for all three',
        'Independent design & fragrance browsing along Redchurch Street',
        'Artisan bakery stop at Jolene or Pavilion Bakery before heading back to Soho',
      ],
      officialUrl: 'https://www.sohohouse.com/en-us/houses/shoreditch-house',
      mapPoint: { x: 805, y: 235, neighborhood: 'Shoreditch' },
      gallery: [
        {
          src: '/images/london/exp-spa-redchurch.jpg',
          alt: 'Botanical apothecary shelves, linen robes, and serene candlelit spa sanctuary',
          caption: 'Eucalyptus steam, linen robes, and Redchurch Street’s independent apothecaries.',
        },
      ],
    },
    {
      id: 'london-jazz-martini',
      name: "Ronnie Scott's Late Set & The Connaught Bar Martini",
      slot: 'friday-nightcap',
      slotLabel: 'Friday Nightcap',
      neighborhood: 'Mayfair & Soho',
      address: '47 Frith Street (Soho) & Carlos Place (Mayfair), London W1',
      duration: '2 hours',
      estimatedPP: 65,
      tagline: 'The silver martini trolley in Mayfair — or velvety midnight jazz two doors from Hoppers.',
      description:
        'London after dark at its absolute finest. Choose the theatrical choreography of The Connaught Bar’s bespoke martini trolley (house-made bitters, hand-cut ice, silver coupe) — or duck straight into Ronnie Scott’s crimson-velvet basement on Frith Street for the 22:30 late-night jazz set.',
      conciergeNote:
        'If you pick Hoppers for dinner, Ronnie Scott’s is literally next door at 47 Frith Street — book the Late Late Show tickets in advance and glide from black pork kari to live saxophone in thirty seconds.',
      highlights: [
        'Tableside martini service crafted from The Connaught’s iconic silver trolley',
        'Ronnie Scott’s world-famous Frith Street jazz cellar (late set from 22:30)',
        'Low-lit glamour with zero velvet-rope attitude',
      ],
      officialUrl: 'https://www.ronniescotts.co.uk/',
      mapPoint: { x: 455, y: 292, neighborhood: 'Mayfair & Soho' },
      gallery: [
        {
          src: '/images/london/exp-jazz-martini.jpg',
          alt: 'Low-lit London velvet jazz lounge and silver martini trolley with crystal coupe',
          caption: 'Silver-trolley martinis and velvet-lit jazz — the quintessential London nightcap.',
        },
      ],
    },
    {
      id: 'london-west-end',
      name: 'West End Theatre Night',
      slot: 'friday-nightcap',
      slotLabel: 'Friday Evening',
      neighborhood: 'West End',
      address: 'Shaftesbury Avenue & Covent Garden Theatres, London WC2',
      duration: '2.5 hours',
      estimatedPP: 95,
      tagline: 'Gilded balconies, interval Champagne pre-ordered, and curtain up in Theatreland.',
      description:
        'There is nothing quite like the hush of a historic London playhouse right before the house lights dim. Whether it’s a razor-sharp West End play at the Noël Coward or a dazzling musical on Shaftesbury Avenue, pair it with a pre-theatre early seating or a celebratory late supper.',
      conciergeNote:
        'Pre-order your interval Champagne and ice cream tubs at the theatre bar before curtain up so you skip the queue and toast from the Dress Circle balcony.',
      highlights: [
        'Front-row Dress Circle seats in an ornate Victorian West End playhouse',
        'Pre-ordered interval Champagne waiting at the bar',
        'Seamless 5-minute stroll to Soho dinner spots before or after the curtain',
      ],
      officialUrl: 'https://officiallondontheatre.com/',
      mapPoint: { x: 558, y: 342, neighborhood: 'West End' },
      gallery: [
        {
          src: '/images/london/exp-west-end.jpg',
          alt: 'Ornate gilded London West End theatre interior glowing with crimson velvet seats',
          caption: 'Gilded balconies, crimson velvet, and the electric hush before curtain rise.',
        },
      ],
    },
    {
      id: 'london-portobello',
      name: 'Saturday Portobello Road Market & Notting Hill Bakery Walk',
      slot: 'saturday-morning',
      slotLabel: 'Saturday Morning',
      neighborhood: 'Notting Hill',
      address: 'Portobello Road & Westbourne Grove, London W11',
      duration: '3 hours',
      estimatedPP: 35,
      tagline: 'Pastel townhouses, silver antiques, and warm buns before the noon crowds roll in.',
      description:
        'Saturday morning is Portobello’s golden hour. Arrive by 09:30 to stroll past mint-and-blush Victorian crescents, hunt vintage brassware and linen along the antique arcades, then drift down Westbourne Grove for coffee at Daylesford Organic or flaky pastries at Buns from Home and Layla Bakery.',
      conciergeNote:
        'Start at the Notting Hill Gate end and walk north toward Golborne Road — you’ll beat the midday surge and still be back at the hotel by 13:00 to grab your weekender bags.',
      highlights: [
        'Peak Saturday morning antiques arcade before the afternoon rush',
        'Cinnamon buns at Buns from Home & sourdough viennoiserie at Layla Bakery',
        'Boutique browsing along Westbourne Grove (Sézane, Toast, Couverture)',
      ],
      officialUrl: 'https://www.visitportobello.com/',
      mapPoint: { x: 165, y: 232, neighborhood: 'Notting Hill' },
      gallery: [
        {
          src: '/images/london/exp-portobello.jpg',
          alt: 'Sunny Saturday morning Portobello Road pastel Victorian houses and flower stalls',
          caption: 'Pastel terraces, fresh flowers, vintage brassware, and warm Saturday pastries.',
        },
      ],
    },
    {
      id: 'london-borough-tate',
      name: 'Borough Market Tasting Walk & Tate Modern',
      slot: 'saturday-morning',
      slotLabel: 'Saturday Morning',
      neighborhood: 'South Bank & Borough',
      address: '8 Southwark Street, London SE1 1TL',
      duration: '3 hours',
      estimatedPP: 40,
      tagline: 'Monmouth flat whites, Neal’s Yard cheeses, and Turbine Hall art along the Thames.',
      description:
        'Cross the river early on Saturday while the Victorian ironwork of Borough Market smells of roasting Monmouth coffee, raclette, and warm Bread Ahead custard doughnuts. Pack wedges of aged Cheddar for Dad and the boys in Amsterdam, then stroll ten minutes west along the Thames to Tate Modern’s soaring Turbine Hall.',
      conciergeNote:
        'Hit Monmouth Coffee at 09:15 before the queue curls down Park Street, grab a ginger-pig sausage roll or oysters to share, and wrap with a 45-minute gallery sweep at Tate Modern (free entry) before heading to St Pancras or LCY.',
      highlights: [
        'Monmouth Coffee & Bread Ahead warm doughnuts under Victorian arches',
        'Neal’s Yard Dairy cheese tasting (vacuum-packed for the trip home to Amsterdam!)',
        'Scenic riverside walk along Bankside straight into Tate Modern’s Turbine Hall',
      ],
      officialUrl: 'https://boroughmarket.org.uk/',
      mapPoint: { x: 710, y: 482, neighborhood: 'South Bank & Borough' },
      gallery: [
        {
          src: '/images/london/exp-borough-tate.jpg',
          alt: 'Historic London Victorian ironwork food market stalls with artisan cheeses and produce',
          caption: 'Morning light through Borough’s Victorian arches — artisan cheese, warm pastries, and Thames air.',
        },
      ],
    },
  ],
};
