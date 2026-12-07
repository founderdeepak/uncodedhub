// MACLIVA SHARED CATALOG, GALLERIES & EDITORIAL DATA
const MACLIVA_PRODUCTS = [
  {
    "id": "bodhi-buddha",
    "category": "spiritual",
    "categoryLabel": "Spiritual & Sacred",
    "title": "Bodhi Tree Serenity Buddha Idol",
    "price": 2799,
    "originalPrice": 3799,
    "discount": "Save 26%",
    "badge": "Bestseller",
    "image": "../assets/macliva/product-01/img-1.webp",
    "material": "High-Density Cold Cast Resin & Antique Gold Finish",
    "dimensions": "14\" H × 10\" W × 6\" D (35 × 25 × 15 cm)",
    "weight": "2.10 kg (Solid Weighted)",
    "finish": "Antique Gold Canopy with Teal & Burgundy Draped Robe",
    "room": "Meditation Sanctuary & Entry Console",
    "description": "Intricately sculpted Buddha seated beneath a golden Bodhi tree canopy, hand-finished in rich antique gold with deep teal and burgundy robe detailing."
  },
  {
    "id": "crescent-buddha",
    "category": "spiritual",
    "categoryLabel": "Spiritual & Sacred",
    "title": "Crescent Moon Dhyana Buddha on Palm",
    "price": 2499,
    "originalPrice": 3299,
    "discount": "Save 24%",
    "badge": "Staff Pick",
    "image": "../assets/macliva/product-02/img-1.webp",
    "material": "Cold-Cast Stone Resin & Hand-Painted Mosaic",
    "dimensions": "11\" H × 7.5\" W × 4.5\" D (28 × 19 × 11 cm)",
    "weight": "1.50 kg (Solid Core)",
    "finish": "Matte Obsidian Black with Cobalt Mosaic Crescent",
    "room": "Foyer Entrance & Reading Alcove",
    "description": "Meditating Buddha resting serenely in an open matte black palm framed by an ornate cobalt-blue and gold mosaic crescent moon."
  },
  {
    "id": "dancing-couple",
    "category": "abstract",
    "categoryLabel": "Modern Abstract",
    "title": "Eternal Embrace Dancing Couple Sculpture",
    "price": 3199,
    "originalPrice": 4299,
    "discount": "Save 26%",
    "badge": "Collector's Choice",
    "image": "../assets/macliva/product-03/img-1.webp",
    "material": "High-Density Structural Resin on Weighted Plinth",
    "dimensions": "15\" H × 8.5\" W × 5\" D (38 × 21 × 13 cm)",
    "weight": "1.95 kg (Solid Weighted)",
    "finish": "Matte Charcoal Black with Brushed Gold Accents",
    "room": "Living Room Console & Coffee Table",
    "description": "Fluid sculptural silhouette of a dancing couple crafted in matte charcoal black with warm brushed gold heads, anchored on a solid plinth."
  },
  {
    "id": "golden-owl",
    "category": "nordic",
    "categoryLabel": "Tabletop Accents",
    "title": "Nordic Textured Golden Owl Figurine",
    "price": 2199,
    "originalPrice": 2899,
    "discount": "Save 24%",
    "badge": "Bestseller",
    "image": "../assets/macliva/product-04/img-1.webp",
    "material": "Cold Cast Composite Polyresin",
    "dimensions": "9\" H × 5.5\" W × 5\" D (23 × 14 × 13 cm)",
    "weight": "1.30 kg (Solid Core)",
    "finish": "Hand-Dotted Textured Antique Gold",
    "room": "Study Desk & Bookshelf Accent",
    "description": "Compact textured golden owl figurine with detailed dotted plumage and glossy expressive eyes, weighted cleanly for study desks and shelves."
  },
  {
    "id": "nordic-reindeer",
    "category": "nordic",
    "categoryLabel": "Tabletop Accents",
    "title": "Geometric Origami Reindeer Duo on Mirrored Tray",
    "price": 3899,
    "originalPrice": 5199,
    "discount": "Save 25%",
    "badge": "Complete Set",
    "image": "../assets/macliva/product-05/img-1.webp",
    "material": "Low-Poly Matte Resin with Brass Mirrored Tray",
    "dimensions": "Stag: 13\" H; Doe: 9\" H; Tray: 16\" × 8\"",
    "weight": "2.40 kg (Set Total)",
    "finish": "Matte Alabaster White with Brushed Gold Antlers",
    "room": "Dining Buffet & Living Room Centerpiece",
    "description": "Standing stag and seated doe in crisp matte white faceted geometry with gold antlers, paired on a circular brass-rimmed mirrored display tray."
  },
  {
    "id": "wine-holder",
    "category": "tabletop",
    "categoryLabel": "Tabletop & Bar",
    "title": "Haute Couture Lady Wine Bottle Holder",
    "price": 2699,
    "originalPrice": 3599,
    "discount": "Save 25%",
    "badge": "Trending",
    "image": "../assets/macliva/product-06/img-1.webp",
    "material": "Structural Polymer Resin & Counterbalance Base",
    "dimensions": "13\" H × 7\" W × 6\" D (33 × 18 × 15 cm)",
    "weight": "1.65 kg (Engineered Balance)",
    "finish": "Deep Cobalt & Antique Gold Draped Gown",
    "room": "Dining Credenza & Home Bar",
    "description": "Sculptural lady figurine in a deep blue and gold draped gown holding a hand fan, engineered to cradle standard 750ml wine bottles securely."
  },
  {
    "id": "black-gold-deer",
    "category": "nordic",
    "categoryLabel": "Tabletop Accents",
    "title": "Geometric Matte Black & Gold Deer Pair",
    "price": 2499,
    "originalPrice": 3299,
    "discount": "Save 24%",
    "badge": "New Arrival",
    "image": "../assets/macliva/product-07/img-1.webp",
    "material": "Faceted Matte Mineral Resin & Metallic Antlers",
    "dimensions": "Standing: 12\" H; Seated: 8.5\" H",
    "weight": "1.65 kg (Pair)",
    "finish": "Matte Obsidian Black with Brushed Gold Antlers",
    "room": "Living Console, TV Unit & Study Shelf",
    "description": "Sculptural low-poly standing and resting deer pair finished in velvety matte black with striking brushed gold antlers."
  },
  {
    "id": "contemplative-trio",
    "category": "abstract",
    "categoryLabel": "Modern Abstract",
    "title": "Minimalist Matte White Contemplative Trio",
    "price": 2199,
    "originalPrice": 2899,
    "discount": "Save 24%",
    "badge": "Bestseller",
    "image": "../assets/macliva/product-08/img-1.webp",
    "material": "Matte Sandstone Composite",
    "dimensions": "Large: 8.5\" H; Small: 5\" H",
    "weight": "1.35 kg (Set of 3)",
    "finish": "Soft Warm Chalk Matte Stone",
    "room": "Study Desk, Bookshelf & Coffee Table",
    "description": "Calming three-piece minimalist thinker set crafted in soft matte white stone texture for modern desks, shelves, and side tables."
  },
  {
    "id": "navy-filigree-deer",
    "category": "nordic",
    "categoryLabel": "Tabletop Accents",
    "title": "Royal Navy & Filigree Gold Deer Pair",
    "price": 3299,
    "originalPrice": 4399,
    "discount": "Save 25%",
    "badge": "Collector's Choice",
    "image": "../assets/macliva/product-09/img-1.webp",
    "material": "Glazed Ceramic & Metallic Gold Overlay",
    "dimensions": "Standing: 13\" H; Seated: 9\" H",
    "weight": "1.80 kg (Pair)",
    "finish": "Deep Gloss Navy with Embossed Floral Gold",
    "room": "Formal Living Console & Display Cabinet",
    "description": "Glossy midnight-navy standing and seated deer pair adorned with raised floral gold filigree saddles and gilded hoofs."
  },
  {
    "id": "white-seven-horses",
    "category": "abstract",
    "categoryLabel": "Vastu & Statement",
    "title": "Galloping White & Gold Seven-Horse Sculpture",
    "price": 3999,
    "originalPrice": 5299,
    "discount": "Save 25%",
    "badge": "Vastu Pick",
    "image": "../assets/macliva/product-10/img-1.webp",
    "material": "Glazed Porcelain Finish & Gold Wave Base",
    "dimensions": "14\" H × 17\" W × 6\" D",
    "weight": "2.60 kg (Solid Base)",
    "finish": "Pearl White with Flowing Gold Manes",
    "room": "Executive Credenza & Entryway Console",
    "description": "Dynamic seven-horse Vastu sculpture surging forward across a sculpted antique gold wave crest—symbolizing momentum and prosperity."
  },
  {
    "id": "pearl-deer-marble-tray",
    "category": "nordic",
    "categoryLabel": "Tabletop Accents",
    "title": "Pearl White & Gold Deer Pair on Marble Tray",
    "price": 4199,
    "originalPrice": 5599,
    "discount": "Save 25%",
    "badge": "Complete Set",
    "image": "../assets/macliva/product-11/img-1.webp",
    "material": "Glazed Porcelain & Beaded Gold Marble Tray",
    "dimensions": "Stag: 13\" H; Tray: 15\" × 8\" Oval",
    "weight": "2.50 kg (Complete Set)",
    "finish": "Glossy Pearl White with Embossed Gold Filigree",
    "room": "Dining Table Centerpiece & Foyer Console",
    "description": "Ornate white and gold filigree deer pair presented on a footed oval marble-effect tray with gold beaded trim."
  },
  {
    "id": "monochrome-cat-trio",
    "category": "nordic",
    "categoryLabel": "Tabletop Accents",
    "title": "Whimsical Monochrome Cat Family Trio",
    "price": 2299,
    "originalPrice": 2999,
    "discount": "Save 23%",
    "badge": "Gift Favorite",
    "image": "../assets/macliva/product-12/img-1.webp",
    "material": "Smooth Architectural Resin",
    "dimensions": "Tall: 10.5\" H; Kitten: 6\" H",
    "weight": "1.25 kg (Set of 3)",
    "finish": "Matte Black, Cocoa Brown & Cream Satin",
    "room": "Bedroom Dresser, Reading Shelf & Side Table",
    "description": "Playful three-cat family set with embossed swirl details and sculpted bow collar in soothing monochrome neutral tones."
  },
  {
    "id": "gloss-animal-trio",
    "category": "abstract",
    "categoryLabel": "Modern Abstract",
    "title": "Glossy Modernist Animal Trio (Red, White, Black)",
    "price": 2399,
    "originalPrice": 3199,
    "discount": "Save 25%",
    "badge": "Contemporary",
    "image": "../assets/macliva/product-13/img-1.webp",
    "material": "High-Gloss Lacquered Resin",
    "dimensions": "Tall: 11\" H; Small: 6.5\" H",
    "weight": "1.30 kg (Set of 3)",
    "finish": "Mirror-Gloss Crimson, Ivory & Onyx",
    "room": "Coffee Table, Wall Shelf & Home Studio",
    "description": "Sleek minimalist curved silhouettes in high-gloss crimson, pure white, and jet black bringing a crisp modern pop to shelves."
  },
  {
    "id": "black-gold-dhyana-buddha",
    "category": "spiritual",
    "categoryLabel": "Spiritual & Sacred",
    "title": "Matte Black & Ornate Gold-Robe Dhyana Buddha",
    "price": 3299,
    "originalPrice": 4399,
    "discount": "Save 25%",
    "badge": "Bestseller",
    "image": "../assets/macliva/product-14/img-1.webp",
    "material": "Cold-Cast Mineral Resin & Gold Filigree",
    "dimensions": "14\" H × 10\" W × 6.5\" D",
    "weight": "2.20 kg (Weighted Plinth)",
    "finish": "Velvet Matte Black with Raised Gold Scrollwork",
    "room": "Meditation Sanctuary & Foyer Console",
    "description": "Meditating Buddha finished in calm matte obsidian with intricate golden floral scrollwork and crystal-accented sash on a carved pedestal."
  },
  {
    "id": "emerald-rajasthani-bulls",
    "category": "tabletop",
    "categoryLabel": "Heritage Decor",
    "title": "Hand-Painted Emerald Rajasthani Bull Pair",
    "price": 2599,
    "originalPrice": 3499,
    "discount": "Save 26%",
    "badge": "Handcrafted",
    "image": "../assets/macliva/product-15/img-1.webp",
    "material": "Hand-Painted Craft Metal & Plinth Base",
    "dimensions": "Tall: 11\" H; Compact: 9.5\" H",
    "weight": "1.45 kg (Pair)",
    "finish": "Glossy Emerald Green with Folk Art Detailing",
    "room": "Living Console, Heritage Niche & Bookshelf",
    "description": "Vibrant hand-painted emerald bull pair featuring traditional Rajasthani floral beadwork, hanging bells, and antique gold square bases."
  },
  {
    "id": "crimson-elephant-pair",
    "category": "tabletop",
    "categoryLabel": "Heritage Decor",
    "title": "Hand-Painted Crimson & Emerald Elephant Pair",
    "price": 2699,
    "originalPrice": 3599,
    "discount": "Save 25%",
    "badge": "Festive Pick",
    "image": "../assets/macliva/product-16/img-1.webp",
    "material": "Hand-Painted Craft Metal & Gold Plinths",
    "dimensions": "Tall: 11\" H; Compact: 9\" H",
    "weight": "1.50 kg (Pair)",
    "finish": "Rich Crimson & Emerald Folk Motifs",
    "room": "Entryway Console & Dining Sideboard",
    "description": "Auspicious upward-trunk elephant duo hand-painted in festive crimson and emerald tones with embossed gold square pedestals."
  },
  {
    "id": "gilded-black-horses",
    "category": "abstract",
    "categoryLabel": "Vastu & Statement",
    "title": "Gilded Matte Black & Gold Seven-Horse Herd",
    "price": 4299,
    "originalPrice": 5699,
    "discount": "Save 25%",
    "badge": "Statement Piece",
    "image": "../assets/macliva/product-17/img-1.webp",
    "material": "Solid Structural Resin & Antique Gold Leaf",
    "dimensions": "14.5\" H × 18\" W × 6.5\" D",
    "weight": "2.85 kg (Heavyweight Base)",
    "finish": "Satin Charcoal Black with Gilded Wave Crest",
    "room": "Executive Credenza & Grand Living Console",
    "description": "Sculpted herd of seven satin-black horses with gilded manes charging over an ornate antique gold crest—a commanding centerpiece."
  },
  {
    "id": "black-gold-dog-trio",
    "category": "nordic",
    "categoryLabel": "Tabletop Accents",
    "title": "Playful Black & Gold Dog Family Trio",
    "price": 2399,
    "originalPrice": 3199,
    "discount": "Save 25%",
    "badge": "Gift Favorite",
    "image": "../assets/macliva/product-18/img-1.webp",
    "material": "Matte Structural Resin & Metallic Accents",
    "dimensions": "Tall: 10.5\" H; Pup: 6\" H",
    "weight": "1.35 kg (Set of 3)",
    "finish": "Satin Black with Gold Bowties & Heart Collar",
    "room": "Living Side Table, Bedroom & Study Shelf",
    "description": "Heartwarming three-dog family set in smooth satin black accented with brushed gold ears, paws, bowties, and a heart pendant."
  },
  {
    "id": "golden-umbrella-tea-lights",
    "category": "tabletop",
    "categoryLabel": "Festive & Lighting",
    "title": "Handcrafted Umbrella Figurine Tea-Light Pair",
    "price": 2499,
    "originalPrice": 3299,
    "discount": "Save 24%",
    "badge": "Tea-Light Holder",
    "image": "../assets/macliva/product-19/img-1.webp",
    "material": "Hand-Painted Craft Metal & Cutout Skirts",
    "dimensions": "13.5\" H × 5\" Base Diameter (Each)",
    "weight": "1.20 kg (Pair)",
    "finish": "Jewel-Tone Hand Painting & Antique Brass",
    "room": "Evening Sideboard, Balcony & Dining Table",
    "description": "Pair of folk-inspired golden figures beneath parasols with perforated cutout skirts designed to glow warmly with tea-light candles inside."
  },
  {
    "id": "black-blue-filigree-buddha",
    "category": "spiritual",
    "categoryLabel": "Spiritual & Sacred",
    "title": "Matte Black Buddha with Cobalt Blue Filigree",
    "price": 3299,
    "originalPrice": 4399,
    "discount": "Save 25%",
    "badge": "New Arrival",
    "image": "../assets/macliva/product-20/img-1.webp",
    "material": "Cold-Cast Mineral Resin & Hand Filigree",
    "dimensions": "14\" H × 10\" W × 6.5\" D",
    "weight": "2.20 kg (Weighted Plinth)",
    "finish": "Matte Obsidian with Cobalt Blue & Gold Scrollwork",
    "room": "Meditation Corner & Entrance Console",
    "description": "Serene Dhyana Buddha finished in smooth matte black with rich cobalt-blue filigree robes and beaded gold border detailing."
  },
  {
    "id": "rajasthani-musician-trio",
    "category": "tabletop",
    "categoryLabel": "Heritage Decor",
    "title": "Vibrant Rajasthani Folk Musician Trio",
    "price": 2899,
    "originalPrice": 3899,
    "discount": "Save 26%",
    "badge": "Handcrafted",
    "image": "../assets/macliva/product-21/img-1.webp",
    "material": "Hand-Painted Craft Metal & Weighted Bases",
    "dimensions": "14\" H × 4.5\" Base (Each)",
    "weight": "1.55 kg (Set of 3)",
    "finish": "Vibrant Emerald, Crimson & Purple Hand Paint",
    "room": "Living Room Sideboard & Open Bookshelf",
    "description": "Lively trio of handcrafted folk musicians with trumpet, dholak, and sitar finished in jewel-toned hand-painted metal."
  },
  {
    "id": "radha-krishna-peacock",
    "category": "spiritual",
    "categoryLabel": "Spiritual & Sacred",
    "title": "Antique Gold Radha Krishna with Peacock Arch",
    "price": 4499,
    "originalPrice": 5999,
    "discount": "Save 25%",
    "badge": "Masterpiece",
    "image": "../assets/macliva/product-22/img-1.webp",
    "material": "Antique Gold Cold-Cast Resin & Enamel",
    "dimensions": "15\" H × 12\" W × 5.5\" D",
    "weight": "2.45 kg (Solid Pedestal)",
    "finish": "Brushed Temple Gold with Crimson & Emerald Accents",
    "room": "Home Temple, Pooja Altar & Foyer Console",
    "description": "Intricately sculpted Radha Krishna figurine framed by twin peacocks and a fanned peacock-feather halo in warm antique gold."
  },
  {
    "id": "folk-elephant-wall-mask",
    "category": "tabletop",
    "categoryLabel": "Wall Art & Heritage",
    "title": "Hand-Painted Folk Elephant Wall Mask",
    "price": 2199,
    "originalPrice": 2899,
    "discount": "Save 24%",
    "badge": "Wall Decor",
    "image": "../assets/macliva/product-23/img-1.webp",
    "material": "Carved Wood & Hand-Painted Folk Enamel",
    "dimensions": "13\" H × 12.5\" W × 4.5\" D",
    "weight": "1.15 kg (Ready to Hang)",
    "finish": "Glossy Black, Crimson & Paisley Folk Motifs",
    "room": "Foyer Wall, Living Gallery Wall & Staircase",
    "description": "Expressive wall-mounted elephant mask hand-painted with traditional paisley, floral, and geometric dotwork for instant wall warmth."
  },
  {
    "id": "black-emerald-crystal-buddha",
    "category": "spiritual",
    "categoryLabel": "Spiritual & Sacred",
    "title": "Matte Black & Emerald Crystal-Inlaid Buddha",
    "price": 3399,
    "originalPrice": 4499,
    "discount": "Save 24%",
    "badge": "Collector's Choice",
    "image": "../assets/macliva/product-24/img-1.webp",
    "material": "Cold-Cast Mineral Resin & Crystal Inlay",
    "dimensions": "14\" H × 10\" W × 6.5\" D",
    "weight": "2.25 kg (Weighted Plinth)",
    "finish": "Matte Black with Emerald Filigree & Crystal Trim",
    "room": "Zen Sanctuary, Console & Calm Bedroom Corner",
    "description": "Meditating Buddha with deep emerald-green scrollwork robes highlighted by hand-set crystal borders and a gilded lotus base."
  },
  {
    "id": "all-gold-crystal-buddha",
    "category": "spiritual",
    "categoryLabel": "Spiritual & Sacred",
    "title": "All-Gold Crystal-Studded Dhyana Buddha",
    "price": 3599,
    "originalPrice": 4799,
    "discount": "Save 25%",
    "badge": "Bestseller",
    "image": "../assets/macliva/product-25/img-1.webp",
    "material": "Antique Gold Mineral Resin & Crystal Sash",
    "dimensions": "14\" H × 10\" W × 6.5\" D",
    "weight": "2.30 kg (Weighted Plinth)",
    "finish": "Lustrous Antique Gold with Crystal-Studded Sash",
    "room": "Home Temple, Marble Foyer & Living Sideboard",
    "description": "Radiant all-gold seated Buddha featuring finely embossed floral robes and a dazzling crystal-studded ceremonial sash."
  }
];

    // 2. SHOPPING BAG STATE (Persisted via localStorage)
const PRODUCT_GALLERIES = {
  "product-01": [
    {
      "label": "Studio Front",
      "src": "../assets/macliva/product-01/img-1.webp"
    },
    {
      "label": "45° Angle",
      "src": "../assets/macliva/product-01/img-2.webp"
    },
    {
      "label": "Detail Close-Up",
      "src": "../assets/macliva/product-01/img-3.webp"
    },
    {
      "label": "Daylight Styling",
      "src": "../assets/macliva/product-01/img-5.webp"
    },
    {
      "label": "Evening Ambience",
      "src": "../assets/macliva/product-01/img-6.webp"
    },
    {
      "label": "Foyer & Shelf",
      "src": "../assets/macliva/product-01/img-7.webp"
    },
    {
      "label": "Living Space",
      "src": "../assets/macliva/product-01/img-8.webp"
    }
  ],
  "product-02": [
    {
      "label": "Studio Front",
      "src": "../assets/macliva/product-02/img-1.webp"
    },
    {
      "label": "45° Angle",
      "src": "../assets/macliva/product-02/img-2.webp"
    },
    {
      "label": "Detail Close-Up",
      "src": "../assets/macliva/product-02/img-3.webp"
    },
    {
      "label": "Daylight Styling",
      "src": "../assets/macliva/product-02/img-5.webp"
    },
    {
      "label": "Evening Ambience",
      "src": "../assets/macliva/product-02/img-6.webp"
    },
    {
      "label": "Foyer & Shelf",
      "src": "../assets/macliva/product-02/img-7.webp"
    },
    {
      "label": "Living Space",
      "src": "../assets/macliva/product-02/img-8.webp"
    }
  ],
  "product-03": [
    {
      "label": "Studio Front",
      "src": "../assets/macliva/product-03/img-1.webp"
    },
    {
      "label": "45° Angle",
      "src": "../assets/macliva/product-03/img-2.webp"
    },
    {
      "label": "Detail Close-Up",
      "src": "../assets/macliva/product-03/img-3.webp"
    },
    {
      "label": "Daylight Styling",
      "src": "../assets/macliva/product-03/img-5.webp"
    },
    {
      "label": "Evening Ambience",
      "src": "../assets/macliva/product-03/img-6.webp"
    },
    {
      "label": "Foyer & Shelf",
      "src": "../assets/macliva/product-03/img-7.webp"
    },
    {
      "label": "Living Space",
      "src": "../assets/macliva/product-03/img-8.webp"
    }
  ],
  "product-04": [
    {
      "label": "Studio Front",
      "src": "../assets/macliva/product-04/img-1.webp"
    },
    {
      "label": "45° Angle",
      "src": "../assets/macliva/product-04/img-2.webp"
    },
    {
      "label": "Detail Close-Up",
      "src": "../assets/macliva/product-04/img-3.webp"
    },
    {
      "label": "Daylight Styling",
      "src": "../assets/macliva/product-04/img-5.webp"
    },
    {
      "label": "Evening Ambience",
      "src": "../assets/macliva/product-04/img-6.webp"
    },
    {
      "label": "Foyer & Shelf",
      "src": "../assets/macliva/product-04/img-7.webp"
    },
    {
      "label": "Living Space",
      "src": "../assets/macliva/product-04/img-8.webp"
    }
  ],
  "product-05": [
    {
      "label": "Studio Front",
      "src": "../assets/macliva/product-05/img-1.webp"
    },
    {
      "label": "45° Angle",
      "src": "../assets/macliva/product-05/img-2.webp"
    },
    {
      "label": "Detail Close-Up",
      "src": "../assets/macliva/product-05/img-3.webp"
    },
    {
      "label": "Daylight Styling",
      "src": "../assets/macliva/product-05/img-5.webp"
    },
    {
      "label": "Evening Ambience",
      "src": "../assets/macliva/product-05/img-6.webp"
    },
    {
      "label": "Foyer & Shelf",
      "src": "../assets/macliva/product-05/img-7.webp"
    },
    {
      "label": "Living Space",
      "src": "../assets/macliva/product-05/img-8.webp"
    }
  ],
  "product-06": [
    {
      "label": "Studio Front",
      "src": "../assets/macliva/product-06/img-1.webp"
    },
    {
      "label": "45° Angle",
      "src": "../assets/macliva/product-06/img-2.webp"
    },
    {
      "label": "Detail Close-Up",
      "src": "../assets/macliva/product-06/img-3.webp"
    },
    {
      "label": "Daylight Styling",
      "src": "../assets/macliva/product-06/img-5.webp"
    },
    {
      "label": "Evening Ambience",
      "src": "../assets/macliva/product-06/img-6.webp"
    },
    {
      "label": "Foyer & Shelf",
      "src": "../assets/macliva/product-06/img-7.webp"
    },
    {
      "label": "Living Space",
      "src": "../assets/macliva/product-06/img-8.webp"
    }
  ],
  "product-07": [
    {
      "label": "Studio Front",
      "src": "../assets/macliva/product-07/img-1.webp"
    },
    {
      "label": "45° Angle",
      "src": "../assets/macliva/product-07/img-2.webp"
    },
    {
      "label": "Detail Close-Up",
      "src": "../assets/macliva/product-07/img-3.webp"
    },
    {
      "label": "Daylight Styling",
      "src": "../assets/macliva/product-07/img-5.webp"
    },
    {
      "label": "Evening Ambience",
      "src": "../assets/macliva/product-07/img-6.webp"
    },
    {
      "label": "Foyer & Shelf",
      "src": "../assets/macliva/product-07/img-7.webp"
    },
    {
      "label": "Living Space",
      "src": "../assets/macliva/product-07/img-8.webp"
    }
  ],
  "product-08": [
    {
      "label": "Studio Front",
      "src": "../assets/macliva/product-08/img-1.webp"
    },
    {
      "label": "45° Angle",
      "src": "../assets/macliva/product-08/img-2.webp"
    },
    {
      "label": "Detail Close-Up",
      "src": "../assets/macliva/product-08/img-3.webp"
    },
    {
      "label": "Daylight Styling",
      "src": "../assets/macliva/product-08/img-5.webp"
    },
    {
      "label": "Evening Ambience",
      "src": "../assets/macliva/product-08/img-6.webp"
    },
    {
      "label": "Foyer & Shelf",
      "src": "../assets/macliva/product-08/img-7.webp"
    },
    {
      "label": "Living Space",
      "src": "../assets/macliva/product-08/img-8.webp"
    }
  ],
  "product-09": [
    {
      "label": "Studio Front",
      "src": "../assets/macliva/product-09/img-1.webp"
    },
    {
      "label": "45° Angle",
      "src": "../assets/macliva/product-09/img-2.webp"
    },
    {
      "label": "Detail Close-Up",
      "src": "../assets/macliva/product-09/img-3.webp"
    },
    {
      "label": "Daylight Styling",
      "src": "../assets/macliva/product-09/img-5.webp"
    },
    {
      "label": "Evening Ambience",
      "src": "../assets/macliva/product-09/img-6.webp"
    },
    {
      "label": "Foyer & Shelf",
      "src": "../assets/macliva/product-09/img-7.webp"
    },
    {
      "label": "Living Space",
      "src": "../assets/macliva/product-09/img-8.webp"
    }
  ],
  "product-10": [
    {
      "label": "Studio Front",
      "src": "../assets/macliva/product-10/img-1.webp"
    },
    {
      "label": "45° Angle",
      "src": "../assets/macliva/product-10/img-2.webp"
    },
    {
      "label": "Detail Close-Up",
      "src": "../assets/macliva/product-10/img-3.webp"
    },
    {
      "label": "Daylight Styling",
      "src": "../assets/macliva/product-10/img-5.webp"
    },
    {
      "label": "Evening Ambience",
      "src": "../assets/macliva/product-10/img-6.webp"
    },
    {
      "label": "Foyer & Shelf",
      "src": "../assets/macliva/product-10/img-7.webp"
    },
    {
      "label": "Living Space",
      "src": "../assets/macliva/product-10/img-8.webp"
    }
  ],
  "product-11": [
    {
      "label": "Studio Front",
      "src": "../assets/macliva/product-11/img-1.webp"
    },
    {
      "label": "45° Angle",
      "src": "../assets/macliva/product-11/img-2.webp"
    },
    {
      "label": "Detail Close-Up",
      "src": "../assets/macliva/product-11/img-3.webp"
    },
    {
      "label": "Daylight Styling",
      "src": "../assets/macliva/product-11/img-5.webp"
    },
    {
      "label": "Evening Ambience",
      "src": "../assets/macliva/product-11/img-6.webp"
    },
    {
      "label": "Foyer & Shelf",
      "src": "../assets/macliva/product-11/img-7.webp"
    },
    {
      "label": "Living Space",
      "src": "../assets/macliva/product-11/img-8.webp"
    }
  ],
  "product-12": [
    {
      "label": "Studio Front",
      "src": "../assets/macliva/product-12/img-1.webp"
    },
    {
      "label": "45° Angle",
      "src": "../assets/macliva/product-12/img-2.webp"
    },
    {
      "label": "Detail Close-Up",
      "src": "../assets/macliva/product-12/img-3.webp"
    },
    {
      "label": "Daylight Styling",
      "src": "../assets/macliva/product-12/img-5.webp"
    },
    {
      "label": "Evening Ambience",
      "src": "../assets/macliva/product-12/img-6.webp"
    },
    {
      "label": "Foyer & Shelf",
      "src": "../assets/macliva/product-12/img-7.webp"
    },
    {
      "label": "Living Space",
      "src": "../assets/macliva/product-12/img-8.webp"
    }
  ],
  "product-13": [
    {
      "label": "Studio Front",
      "src": "../assets/macliva/product-13/img-1.webp"
    },
    {
      "label": "45° Angle",
      "src": "../assets/macliva/product-13/img-2.webp"
    },
    {
      "label": "Detail Close-Up",
      "src": "../assets/macliva/product-13/img-3.webp"
    },
    {
      "label": "Daylight Styling",
      "src": "../assets/macliva/product-13/img-5.webp"
    },
    {
      "label": "Evening Ambience",
      "src": "../assets/macliva/product-13/img-6.webp"
    },
    {
      "label": "Foyer & Shelf",
      "src": "../assets/macliva/product-13/img-7.webp"
    },
    {
      "label": "Living Space",
      "src": "../assets/macliva/product-13/img-8.webp"
    }
  ],
  "product-14": [
    {
      "label": "Studio Front",
      "src": "../assets/macliva/product-14/img-1.webp"
    },
    {
      "label": "45° Angle",
      "src": "../assets/macliva/product-14/img-2.webp"
    },
    {
      "label": "Detail Close-Up",
      "src": "../assets/macliva/product-14/img-3.webp"
    },
    {
      "label": "Daylight Styling",
      "src": "../assets/macliva/product-14/img-5.webp"
    },
    {
      "label": "Evening Ambience",
      "src": "../assets/macliva/product-14/img-6.webp"
    },
    {
      "label": "Foyer & Shelf",
      "src": "../assets/macliva/product-14/img-7.webp"
    },
    {
      "label": "Living Space",
      "src": "../assets/macliva/product-14/img-8.webp"
    }
  ],
  "product-15": [
    {
      "label": "Studio Front",
      "src": "../assets/macliva/product-15/img-1.webp"
    },
    {
      "label": "45° Angle",
      "src": "../assets/macliva/product-15/img-2.webp"
    },
    {
      "label": "Detail Close-Up",
      "src": "../assets/macliva/product-15/img-3.webp"
    },
    {
      "label": "Daylight Styling",
      "src": "../assets/macliva/product-15/img-5.webp"
    },
    {
      "label": "Evening Ambience",
      "src": "../assets/macliva/product-15/img-6.webp"
    },
    {
      "label": "Foyer & Shelf",
      "src": "../assets/macliva/product-15/img-7.webp"
    },
    {
      "label": "Living Space",
      "src": "../assets/macliva/product-15/img-8.webp"
    }
  ],
  "product-16": [
    {
      "label": "Studio Front",
      "src": "../assets/macliva/product-16/img-1.webp"
    },
    {
      "label": "45° Angle",
      "src": "../assets/macliva/product-16/img-2.webp"
    },
    {
      "label": "Detail Close-Up",
      "src": "../assets/macliva/product-16/img-3.webp"
    },
    {
      "label": "Daylight Styling",
      "src": "../assets/macliva/product-16/img-5.webp"
    },
    {
      "label": "Evening Ambience",
      "src": "../assets/macliva/product-16/img-6.webp"
    },
    {
      "label": "Foyer & Shelf",
      "src": "../assets/macliva/product-16/img-7.webp"
    },
    {
      "label": "Living Space",
      "src": "../assets/macliva/product-16/img-8.webp"
    }
  ],
  "product-17": [
    {
      "label": "Studio Front",
      "src": "../assets/macliva/product-17/img-1.webp"
    },
    {
      "label": "45° Angle",
      "src": "../assets/macliva/product-17/img-2.webp"
    },
    {
      "label": "Detail Close-Up",
      "src": "../assets/macliva/product-17/img-3.webp"
    },
    {
      "label": "Daylight Styling",
      "src": "../assets/macliva/product-17/img-5.webp"
    },
    {
      "label": "Evening Ambience",
      "src": "../assets/macliva/product-17/img-6.webp"
    },
    {
      "label": "Foyer & Shelf",
      "src": "../assets/macliva/product-17/img-7.webp"
    },
    {
      "label": "Living Space",
      "src": "../assets/macliva/product-17/img-8.webp"
    }
  ],
  "product-18": [
    {
      "label": "Studio Front",
      "src": "../assets/macliva/product-18/img-1.webp"
    },
    {
      "label": "45° Angle",
      "src": "../assets/macliva/product-18/img-2.webp"
    },
    {
      "label": "Detail Close-Up",
      "src": "../assets/macliva/product-18/img-3.webp"
    },
    {
      "label": "Daylight Styling",
      "src": "../assets/macliva/product-18/img-5.webp"
    },
    {
      "label": "Evening Ambience",
      "src": "../assets/macliva/product-18/img-6.webp"
    },
    {
      "label": "Foyer & Shelf",
      "src": "../assets/macliva/product-18/img-7.webp"
    },
    {
      "label": "Living Space",
      "src": "../assets/macliva/product-18/img-8.webp"
    }
  ],
  "product-19": [
    {
      "label": "Studio Front",
      "src": "../assets/macliva/product-19/img-1.webp"
    },
    {
      "label": "45° Angle",
      "src": "../assets/macliva/product-19/img-2.webp"
    },
    {
      "label": "Detail Close-Up",
      "src": "../assets/macliva/product-19/img-3.webp"
    },
    {
      "label": "Daylight Styling",
      "src": "../assets/macliva/product-19/img-5.webp"
    },
    {
      "label": "Evening Ambience",
      "src": "../assets/macliva/product-19/img-6.webp"
    },
    {
      "label": "Foyer & Shelf",
      "src": "../assets/macliva/product-19/img-7.webp"
    },
    {
      "label": "Living Space",
      "src": "../assets/macliva/product-19/img-8.webp"
    }
  ],
  "product-20": [
    {
      "label": "Studio Front",
      "src": "../assets/macliva/product-20/img-1.webp"
    },
    {
      "label": "45° Angle",
      "src": "../assets/macliva/product-20/img-2.webp"
    },
    {
      "label": "Detail Close-Up",
      "src": "../assets/macliva/product-20/img-3.webp"
    },
    {
      "label": "Daylight Styling",
      "src": "../assets/macliva/product-20/img-5.webp"
    },
    {
      "label": "Evening Ambience",
      "src": "../assets/macliva/product-20/img-6.webp"
    },
    {
      "label": "Foyer & Shelf",
      "src": "../assets/macliva/product-20/img-7.webp"
    },
    {
      "label": "Living Space",
      "src": "../assets/macliva/product-20/img-8.webp"
    }
  ],
  "product-21": [
    {
      "label": "Studio Front",
      "src": "../assets/macliva/product-21/img-1.webp"
    },
    {
      "label": "45° Angle",
      "src": "../assets/macliva/product-21/img-2.webp"
    },
    {
      "label": "Detail Close-Up",
      "src": "../assets/macliva/product-21/img-3.webp"
    },
    {
      "label": "Daylight Styling",
      "src": "../assets/macliva/product-21/img-5.webp"
    },
    {
      "label": "Evening Ambience",
      "src": "../assets/macliva/product-21/img-6.webp"
    },
    {
      "label": "Foyer & Shelf",
      "src": "../assets/macliva/product-21/img-7.webp"
    },
    {
      "label": "Living Space",
      "src": "../assets/macliva/product-21/img-8.webp"
    }
  ],
  "product-22": [
    {
      "label": "Studio Front",
      "src": "../assets/macliva/product-22/img-1.webp"
    },
    {
      "label": "45° Angle",
      "src": "../assets/macliva/product-22/img-2.webp"
    },
    {
      "label": "Detail Close-Up",
      "src": "../assets/macliva/product-22/img-3.webp"
    },
    {
      "label": "Daylight Styling",
      "src": "../assets/macliva/product-22/img-5.webp"
    },
    {
      "label": "Evening Ambience",
      "src": "../assets/macliva/product-22/img-6.webp"
    },
    {
      "label": "Foyer & Shelf",
      "src": "../assets/macliva/product-22/img-7.webp"
    },
    {
      "label": "Living Space",
      "src": "../assets/macliva/product-22/img-8.webp"
    }
  ],
  "product-23": [
    {
      "label": "Studio Front",
      "src": "../assets/macliva/product-23/img-1.webp"
    },
    {
      "label": "45° Angle",
      "src": "../assets/macliva/product-23/img-2.webp"
    },
    {
      "label": "Detail Close-Up",
      "src": "../assets/macliva/product-23/img-3.webp"
    },
    {
      "label": "Daylight Styling",
      "src": "../assets/macliva/product-23/img-5.webp"
    },
    {
      "label": "Evening Ambience",
      "src": "../assets/macliva/product-23/img-6.webp"
    },
    {
      "label": "Foyer & Shelf",
      "src": "../assets/macliva/product-23/img-7.webp"
    },
    {
      "label": "Living Space",
      "src": "../assets/macliva/product-23/img-8.webp"
    }
  ],
  "product-24": [
    {
      "label": "Studio Front",
      "src": "../assets/macliva/product-24/img-1.webp"
    },
    {
      "label": "45° Angle",
      "src": "../assets/macliva/product-24/img-2.webp"
    },
    {
      "label": "Detail Close-Up",
      "src": "../assets/macliva/product-24/img-3.webp"
    },
    {
      "label": "Daylight Styling",
      "src": "../assets/macliva/product-24/img-5.webp"
    },
    {
      "label": "Evening Ambience",
      "src": "../assets/macliva/product-24/img-6.webp"
    },
    {
      "label": "Foyer & Shelf",
      "src": "../assets/macliva/product-24/img-7.webp"
    },
    {
      "label": "Living Space",
      "src": "../assets/macliva/product-24/img-8.webp"
    }
  ],
  "product-25": [
    {
      "label": "Studio Front",
      "src": "../assets/macliva/product-25/img-1.webp"
    },
    {
      "label": "45° Angle",
      "src": "../assets/macliva/product-25/img-2.webp"
    },
    {
      "label": "Detail Close-Up",
      "src": "../assets/macliva/product-25/img-3.webp"
    },
    {
      "label": "Daylight Styling",
      "src": "../assets/macliva/product-25/img-5.webp"
    },
    {
      "label": "Evening Ambience",
      "src": "../assets/macliva/product-25/img-6.webp"
    },
    {
      "label": "Foyer & Shelf",
      "src": "../assets/macliva/product-25/img-7.webp"
    },
    {
      "label": "Living Space",
      "src": "../assets/macliva/product-25/img-8.webp"
    }
  ]
};

    
const HERO_SLIDES = [
      {
        eyebrow: 'MACLIVA HOME DECOR',
        title: 'Inspired living.<br>Everyday.',
        subtitle: 'Beautiful, useful, and thoughtfully selected home decor crafted to make everyday spaces feel warm, calm, and contemporary.',
        bg: '../assets/macliva/Hero Slide 1 — Widescreen Editorial Banner Golden Buddha Still Life with Lotus Lantern.png',
        bgMobile: '../assets/macliva/Mobile Hero Slide 1 — Bodhi Tree Buddha Golden Buddha with Tree of Life Halo.png',
        productId: 'bodhi-buddha',
        thumb: '../assets/macliva/product-01/img-1.webp',
        name: 'Bodhi Tree Buddha',
        price: '₹2,799 • 14" Console'
      },
      {
        eyebrow: 'SCULPTURAL PRESENCE',
        title: 'Make room for<br>a calmer corner.',
        subtitle: 'Solid cold-cast silhouettes finished with hand-applied bronze and metallic gold accents.',
        bg: '../assets/macliva/Hero Slide 2 — Widescreen Editorial Banner Modern Olive Wall Sculptural Display.png',
        bgMobile: '../assets/macliva/Mobile Hero Slide 2 — Dancing Couple Sculpture Sculptural Dance in Sage Interiors.png',
        productId: 'dancing-couple',
        thumb: '../assets/macliva/product-03/img-1.webp',
        name: 'Dancing Couple Sculpture',
        price: '₹3,199 • 15" Living'
      },
      {
        eyebrow: 'SACRED SERENITY',
        title: 'Crafted to anchor<br>quiet spaces.',
        subtitle: 'Heavyweight tabletop accents packed in precision-molded foam gift boxes for safe India-wide delivery.',
        bg: '../assets/macliva/Hero Slide 3 — Widescreen Editorial Banner Ornate Buddha Shrine in Warm Sunlight.png',
        bgMobile: '../assets/macliva/Mobile Hero Slide 3 — Crescent Moon Buddha Ornate Buddha in a Crescent Halo.png',
        productId: 'crescent-buddha',
        thumb: '../assets/macliva/product-02/img-1.webp',
        name: 'Crescent Moon Buddha',
        price: '₹2,499 • 11" Alcove'
      }
    ];
const ROOM_DATA = {
      living: {
        title: 'Living Room Console & Foyer',
        desc: 'Entryway and living consoles set the tone for your home. Clean, balanced silhouettes add warmth without crowding your everyday space.',
        recommended: 'Reindeer Duo',
        productId: 'nordic-reindeer',
        img: '../assets/macliva/Living Room Console Elegant Gold-Accented Reindeer Console Display.png',
        specs: [
          'Ideal Console Depth: 12" to 16"',
          'Placement Tip: Style on marble or wood consoles with warm ambient lighting',
          'Pairs Well With: Neutral trays, books, and soft linen textures'
        ]
      },
      pooja: {
        title: 'Meditation & Calm Corner',
        desc: 'Create a peaceful daily sanctuary with grounded finishes and serene forms that glow warmly beside natural light or evening diyas.',
        recommended: 'Bodhi Buddha',
        productId: 'bodhi-buddha',
        img: '../assets/macliva/Meditation Space Golden Buddha Meditation Altar.png',
        specs: [
          'Steady Weighted Base: Sits securely on wooden altars and shelves',
          'Warm Lighting: Brushed antique gold reflects soft morning and diya light',
          'Easy Care: Simply wipe gently with a dry soft cloth'
        ]
      },
      bar: {
        title: 'Dining Sideboard & Hosting Corner',
        desc: 'Dining tables and sideboards shine with thoughtful pieces that feel both functional and welcoming when hosting friends and family.',
        recommended: 'Lady Wine Holder',
        productId: 'wine-holder',
        img: '../assets/macliva/Dining Sideboard Art Deco Lady Wine Bar Display.png',
        specs: [
          'Bottle Fit: Holds standard 750ml bottles securely with balanced support',
          'Table Safe: Smooth padded base helps protect wood and stone surfaces',
          'Conversation Piece: Blends everyday hosting utility with modern elegance'
        ]
      },
      desk: {
        title: 'Study & Everyday Workspace',
        desc: 'A tidy desk feels even better with compact, tactile accents that bring calm focus and personality to your daily routine.',
        recommended: 'Golden Owl',
        productId: 'golden-owl',
        img: '../assets/macliva/Study Desk Golden Owl Study Desk vignette.png',
        specs: [
          'Compact Size: 9" height fits neatly beside laptops and notebooks',
          'Rich Texture: Hand-dotted golden finish catches natural daylight',
          'Thoughtful Gifting: Ideal for housewarmings, study desks, and offices'
        ]
      }
    };
const POLICY_DATA = {
      shipping: {
        title: 'Shipping & Delivery Information',
        content: `
          <h4 style="font-size: 16px; margin-bottom: 8px; color: var(--charcoal);">Pan-India Delivery Timelines</h4>
          <p>Every MACLIVA order is carefully packed in protective double-walled transit boxes with precision foam cushioning and dispatched within <strong>24 to 48 hours</strong>.</p>
          <div style="background: var(--cream); padding: 14px; border-radius: var(--radius-sm); margin: 14px 0; border-left: 3px solid var(--primary);">
            <strong>Delivery Timeline:</strong>
            <ul style="margin: 6px 0 0 18px; padding: 0;">
              <li><strong>All Across India:</strong> Delivered within <strong>3 to 5 days</strong> from dispatch.</li>
              <li><strong>Shipping Charges:</strong> <strong>100% Free Pan-India Delivery</strong> &mdash; no minimum order value.</li>
            </ul>
          </div>
          <h4 style="font-size: 16px; margin: 16px 0 8px; color: var(--charcoal);">Zero Shipping Charges</h4>
          <p>We provide <strong>100% Free Insured Shipping</strong> on all prepaid and online orders across all serviceable pincodes in India.</p>
          <h4 style="font-size: 16px; margin: 16px 0 8px; color: var(--charcoal);">Live SMS &amp; WhatsApp Tracking</h4>
          <p>As soon as your shipment is dispatched, you receive a direct airway bill (AWB) tracking link via SMS and WhatsApp to monitor your package in real-time.</p>
        `
      },
      returns: {
        title: 'Returns, Replacements & Refunds Policy',
        content: `
          <h4 style="font-size: 16px; margin-bottom: 8px; color: var(--charcoal);">7-Day Hassle-Free Doorstep Replacement Guarantee</h4>
          <p>We stand firmly behind the craftsmanship and transit safety of every piece. Because our products are heavy, solid cold-cast creations, we offer a dedicated <strong>7-Day Free Replacement Guarantee</strong> for any item that arrives damaged or defective in transit.</p>
          <div style="background: var(--cream); padding: 14px; border-radius: var(--radius-sm); margin: 14px 0; border-left: 3px solid var(--gold);">
            <strong>Simple 2-Step Claim Process:</strong>
            <ol style="margin: 6px 0 0 18px; padding: 0;">
              <li>Take a quick photo or short unboxing video of the parcel and damage.</li>
              <li>Send it directly to our WhatsApp Concierge at <strong>+91 86608 19023</strong> or email <strong>care@macliva.com</strong> within 7 days of delivery.</li>
            </ol>
          </div>
          <p>Our concierge will dispatch an expedited fresh replacement at zero additional cost or issue a 100% refund to your original payment method.</p>
        `
      },
      faqs: {
        title: 'Frequently Asked Questions (FAQs)',
        content: `
          <div class="faq-item">
            <div class="faq-q" onclick="toggleFaq(this)">
              <span>Are MACLIVA sculptures solid or hollow?</span>
              <span>+</span>
            </div>
            <div class="faq-a" style="display: block;">
              Every MACLIVA sculpture is cast using solid high-density architectural polyresin and cold-cast brass composites (1.5 kg to 2.8 kg). They provide authentic physical gravitas, solid balance on tabletop surfaces, and will never feel like lightweight plastic replicas.
            </div>
          </div>
          <div class="faq-item">
            <div class="faq-q" onclick="toggleFaq(this)">
              <span>How are fragile products protected during shipping?</span>
              <span>+</span>
            </div>
            <div class="faq-a" style="display: none;">
              We use protective double-walled transit packaging lined with precision-fitted foam cushioning so every piece arrives safely.
            </div>
          </div>
          <div class="faq-item">
            <div class="faq-q" onclick="toggleFaq(this)">
              <span>What upcoming categories are launching next?</span>
              <span>+</span>
            </div>
            <div class="faq-a" style="display: none;">
              As outlined in MACLIVA's roadmap, we are expanding into Home Utilities, Kitchen &amp; Bathroom organizers, Car Care detailing accents, Health &amp; Wellness aromatherapy, and Lifestyle essentials.
            </div>
          </div>
          <div class="faq-item">
            <div class="faq-q" onclick="toggleFaq(this)">
              <span>How do I maintain and clean my pieces?</span>
              <span>+</span>
            </div>
            <div class="faq-a" style="display: none;">
              Simply wipe gently with a soft dry microfiber cloth. Do not use abrasive scouring pads or harsh alcohol-based chemical solvents to preserve the hand-applied patina and gilt leafing.
            </div>
          </div>
        `
      },
      privacy: {
        title: 'Privacy Policy & Customer Trust',
        content: `
          <h4 style="font-size: 16px; margin-bottom: 8px; color: var(--charcoal);">Data Protection &amp; Confidentiality</h4>
          <p>MACLIVA HOME DECOR LLP respects your privacy. We collect only essential information (Name, WhatsApp/Phone, Delivery Address) necessary to process orders, verify addresses, and ensure reliable courier delivery.</p>
          <ul style="margin: 8px 0 14px 18px; padding: 0;">
            <li>We do not sell, rent, or trade your contact details with external third-party advertisers.</li>
            <li>All transaction data is transmitted over secure 256-bit SSL encrypted channels.</li>
            <li>You may request complete erasure of your contact records at any time by messaging care@macliva.com.</li>
          </ul>
        `
      },
      terms: {
        title: 'Terms & Conditions',
        content: `
          <h4 style="font-size: 16px; margin-bottom: 8px; color: var(--charcoal);">Operational Terms</h4>
          <p>By accessing or purchasing from MACLIVA HOME DECOR LLP, you agree to our standard customer terms. All prices are listed in Indian Rupees (₹ INR) inclusive of applicable Goods and Services Tax (GST).</p>
          <p style="margin-top: 8px;">Product images are captured under professional studio lighting. Slight natural variations in hand-burnished patination are the hallmark of authentic artisanal casting.</p>
        `
      }
    };

function getProductAngles(p) {
  const m = p.image && p.image.match(/product-\d+/);
  const folderKey = m ? m[0] : null;
  if (folderKey && PRODUCT_GALLERIES[folderKey]) {
    return PRODUCT_GALLERIES[folderKey].map((item, idx) => ({
      name: (idx + 1) + '. ' + item.label,
      img: item.src
    }));
  }
  return [{ name: '1. Studio Front', img: p.image }];
}
