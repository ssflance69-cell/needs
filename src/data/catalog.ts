export interface CatalogItem {
  code: string;
  id: string;
  name: string;
  tagline: string;
  category: 'Railings' | 'Windows' | 'Gates & Canopy' | 'Interiors & Civil' | 'SS 304 Materials';
  image: string;
  specs: string[];
  highlights: string[];
  idealFor: string;
  href: string;
}

export interface CatalogSpread {
  spreadNumber: string;
  anchorId: string;
  sectionLabel: string;
  title: string;
  subtitle: string;
  items: CatalogItem[];
}

export interface FinishSwatch {
  name: string;
  subtitle: string;
  swatchStyle: string;
  group: 'PVD & Metal Finishes' | 'Architectural Glass' | 'Window Frame Finishes';
}

export const catalogSpreads: CatalogSpread[] = [
  {
    spreadNumber: '03',
    anchorId: 'railings',
    sectionLabel: 'Section 01 • Architectural Railings',
    title: 'Luxury PVD & Frameless Glass Balustrades',
    subtitle: 'Signature interior & sea-facing balustrade systems engineered with marine-grade SS 316 and toughened laminated safety glass.',
    items: [
      {
        code: 'NG-RL-01',
        id: 'pvd-railing',
        name: 'PVD Coated Railing',
        tagline: 'Vacuum Titanium Gold, Champagne, Rose Gold & Matte Black SS',
        category: 'Railings',
        image: '/images/services/pvd-railing.webp',
        specs: ['SS 304 / SS 316 Base', 'Vacuum Titanium PVD', '12mm Clear / Fluted Glass'],
        highlights: [
          'Molecularly bonded PVD finish—10× harder than paint or electroplating',
          'Zero peeling, tarnishing, or coastal humidity dulling',
          'Mirror, Satin Hairline & Matte textures for floating marble staircases',
        ],
        idealFor: 'Duplex staircases, double-height mezzanines, luxury villas & showrooms',
        href: '/services/railings/#pvd-railing',
      },
      {
        code: 'NG-RL-02',
        id: 'glass-railing',
        name: 'Frameless Glass Railing',
        tagline: 'Spigot & Concealed Base-Channel Panoramic Safety Glass',
        category: 'Railings',
        image: '/images/services/glass-railing.webp',
        specs: ['12mm–17.52mm Toughened / PVB', 'SS 316 Marine Spigots', 'AIS & Saint-Gobain'],
        highlights: [
          '100% unobstructed Arabian Sea, garden & skyline views',
          'Concealed aluminium base-shoe or heavy cast SS 316 floor spigots',
          'SentryGlas / PVB laminated options stay intact even under extreme impact',
        ],
        idealFor: 'Sea-facing balconies, penthouses, pool perimeters & floating stairs',
        href: '/services/railings/#glass-railing',
      },
    ],
  },
  {
    spreadNumber: '04',
    anchorId: 'railings-metal',
    sectionLabel: 'Section 01 • Architectural Railings',
    title: 'Marine-Grade Steel & Extruded Aluminium',
    subtitle: 'Precision TIG-welded stainless steel and 100% rustproof modular aluminium systems built for coastal Karnataka.',
    items: [
      {
        code: 'NG-RL-03',
        id: 'steel-railing',
        name: 'SS 304 & SS 316 Steel Railing',
        tagline: 'Argon TIG-Welded Marine Stainless Steel Balustrades',
        category: 'Railings',
        image: '/images/services/steel-railing.webp',
        specs: ['Certified SS 304 / SS 316', '1.5mm–3.0mm Wall', 'Mirror / Satin Finish'],
        highlights: [
          'Seamless invisible weld-seam grinding and coastal anti-pitting passivation',
          'Available with round, square, or slotted glass-cap top handrails',
          'High tensile impact strength with virtually zero upkeep',
        ],
        idealFor: 'Coastal apartments, duplex staircases, ramps & commercial complexes',
        href: '/services/railings/#steel-railing',
      },
      {
        code: 'NG-RL-04',
        id: 'aluminium-railing',
        name: 'Extruded Aluminium Railing',
        tagline: 'Lightweight Modular & 100% Corrosion-Proof Alloy 6063-T6',
        category: 'Railings',
        image: '/images/services/aluminium-railing.webp',
        specs: ['Alloy 6063-T6', '25-Micron Anodized', 'Weld-Free Modular'],
        highlights: [
          '100% immune to saltwater rust—ideal for beachfront properties',
          'Lightweight profile reduces dead-load on cantilevered balconies',
          'Fast modular installation with zero on-site welding sparks or fumes',
        ],
        idealFor: 'High-rise balconies, coastal resorts, guest houses & terraces',
        href: '/services/railings/#aluminium-railing',
      },
    ],
  },
  {
    spreadNumber: '05',
    anchorId: 'railings-classic',
    sectionLabel: 'Section 01 • Architectural Railings',
    title: 'Hardwood Hybrid & Heavy-Duty GI Systems',
    subtitle: 'Tactile seasoned teak craftsmanship paired with stainless steel, alongside ultra-rigid galvanized iron security balustrades.',
    items: [
      {
        code: 'NG-RL-05',
        id: 'wood-railing',
        name: 'Teak Wood & Glass Hybrid Railing',
        tagline: 'Seasoned Hardwood Handrails with SS & Glass Infills',
        category: 'Railings',
        image: '/images/services/wood-railing.webp',
        specs: ['Seasoned Teak / Hardwood', 'Multi-Coat PU Sealer', 'SS / Glass Infill'],
        highlights: [
          'Warm ergonomic natural timber grip sealed against coastal humidity',
          'Pairs organically with modern stainless steel posts or frosted glass',
          'Timeless richness for both luxury modern villas & heritage bungalows',
        ],
        idealFor: 'Villa internal stairways, entrance lobbies & upper-level landings',
        href: '/services/railings/#wood-railing',
      },
      {
        code: 'NG-RL-06',
        id: 'gi-railing',
        name: 'Galvanized Iron (GI) Railing',
        tagline: 'Hot-Dip Zinc-Coated Balustrades with 70+ Micron Powder Coat',
        category: 'Railings',
        image: '/images/services/gi-railing.webp',
        specs: ['Hot-Dip GI Sections', 'Zinc Phosphate Primer', '70+ Micron RAL Coat'],
        highlights: [
          'Maximum structural rigidity and impact resistance for perimeters',
          'Multi-stage zinc protection prevents red rust in heavy monsoons',
          'Economical lifecycle cost with custom geometric or minimalist patterns',
        ],
        idealFor: 'Terrace parapets, compound boundary walls & industrial catwalks',
        href: '/services/railings/#gi-railing',
      },
    ],
  },
  {
    spreadNumber: '06',
    anchorId: 'windows',
    sectionLabel: 'Section 02 • Window & Security Systems',
    title: 'uPVC & 2-Track Sliding Window Systems',
    subtitle: 'Weather-tight, acoustic coastal window systems engineered for 3,500mm Mangaluru monsoon rain and zero salt corrosion.',
    items: [
      {
        code: 'NG-WN-01',
        id: 'upvc-window',
        name: 'uPVC Window Systems',
        tagline: 'Fusion-Welded Multi-Chamber Casement, Fixed & Tilt-Turn',
        category: 'Windows',
        image: '/images/services/upvc-window.webp?v=2',
        specs: ['UV-Stabilized uPVC', 'GI Steel Core', '45° Fusion Welded', '38 dB Acoustic'],
        highlights: [
          '100% immune to salt-air corrosion, termites, swelling & repainting',
          'Heat-fusion welded corners + double EPDM gaskets stop driving rain',
          'Multi-chamber insulation significantly reduces AC cooling loads',
        ],
        idealFor: 'Sea-facing villas, AC bedrooms, study rooms & hospitals',
        href: '/services/windows/#upvc-window',
      },
      {
        code: 'NG-WN-02',
        id: 'two-track-window',
        name: '2-Track Sliding Windows',
        tagline: 'Space-Saving Twin-Rail Horizontal Glide (uPVC & Aluminium)',
        category: 'Windows',
        image: '/images/services/two-track-window.webp?v=2',
        specs: ['2-Track Twin Rail', 'uPVC / 6063-T6 Alu', '5mm–12mm Glass', 'Silent Rollers'],
        highlights: [
          'Zero swing clearance—clears interior drapes & exterior safety grills',
          'Stepped sloped outer track drains heavy coastal rain outward',
          'Interlocking wind-stop center mullion with flush multipoint locks',
        ],
        idealFor: 'Apartment bedrooms, kitchens, compact living rooms & offices',
        href: '/services/windows/#two-track-window',
      },
    ],
  },
  {
    spreadNumber: '07',
    anchorId: 'windows-sliding',
    sectionLabel: 'Section 02 • Window & Security Systems',
    title: '3-Track + SS Mesh & Architectural Aluminium',
    subtitle: 'Maximum tropical coastal airflow with rustproof stainless steel insect protection and ultra-slim architectural sightlines.',
    items: [
      {
        code: 'NG-WN-03',
        id: 'three-track-window',
        name: '3-Track Sliding Windows (with SS Mesh)',
        tagline: 'Dual Glass Shutters + Dedicated 3rd-Track SS 304 Mosquito Mesh',
        category: 'Windows',
        image: '/images/services/three-track-window.webp?v=2',
        specs: ['3-Track Triple Rail', 'SS 304 Black Mesh', 'uPVC / Aluminium', '66% Airflow'],
        highlights: [
          'Dedicated 3rd inner rail houses a rustproof SS 304 fine mosquito mesh',
          'Dark high-visibility mesh preserves clear sea & garden views',
          'Enjoy 24/7 bug-free coastal cross-ventilation without sagging nets',
        ],
        idealFor: 'Living room balcony sliders, master bedrooms & garden villas',
        href: '/services/windows/#three-track-window',
      },
      {
        code: 'NG-WN-04',
        id: 'aluminium-window',
        name: 'Aluminium Window Systems',
        tagline: 'Slim-Line 6063-T6 Multi-Track Sliding, Casement & Acoustic',
        category: 'Windows',
        image: '/images/services/aluminium-window.webp',
        specs: ['Alloy 6063-T6', '2 / 3 / 4 Track', 'Acoustic EPDM Seals', 'Anodized / Powder'],
        highlights: [
          'Ultra-narrow sightlines maximize daylight and wide panoramic vistas',
          '100% rustproof anodized or architectural powder-coated finish',
          'Heavy-load nylon/brass rollers for whisper-quiet wide-span gliding',
        ],
        idealFor: 'Modern high-rise apartments, penthouses & corporate spaces',
        href: '/services/windows/#aluminium-window',
      },
    ],
  },
  {
    spreadNumber: '08',
    anchorId: 'windows-security',
    sectionLabel: 'Section 02 • Window & Security Systems',
    title: 'High-Security Steel & Coastal GI Windows',
    subtitle: 'Architectural-grade minimalist security grills and hot-dip galvanized window frames engineered for decades of protection.',
    items: [
      {
        code: 'NG-WN-05',
        id: 'steel-window',
        name: 'Steel Windows & Security Grills',
        tagline: 'Minimalist Solid-Bar Welded Frames & Custom Box Reveals',
        category: 'Windows',
        image: '/images/services/steel-window.webp?v=2',
        specs: ['Heavy MS Hollow Sections', '12mm / 16mm Solid Bars', 'Epoxy Zinc Primer'],
        highlights: [
          'Maximum burglary resistance anchored directly into concrete lintels',
          'Clean contemporary asymmetric linear or bespoke laser-cut patterns',
          'Flush-ground invisible welds with multi-coat anti-corrosive priming',
        ],
        idealFor: 'Ground-floor villas, luxury security facades & industrial spaces',
        href: '/services/windows/#steel-window',
      },
      {
        code: 'NG-WN-06',
        id: 'gi-window',
        name: 'GI Window Systems (Galvanized Iron)',
        tagline: 'Zinc-Passivated Multi-Bay Casement & Fixed Coastal Profiles',
        category: 'Windows',
        image: '/images/services/gi-window.webp?v=2',
        specs: ['Hot-Dip GI Profile', 'Chromate Passivated', '80-Micron Powder Coat'],
        highlights: [
          'Continuous hot-dip galvanized sections built for severe monsoons',
          'Multi-chamber hollow rigidity resists wind-load & thermal warping',
          '80-micron UV-stabilized powder coat in Metallic Bronze, Grey or RAL',
        ],
        idealFor: 'Coastal homes, boutique commercial elevations, schools & clinics',
        href: '/services/windows/#gi-window',
      },
    ],
  },
  {
    spreadNumber: '09',
    anchorId: 'gates-canopy',
    sectionLabel: 'Section 03 • Entrances & Architectural Canopies',
    title: 'Entrance Gates & Structural Glass Canopies',
    subtitle: 'Statement residential and commercial arrival architecture engineered for coastal wind loads and automated convenience.',
    items: [
      {
        code: 'NG-GC-01',
        id: 'gates',
        name: 'SS & GI Architectural Entrance Gates',
        tagline: 'Motorized Sliding & Swing Compound Gates with CNC Louvers',
        category: 'Gates & Canopy',
        image: '/images/services/gates.webp',
        specs: ['SS 304/316 + Hot-Dip GI', 'Motorized Remote Track', 'CNC Louvers / Wood-Look'],
        highlights: [
          'Heavy structural GI box framing clad with SS 304 slats or WPC wood',
          'Optional remote-controlled sliding automation with safety sensors',
          'Monsoon-proof primers and sealed bearing tracks for silent glide',
        ],
        idealFor: 'Luxury villa compounds, gated communities & commercial entries',
        href: '/services/gates/',
      },
      {
        code: 'NG-GC-02',
        id: 'glass-canopy',
        name: 'Laminated Architectural Glass Canopy',
        tagline: 'Cantilevered Steel & Cast SS 316 Spider-Glazed Shields',
        category: 'Gates & Canopy',
        image: '/images/services/glass-canopy.webp',
        specs: ['13.52mm / 17.52mm PVB', 'SS 316 Spider Fittings', 'Cyclonic Wind Tested'],
        highlights: [
          'Protects porticos & entrances from driving rain while keeping daylight',
          'Suspended via cast SS 316 spider rotules and tension tie-rods',
          'Available in Clear, Solar-Control Tinted Bronze, or Frosted glass',
        ],
        idealFor: 'Villa porticos, commercial entrances, hotel drop-offs & walkways',
        href: '/services/glass-canopy/',
      },
    ],
  },
  {
    spreadNumber: '10',
    anchorId: 'interiors-civil',
    sectionLabel: 'Section 04 • Interiors & Structural Construction',
    title: 'Bespoke Metal Interiors & Turnkey Construction',
    subtitle: 'Precision laser-profiled interior partitions and heavy structural steel elevations delivered turnkey across coastal Karnataka.',
    items: [
      {
        code: 'NG-IC-01',
        id: 'interior-work',
        name: 'Interior Metal Partitions & Dividers',
        tagline: 'Fluted Glass Screens, PVD Brass Frames & Feature Staircases',
        category: 'Interiors & Civil',
        image: '/images/services/interior-work.webp',
        specs: ['Fluted / Reeded Glass', 'PVD Gold / Matte Black', 'Acoustic Seals'],
        highlights: [
          'Slim laser-profiled metal grid dividers for modern open-plan homes',
          'Fluted, ribbed, or clear toughened glass balancing privacy & light',
          'Custom foyer screens, pooja partitions, and luxury stair remodels',
        ],
        idealFor: 'Living-dining dividers, executive offices, salons & luxury homes',
        href: '/services/interior-work/',
      },
      {
        code: 'NG-IC-02',
        id: 'construction',
        name: 'Turnkey Structural & Glazing Construction',
        tagline: 'Commercial Curtain Walls, Structural Steel & Civil Works',
        category: 'Interiors & Civil',
        image: '/images/services/construction.webp',
        specs: ['IS Safety Compliant', 'Heavy Structural Steel', 'Spider Curtain Walls'],
        highlights: [
          'End-to-end structural steel framing, decking & commercial facades',
          'Point-supported spider glazing and custom building elevation frames',
          'Strict milestone execution backed by 15+ years engineering mastery',
        ],
        idealFor: 'Commercial showrooms, retail buildings, mezzanine floors & villas',
        href: '/services/construction/',
      },
    ],
  },
];

export const ss304SalesItems: CatalogItem[] = [
  {
    code: 'NG-SS-01',
    id: 'round-pipes',
    name: 'SS 304 Round Pipes',
    tagline: 'OD 16mm to 63.5mm • Wall 1.2mm–2.0mm • 6m Lengths',
    category: 'SS 304 Materials',
    image: '/images/sales/ss-round-pipes.webp',
    specs: ['600# Mirror Polish', '320# Satin Hairline'],
    highlights: ['Uniform outer diameter for exact elbow & sleeve fitment'],
    idealFor: 'Top handrails, stair rails & horizontal infill bars',
    href: '/sales/#round-pipes',
  },
  {
    code: 'NG-SS-02',
    id: 'square-pipes',
    name: 'SS 304 Square & Box Pipes',
    tagline: '12×12mm to 80×40mm • Wall 1.2mm–2.5mm • 6m Lengths',
    category: 'SS 304 Materials',
    image: '/images/sales/ss-square-pipes.webp',
    specs: ['SHS & RHS Profiles', 'Crisp 90° Edges'],
    highlights: ['High torsional stiffness for vibration-free balustrade posts'],
    idealFor: 'Vertical railing posts, louvers & modern gate frames',
    href: '/sales/#square-pipes',
  },
  {
    code: 'NG-SS-03',
    id: 'slotted-pipes',
    name: 'SS 304 Slotted Handrail Pipes',
    tagline: 'Round 42.4/50.8mm & Square 40/60mm • Fits 10–17.52mm Glass',
    category: 'SS 304 Materials',
    image: '/images/sales/ss-slotted-pipes.webp',
    specs: ['CNC Milled Slot', 'EPDM Gasket Channel'],
    highlights: ['Caps directly over frameless glass without drilling holes'],
    idealFor: 'Frameless glass balconies, staircases & mall atriums',
    href: '/sales/#slotted-pipes',
  },
  {
    code: 'NG-SS-04',
    id: 'ss-fittings',
    name: 'SS 304 Cast Fittings & Custom Profiles',
    tagline: 'Base Flanges, 90°/135° Elbows, D-Clamps & CNC Profiles',
    category: 'SS 304 Materials',
    image: '/images/sales/ss-railing-fittings.webp',
    specs: ['Solid Investment Cast', 'Zero Porosity 304'],
    highlights: ['Flush weld-free assembly + custom CAD press-brake profiles'],
    idealFor: 'Complete balustrade hardware & bespoke architectural trims',
    href: '/sales/#ss-fittings',
  },
];

export const finishSwatches: FinishSwatch[] = [
  // PVD & Metal Finishes
  {
    name: 'PVD Champagne Gold',
    subtitle: 'Satin Hairline / Mirror',
    swatchStyle: 'background: linear-gradient(135deg, #f3e3b8 0%, #c9a66b 50%, #9b7a44 100%);',
    group: 'PVD & Metal Finishes',
  },
  {
    name: 'PVD Rose Gold',
    subtitle: 'Warm Luxury Interior',
    swatchStyle: 'background: linear-gradient(135deg, #f2c6b8 0%, #c88573 50%, #995c4d 100%);',
    group: 'PVD & Metal Finishes',
  },
  {
    name: 'PVD Titanium Black',
    subtitle: 'Matte / Mirror Onyx',
    swatchStyle: 'background: linear-gradient(135deg, #3f3f46 0%, #18181b 55%, #09090b 100%);',
    group: 'PVD & Metal Finishes',
  },
  {
    name: 'SS 316 Satin Hairline',
    subtitle: '320# Brushed Marine',
    swatchStyle: 'background: linear-gradient(135deg, #f4f4f5 0%, #d4d4d8 50%, #a1a1aa 100%);',
    group: 'PVD & Metal Finishes',
  },
  {
    name: 'SS 316 Mirror Polish',
    subtitle: '600# Chrome Luster',
    swatchStyle: 'background: linear-gradient(135deg, #ffffff 0%, #e4e4e7 35%, #a1a1aa 65%, #f4f4f5 100%);',
    group: 'PVD & Metal Finishes',
  },
  {
    name: 'Antique PVD Bronze',
    subtitle: 'Architectural Umber',
    swatchStyle: 'background: linear-gradient(135deg, #8b6f56 0%, #5c4534 55%, #3b2b20 100%);',
    group: 'PVD & Metal Finishes',
  },

  // Architectural Glass
  {
    name: '12mm Clear Toughened',
    subtitle: 'AIS / Saint-Gobain',
    swatchStyle: 'background: linear-gradient(135deg, #ecfeff 0%, #cffafe 50%, #e0f2fe 100%);',
    group: 'Architectural Glass',
  },
  {
    name: '13.52 / 17.52mm Laminated',
    subtitle: 'PVB / SentryGlas Safety',
    swatchStyle: 'background: linear-gradient(135deg, #e0f2fe 0%, #bae6fd 50%, #7dd3fc 100%);',
    group: 'Architectural Glass',
  },
  {
    name: 'Fluted / Reeded Glass',
    subtitle: 'Textured Privacy Glazing',
    swatchStyle: 'background: repeating-linear-gradient(90deg, #f8fafc 0px, #f8fafc 4px, #cbd5e1 5px, #e2e8f0 8px);',
    group: 'Architectural Glass',
  },
  {
    name: 'Solar Tinted Grey/Bronze',
    subtitle: 'Heat & Glare Reduction',
    swatchStyle: 'background: linear-gradient(135deg, #71717a 0%, #52525b 50%, #3f3f46 100%);',
    group: 'Architectural Glass',
  },

  // Window Frame Finishes
  {
    name: 'Pure White uPVC',
    subtitle: 'UV-Stabilized Lead-Free',
    swatchStyle: 'background: linear-gradient(135deg, #ffffff 0%, #f4f4f5 100%);',
    group: 'Window Frame Finishes',
  },
  {
    name: 'Teak / Walnut Woodgrain',
    subtitle: 'Foil-Laminated uPVC/Alu',
    swatchStyle: 'background: linear-gradient(135deg, #855233 0%, #613821 55%, #472716 100%);',
    group: 'Window Frame Finishes',
  },
  {
    name: 'Matte Anthracite Grey',
    subtitle: 'Anodized / Powder Coat',
    swatchStyle: 'background: linear-gradient(135deg, #52525b 0%, #27272a 100%);',
    group: 'Window Frame Finishes',
  },
  {
    name: 'Metallic Champagne GI',
    subtitle: '80-Micron Coastal Coat',
    swatchStyle: 'background: linear-gradient(135deg, #a89984 0%, #7c6f64 55%, #5b5149 100%);',
    group: 'Window Frame Finishes',
  },
];
