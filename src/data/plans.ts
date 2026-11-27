export type AdaptableFeatureId =
  | 'step-free-entry'
  | 'widened-corridors'
  | 'hobless-showers'
  | 'reinforced-walls'
  | 'ground-accessible-suite'
  | 'wheelchair-turning'
  | 'adaptable-stairway'
  | 'dual-living-wing';

export type LhaTier = 'Standard' | 'LHA Silver' | 'LHA Gold' | 'LHA Platinum / NDIS';

export type StoreyType = 'Single Storey' | 'Split-Level' | 'Double Storey';

export type FacadeName =
  | 'Sirocco'
  | 'Franklin'
  | 'Gregale'
  | 'Montserrat'
  | 'Quay West'
  | 'Traditional';

export type FloorplanArchetype =
  | 'pavilion'
  | 'homestead'
  | 'split-level'
  | 'dual-living'
  | 'courtyard';

export interface AdaptableFeatureDefinition {
  id: AdaptableFeatureId;
  shortLabel: string;
  label: string;
  technicalSpec: string;
  summary: string;
}

export interface FacadeSpec {
  name: FacadeName;
  roofline: string;
  cladding: string;
  character: string;
}

export interface HousePlan {
  id: string;
  name: string;
  series: string;
  defaultFacade: FacadeName;
  availableFacades: FacadeName[];
  image: string;
  imageAlt: string;
  archetype: FloorplanArchetype;
  areaSqFt: number;
  areaSqM: number;
  livingSqM: number;
  alfrescoSqM: number;
  garageSqM: number;
  bedrooms: number;
  bathrooms: number;
  livingAreas: number;
  garage: number;
  storeys: StoreyType;
  minLotWidthM: number;
  minLotDepthM: number;
  lhaTier: LhaTier;
  ndisSuitable: boolean;
  slopingBlockReady: boolean;
  adaptableStandard: AdaptableFeatureId[];
  adaptableOptional: AdaptableFeatureId[];
  summary: string;
  highlights: string[];
  roomDimensions: { room: string; size: string }[];
  corridorWidthMm: number;
  doorwayClearanceMm: number;
}

export interface CaseStudy {
  id: string;
  title: string;
  location: string;
  planBase: string;
  completionDuration: string;
  floorAreaSqM: number;
  floorAreaSqFt: number;
  lhaCertification: string;
  image: string;
  imageAlt: string;
  headlineMetric: string;
  secondaryMetric: string;
  brief: string;
  siteChallenge: string;
  architecturalSolution: string;
  adaptableFeaturesDelivered: string[];
  clientQuote: string;
  clientName: string;
  clientContext: string;
}

export interface LhaTierDetail {
  id: 'silver' | 'gold' | 'platinum';
  name: string;
  filterTier: LhaTier;
  requiredFeatures: AdaptableFeatureId[];
  tagline: string;
  description: string;
  retrofitSavingsNote: string;
  specs: { label: string; value: string }[];
}

export const IMAGES = {
  hero: '/src/assets/images/hero_micstar_residence_1795778973929.jpg',
  sirocco: '/src/assets/images/plan_sirocco_modern_1795778973160.jpg',
  franklin: '/src/assets/images/plan_franklin_family_1795778975114.jpg',
  gregale: '/src/assets/images/plan_gregale_sloping_1795778975650.jpg',
  interior: '/src/assets/images/adaptable_living_interior_1795778974760.jpg',
  traditional: '/src/assets/images/plan_traditional_homestead_1795778977183.jpg',
} as const;

export const ADAPTABLE_FEATURES: AdaptableFeatureDefinition[] = [
  {
    id: 'step-free-entry',
    shortLabel: 'Step-Free Entry',
    label: 'Step-Free Pathways & Level Entry',
    technicalSpec: '1:14 max gradient · ≤ 5mm lip threshold · 1000mm clear path',
    summary: 'Continuous, slip-resistant level access from driveway or street directly into the main dwelling and alfresco.',
  },
  {
    id: 'widened-corridors',
    shortLabel: 'Wide Doors & Halls',
    label: 'Widened Doorways & Corridors',
    technicalSpec: '≥ 850mm clear leaf doors · 1000mm–1200mm hallways',
    summary: 'Unimpeded internal passageways engineered for effortless stroller, mobility aid, or wheelchair navigation.',
  },
  {
    id: 'hobless-showers',
    shortLabel: 'Hobless Showers',
    label: 'Hobless Roll-In Showers',
    technicalSpec: 'Zero-step tiled fall · 900×900mm to 1160×1100mm recess',
    summary: 'Flush wet-room floor grading eliminating trip hazards while maintaining crisp, modern bathroom styling.',
  },
  {
    id: 'reinforced-walls',
    shortLabel: 'Grab-Rail Wall Framing',
    label: 'Reinforced Bathroom Wall Framing',
    technicalSpec: '25mm structural timber noggings · 700mm–1100mm height zone',
    summary: 'Pre-installed internal wall blocking around showers, toilets, and baths for low-cost future grab-rail installation.',
  },
  {
    id: 'ground-accessible-suite',
    shortLabel: 'Ground-Floor Suite',
    label: 'Ground-Level Accessible Toilet & Suite',
    technicalSpec: '1200mm forward clearance · entry-level master or guest suite',
    summary: 'Full bedroom and accessible sanitary facilities positioned on the primary entry plane for single-level living.',
  },
  {
    id: 'wheelchair-turning',
    shortLabel: '1500mm Turning Zones',
    label: 'Wheelchair Turning Circles (1500mm)',
    technicalSpec: '1500×1500mm clear circulation in kitchen, bath & living',
    summary: 'Generous spatial clearances meeting LHA Platinum and NDIS SDA High Physical Support benchmarks.',
  },
  {
    id: 'adaptable-stairway',
    shortLabel: 'Adaptable / Lift-Ready',
    label: 'Adaptable Stairway & Lift Provision',
    technicalSpec: 'Straight-flight continuous handrail · stacked cupboard shaft',
    summary: 'Split-level and two-storey framing structured with aligned void spaces ready for future domestic lift retrofits.',
  },
  {
    id: 'dual-living-wing',
    shortLabel: 'Dual-Living Wing',
    label: 'Multi-Generational / Dual-Living Wing',
    technicalSpec: 'Independent external entry · acoustic wall separation · kitchenette prep',
    summary: 'Self-contained accessible guest, carer, or parent wing integrated beneath the main roofline.',
  },
];

export const FACADE_SPECS: Record<FacadeName, FacadeSpec> = {
  Sirocco: {
    name: 'Sirocco',
    roofline: 'Architectural opposing skillion Colorbond roof',
    cladding: 'Mineral-grey render, matte dark metal cladding & cedar portico',
    character: 'Sharp contemporary coastal-hinterland silhouette with generous eaves.',
  },
  Franklin: {
    name: 'Franklin',
    roofline: 'Low-pitched hip Colorbond roof with framed entry portico',
    cladding: 'Sandstone-grey brickwork paired with vertical spotted-gum battens',
    character: 'Timeless Queensland family geometry built for street appeal and shade.',
  },
  Gregale: {
    name: 'Gregale',
    roofline: 'Cantilevered flat & raked steel-framed roofline',
    cladding: 'Architectural white stucco, bronze steel posts & natural stone base',
    character: 'Engineered specifically to celebrate Gympie and Mary Valley elevation views.',
  },
  Montserrat: {
    name: 'Montserrat',
    roofline: 'Balanced double-gable roofline with recessed entry porch',
    cladding: 'Smooth acrylic render with horizontal Scyon Axon accents',
    character: 'Clean suburban proportioning suited to 12.5m to 16m residential lots.',
  },
  'Quay West': {
    name: 'Quay West',
    roofline: 'Wide coastal hip roof with deep shaded alfresco projection',
    cladding: 'Weatherboard-profile fibre cement and coastal stone piers',
    character: 'Breezy Cooloola Coast aesthetic built for cross-ventilation and outdoor living.',
  },
  Traditional: {
    name: 'Traditional',
    roofline: 'Corrugated Colorbond pyramid hip roof with full wrap veranda',
    cladding: 'Light-stone horizontal weatherboard & hardwood timber veranda posts',
    character: 'Classic Queensland homestead character adapted for modern step-free living.',
  },
};

export const HOUSE_PLANS: HousePlan[] = [
  {
    id: 'sirocco-242',
    name: 'The Sirocco 242',
    series: 'Adaptable Signature',
    defaultFacade: 'Sirocco',
    availableFacades: ['Sirocco', 'Montserrat', 'Quay West'],
    image: IMAGES.sirocco,
    imageAlt: 'The Sirocco 242 contemporary single-storey residence with skillion roofline and step-free pathway',
    archetype: 'pavilion',
    areaSqFt: 2605,
    areaSqM: 242,
    livingSqM: 181,
    alfrescoSqM: 23,
    garageSqM: 38,
    bedrooms: 4,
    bathrooms: 2.5,
    livingAreas: 2,
    garage: 2,
    storeys: 'Single Storey',
    minLotWidthM: 15,
    minLotDepthM: 28,
    lhaTier: 'LHA Gold',
    ndisSuitable: true,
    slopingBlockReady: false,
    adaptableStandard: [
      'step-free-entry',
      'widened-corridors',
      'hobless-showers',
      'reinforced-walls',
      'ground-accessible-suite',
    ],
    adaptableOptional: ['wheelchair-turning'],
    summary:
      'A sunlit single-storey pavilion featuring a 1200mm main gallery spine, zero-threshold alfresco sliders, and an accessible rear master retreat.',
    highlights: [
      '1200mm clear primary hallway from level portico to open-plan living',
      'Flush seamless transition to 23 m² under-roof timber alfresco',
      'Walk-in butler’s pantry with 1200mm clear aisle clearance',
      'Separate front media lounge convertible to a 5th bedroom or carer room',
    ],
    roomDimensions: [
      { room: 'Open Kitchen / Living / Dining', size: '9.4m × 5.2m' },
      { room: 'Master Suite + Accessible Ensuite', size: '4.4m × 4.0m' },
      { room: 'Media / Flexible Lounge', size: '4.1m × 3.6m' },
      { room: 'Covered Alfresco', size: '5.8m × 4.0m' },
      { room: 'Double Garage (Extended Width)', size: '6.2m × 6.1m' },
    ],
    corridorWidthMm: 1200,
    doorwayClearanceMm: 870,
  },
  {
    id: 'victory-226',
    name: 'The Victory 226 SDA',
    series: 'LHA Platinum & NDIS',
    defaultFacade: 'Montserrat',
    availableFacades: ['Montserrat', 'Sirocco', 'Franklin'],
    image: IMAGES.hero,
    imageAlt: 'The Victory 226 single-storey LHA Platinum residence with wide timber portico and flush entry path',
    archetype: 'pavilion',
    areaSqFt: 2433,
    areaSqM: 226,
    livingSqM: 168,
    alfrescoSqM: 20,
    garageSqM: 38,
    bedrooms: 3,
    bathrooms: 2.5,
    livingAreas: 2,
    garage: 2,
    storeys: 'Single Storey',
    minLotWidthM: 16,
    minLotDepthM: 28,
    lhaTier: 'LHA Platinum / NDIS',
    ndisSuitable: true,
    slopingBlockReady: false,
    adaptableStandard: [
      'step-free-entry',
      'widened-corridors',
      'hobless-showers',
      'reinforced-walls',
      'ground-accessible-suite',
      'wheelchair-turning',
    ],
    adaptableOptional: ['dual-living-wing'],
    summary:
      'Purpose-engineered to LHA Platinum and NDIS SDA High Physical Support clearances while maintaining warm residential timber and stone finishes.',
    highlights: [
      '950mm clear internal doorways throughout primary circulation and ensuites',
      '1500mm × 1500mm wheelchair turning circles in kitchen, bathrooms, and suites',
      'Structural ceiling-hoist beam readiness and full perimeter bathroom noggings',
      'Dedicated Onsite Overnight Assistance (OOA) study/bedroom with private bath',
    ],
    roomDimensions: [
      { room: 'Open Kitchen / Dining / Living', size: '9.8m × 5.4m' },
      { room: 'Accessible Suite 1 + Roll-In Ensuite', size: '4.6m × 4.2m' },
      { room: 'Accessible Suite 2 + Ensuite', size: '4.2m × 3.8m' },
      { room: 'OOA / Carer Study Suite', size: '3.6m × 3.4m' },
      { room: 'Oversized Accessible Double Garage', size: '6.6m × 6.2m' },
    ],
    corridorWidthMm: 1250,
    doorwayClearanceMm: 950,
  },
  {
    id: 'gregale-286',
    name: 'The Gregale 286 Split',
    series: 'Sloping Block Specialist',
    defaultFacade: 'Gregale',
    availableFacades: ['Gregale', 'Sirocco', 'Quay West'],
    image: IMAGES.gregale,
    imageAlt: 'The Gregale 286 contemporary split-level home built on a Queensland hillside lot with elevated deck',
    archetype: 'split-level',
    areaSqFt: 3078,
    areaSqM: 286,
    livingSqM: 210,
    alfrescoSqM: 36,
    garageSqM: 40,
    bedrooms: 4,
    bathrooms: 3,
    livingAreas: 2,
    garage: 2,
    storeys: 'Split-Level',
    minLotWidthM: 16,
    minLotDepthM: 30,
    lhaTier: 'LHA Silver',
    ndisSuitable: false,
    slopingBlockReady: true,
    adaptableStandard: [
      'step-free-entry',
      'widened-corridors',
      'hobless-showers',
      'reinforced-walls',
      'ground-accessible-suite',
      'adaptable-stairway',
    ],
    adaptableOptional: ['wheelchair-turning'],
    summary:
      'Designed for Gympie and Mary Valley hillside blocks with level street-to-living entry on the upper plane and stacked shaft framing ready for a future lift.',
    highlights: [
      'Zero-step access from upper driveway directly to kitchen, living, and master suite',
      'Cantilevered 36 m² timber viewing deck capturing hinterland breezes',
      'Aligned stacked storeroom void engineered for future residential lift retrofit',
      'Lower rumpus and three children’s bedrooms opening to terraced yard',
    ],
    roomDimensions: [
      { room: 'Upper Open Living & Kitchen', size: '10.2m × 5.4m' },
      { room: 'Upper Entry-Level Master Suite', size: '4.5m × 4.0m' },
      { room: 'Cantilevered Hinterland Deck', size: '8.5m × 4.2m' },
      { room: 'Lower Rumpus Lounge', size: '5.4m × 4.4m' },
      { room: 'Double Garage (Street Level)', size: '6.2m × 6.2m' },
    ],
    corridorWidthMm: 1100,
    doorwayClearanceMm: 850,
  },
  {
    id: 'cooloola-310',
    name: 'The Quay West 310 Dual',
    series: 'Multi-Generational Living',
    defaultFacade: 'Quay West',
    availableFacades: ['Quay West', 'Franklin', 'Sirocco'],
    image: IMAGES.franklin,
    imageAlt: 'The Quay West 310 coastal family and multi-generational dual-living residence',
    archetype: 'dual-living',
    areaSqFt: 3337,
    areaSqM: 310,
    livingSqM: 236,
    alfrescoSqM: 34,
    garageSqM: 40,
    bedrooms: 5,
    bathrooms: 3.5,
    livingAreas: 3,
    garage: 2,
    storeys: 'Single Storey',
    minLotWidthM: 18,
    minLotDepthM: 32,
    lhaTier: 'LHA Gold',
    ndisSuitable: true,
    slopingBlockReady: false,
    adaptableStandard: [
      'step-free-entry',
      'widened-corridors',
      'hobless-showers',
      'reinforced-walls',
      'ground-accessible-suite',
      'wheelchair-turning',
      'dual-living-wing',
    ],
    adaptableOptional: [],
    summary:
      'True under-one-roof multi-generational floorplan uniting a 4-bedroom family home with a fully self-contained, wheelchair-accessible 1-bedroom parent wing.',
    highlights: [
      'Independent step-free side entrance for the self-contained parent or carer suite',
      'Acoustic-insulated party wall between primary family living and guest wing',
      'Dedicated kitchenette, living nook, and 1500mm-turning roll-in ensuite in wing',
      'Shared central courtyard deck bridging both residences seamlessly',
    ],
    roomDimensions: [
      { room: 'Main Open Living / Kitchen', size: '9.6m × 5.4m' },
      { room: 'Independent Dual-Living Suite + Lounge', size: '7.4m × 4.4m' },
      { room: 'Primary Master Suite', size: '4.5m × 4.2m' },
      { room: 'Central Breezeway Alfresco', size: '7.2m × 4.7m' },
      { room: 'Double Garage + Workshop Bay', size: '6.8m × 6.0m' },
    ],
    corridorWidthMm: 1200,
    doorwayClearanceMm: 900,
  },
  {
    id: 'mary-valley-342',
    name: 'The Traditional 342 Homestead',
    series: 'Acreage & Rural Living',
    defaultFacade: 'Traditional',
    availableFacades: ['Traditional', 'Quay West', 'Franklin'],
    image: IMAGES.traditional,
    imageAlt: 'The Traditional 342 Queensland acreage homestead with wrap-around step-free veranda',
    archetype: 'homestead',
    areaSqFt: 3681,
    areaSqM: 342,
    livingSqM: 248,
    alfrescoSqM: 52,
    garageSqM: 42,
    bedrooms: 5,
    bathrooms: 3,
    livingAreas: 3,
    garage: 2,
    storeys: 'Single Storey',
    minLotWidthM: 22,
    minLotDepthM: 34,
    lhaTier: 'LHA Gold',
    ndisSuitable: true,
    slopingBlockReady: false,
    adaptableStandard: [
      'step-free-entry',
      'widened-corridors',
      'hobless-showers',
      'reinforced-walls',
      'ground-accessible-suite',
      'wheelchair-turning',
      'dual-living-wing',
    ],
    adaptableOptional: [],
    summary:
      'Expansive Queensland acreage homestead pairing classic wide wrap-around verandas with seamless single-plane mobility and a private east-wing guest retreat.',
    highlights: [
      '2.4m wide shaded wrap-around timber verandas flush with internal floor levels',
      'Split-zone floorplan separating kids’ retreat, central hearth, and master wing',
      'Full 1500mm clear kitchen & laundry work zones with butler’s mudroom',
      'Cross-ventilation corridor alignment built for rural summer cooling',
    ],
    roomDimensions: [
      { room: 'Great Room / Country Kitchen', size: '11.4m × 5.8m' },
      { room: 'Master Homestead Wing', size: '5.0m × 4.4m' },
      { room: 'East Guest / Parent Suite', size: '4.4m × 4.0m' },
      { room: 'Wrap Veranda & Outdoor Entertaining', size: '14.0m × 3.7m' },
      { room: 'Oversized Rural Garage + Storage', size: '7.0m × 6.0m' },
    ],
    corridorWidthMm: 1250,
    doorwayClearanceMm: 900,
  },
  {
    id: 'montserrat-174',
    name: 'The Montserrat 174 Courtyard',
    series: 'Compact Adaptable',
    defaultFacade: 'Montserrat',
    availableFacades: ['Montserrat', 'Sirocco', 'Traditional'],
    image: IMAGES.sirocco,
    imageAlt: 'The Montserrat 174 compact accessible single-storey home for 12.5m residential blocks',
    archetype: 'courtyard',
    areaSqFt: 1873,
    areaSqM: 174,
    livingSqM: 124,
    alfrescoSqM: 16,
    garageSqM: 34,
    bedrooms: 3,
    bathrooms: 2,
    livingAreas: 1,
    garage: 2,
    storeys: 'Single Storey',
    minLotWidthM: 12.5,
    minLotDepthM: 25,
    lhaTier: 'LHA Gold',
    ndisSuitable: true,
    slopingBlockReady: false,
    adaptableStandard: [
      'step-free-entry',
      'widened-corridors',
      'hobless-showers',
      'reinforced-walls',
      'ground-accessible-suite',
    ],
    adaptableOptional: ['wheelchair-turning'],
    summary:
      'Smartly scaled downsizer and first-home layout for 12.5m blocks delivering full LHA Gold ageing-in-place readiness without wasted hallway area.',
    highlights: [
      'Engineered to fit compact 12.5m Gympie town lots with zero compromise on access',
      'Zero-hob walk-in showers and reinforced framing in both main bath and ensuite',
      'North-facing central courtyard skylight drawing daylight deep into living space',
      'Low-maintenance footprint ideal for active retirees or NDIS investors',
    ],
    roomDimensions: [
      { room: 'Open Kitchen / Living / Dining', size: '7.8m × 4.8m' },
      { room: 'Master Suite + Walk-In Shower', size: '4.1m × 3.7m' },
      { room: 'Bedroom 2 / Study', size: '3.4m × 3.2m' },
      { room: 'Courtyard Alfresco', size: '4.4m × 3.6m' },
      { room: 'Double Garage', size: '5.8m × 5.8m' },
    ],
    corridorWidthMm: 1100,
    doorwayClearanceMm: 850,
  },
  {
    id: 'franklin-215',
    name: 'The Franklin 215',
    series: 'Family Classic',
    defaultFacade: 'Franklin',
    availableFacades: ['Franklin', 'Montserrat', 'Quay West'],
    image: IMAGES.franklin,
    imageAlt: 'The Franklin 215 four-bedroom Queensland family home with timber entry portico',
    archetype: 'pavilion',
    areaSqFt: 2314,
    areaSqM: 215,
    livingSqM: 159,
    alfrescoSqM: 19,
    garageSqM: 37,
    bedrooms: 4,
    bathrooms: 2,
    livingAreas: 2,
    garage: 2,
    storeys: 'Single Storey',
    minLotWidthM: 14,
    minLotDepthM: 28,
    lhaTier: 'LHA Silver',
    ndisSuitable: false,
    slopingBlockReady: false,
    adaptableStandard: [
      'step-free-entry',
      'widened-corridors',
      'hobless-showers',
      'reinforced-walls',
    ],
    adaptableOptional: ['ground-accessible-suite', 'wheelchair-turning'],
    summary:
      'Our most popular four-bedroom Gympie family home — balancing separate kids’ and parents’ zones with LHA Silver future-proofing built in as standard.',
    highlights: [
      '7core LHA Silver elements integrated at slab stage for minimal build premium',
      'Dedicated kids’ activity zone tucked between bedrooms 2, 3, and 4',
      'Direct garage-to-pantry shopper’s entry on a completely flush level plane',
      'Fits standard 14m × 28m estate blocks with generous backyard depth',
    ],
    roomDimensions: [
      { room: 'Family / Meals / Island Kitchen', size: '8.8m × 5.0m' },
      { room: 'Front Master Retreat', size: '4.2m × 3.8m' },
      { room: 'Kids’ Activity Lounge', size: '3.8m × 3.4m' },
      { room: 'Covered Alfresco', size: '5.0m × 3.8m' },
      { room: 'Double Garage', size: '6.0m × 6.0m' },
    ],
    corridorWidthMm: 1050,
    doorwayClearanceMm: 850,
  },
  {
    id: 'cooloola-148',
    name: 'The Tin Can 148 Accessible',
    series: 'LHA Platinum & NDIS',
    defaultFacade: 'Quay West',
    availableFacades: ['Quay West', 'Sirocco', 'Montserrat'],
    image: IMAGES.hero,
    imageAlt: 'The Tin Can 148 compact two-bedroom LHA Platinum coastal home',
    archetype: 'courtyard',
    areaSqFt: 1593,
    areaSqM: 148,
    livingSqM: 108,
    alfrescoSqM: 16,
    garageSqM: 24,
    bedrooms: 2,
    bathrooms: 2,
    livingAreas: 1,
    garage: 1,
    storeys: 'Single Storey',
    minLotWidthM: 12.5,
    minLotDepthM: 22,
    lhaTier: 'LHA Platinum / NDIS',
    ndisSuitable: true,
    slopingBlockReady: false,
    adaptableStandard: [
      'step-free-entry',
      'widened-corridors',
      'hobless-showers',
      'reinforced-walls',
      'ground-accessible-suite',
      'wheelchair-turning',
    ],
    adaptableOptional: [],
    summary:
      'Compact 2-bedroom Platinum-level residence tailored for coastal retirement lots, NDIS Robust/HPS single-resident builds, or granny-flat acreage builds.',
    highlights: [
      'Zero internal hallways wasted — open circulation exceeds 1500mm clearances',
      'Oversized single accessible garage (3.8m wide internal transfer bay)',
      'Two full master-sized bedrooms each paired with a roll-in hobless ensuite',
      'Height-adjustable kitchen benchtop provision with recessed kickboards',
    ],
    roomDimensions: [
      { room: 'Open Kitchen / Living', size: '7.6m × 5.0m' },
      { room: 'Primary Accessible Suite', size: '4.4m × 4.0m' },
      { room: 'Second Suite / Carer Room', size: '3.8m × 3.6m' },
      { room: 'Flush Coastal Patio', size: '4.5m × 3.5m' },
      { room: 'Accessible Transfer Garage', size: '6.2m × 3.8m' },
    ],
    corridorWidthMm: 1250,
    doorwayClearanceMm: 950,
  },
  {
    id: 'noosa-ridge-295',
    name: 'The Noosa Ridge 295',
    series: 'Two-Storey Architectural',
    defaultFacade: 'Franklin',
    availableFacades: ['Franklin', 'Gregale', 'Sirocco'],
    image: IMAGES.franklin,
    imageAlt: 'The Noosa Ridge 295 two-storey modern residence with upper balcony and ground floor guest suite',
    archetype: 'split-level',
    areaSqFt: 3175,
    areaSqM: 295,
    livingSqM: 230,
    alfrescoSqM: 25,
    garageSqM: 40,
    bedrooms: 4,
    bathrooms: 3,
    livingAreas: 3,
    garage: 2,
    storeys: 'Double Storey',
    minLotWidthM: 14,
    minLotDepthM: 28,
    lhaTier: 'LHA Silver',
    ndisSuitable: false,
    slopingBlockReady: true,
    adaptableStandard: [
      'step-free-entry',
      'widened-corridors',
      'hobless-showers',
      'reinforced-walls',
      'ground-accessible-suite',
      'adaptable-stairway',
    ],
    adaptableOptional: ['dual-living-wing'],
    summary:
      'A double-storey family residence engineered for narrow blocks without sacrificing ageing-in-place comfort, featuring a full ground-floor suite and lift-ready core.',
    highlights: [
      'Full ground-floor guest/master bedroom paired with hobless accessible bathroom',
      'Straight-flight architectural staircase with continuous double-sided handrail',
      'Pre-framed stacked walk-in linen/storeroom ready for compact domestic lift',
      'Upper parents’ retreat with private breezy balcony and sunset outlook',
    ],
    roomDimensions: [
      { room: 'Ground Open Living & Kitchen', size: '9.2m × 5.2m' },
      { room: 'Ground Accessible Suite', size: '4.0m × 3.8m' },
      { room: 'Upper Master Suite + Balcony', size: '4.8m × 4.2m' },
      { room: 'Upper Family Rumpus', size: '4.6m × 4.0m' },
      { room: 'Double Garage', size: '6.2m × 6.2m' },
    ],
    corridorWidthMm: 1100,
    doorwayClearanceMm: 850,
  },
  {
    id: 'kandanga-264',
    name: 'The Kandanga 264 Acreage',
    series: 'Acreage & Rural Living',
    defaultFacade: 'Traditional',
    availableFacades: ['Traditional', 'Franklin', 'Quay West'],
    image: IMAGES.traditional,
    imageAlt: 'The Kandanga 264 single-storey country residence with wide timber veranda',
    archetype: 'homestead',
    areaSqFt: 2842,
    areaSqM: 264,
    livingSqM: 196,
    alfrescoSqM: 30,
    garageSqM: 38,
    bedrooms: 4,
    bathrooms: 2.5,
    livingAreas: 2,
    garage: 2,
    storeys: 'Single Storey',
    minLotWidthM: 20,
    minLotDepthM: 30,
    lhaTier: 'LHA Gold',
    ndisSuitable: true,
    slopingBlockReady: false,
    adaptableStandard: [
      'step-free-entry',
      'widened-corridors',
      'hobless-showers',
      'reinforced-walls',
      'ground-accessible-suite',
    ],
    adaptableOptional: ['wheelchair-turning', 'dual-living-wing'],
    summary:
      'Wide-frontage Mary Valley homestead pairing deep rural eaves and indoor-outdoor entertaining with seamless LHA Gold single-level accessibility.',
    highlights: [
      '20m wide rural facade maximizing northern winter sun across living rooms',
      'Wide 1200mm circulation gallery framing views directly through to rear paddock',
      'Oversized laundry & mudroom with step-free exterior garden access',
      'Optional acoustic pocket doors to close off quiet study or media lounge',
    ],
    roomDimensions: [
      { room: 'Central Living / Dining / Kitchen', size: '10.0m × 5.2m' },
      { room: 'Master Suite + Dressing Room', size: '4.6m × 4.0m' },
      { room: 'Media / Sitting Room', size: '4.2m × 3.8m' },
      { room: 'Rear Entertaining Veranda', size: '7.5m × 4.0m' },
      { room: 'Double Garage', size: '6.2m × 6.0m' },
    ],
    corridorWidthMm: 1200,
    doorwayClearanceMm: 870,
  },
  {
    id: 'southside-198',
    name: 'The Southside 198',
    series: 'Family Classic',
    defaultFacade: 'Montserrat',
    availableFacades: ['Montserrat', 'Franklin', 'Sirocco'],
    image: IMAGES.sirocco,
    imageAlt: 'The Southside 198 three-bedroom plus study single-storey modern home',
    archetype: 'courtyard',
    areaSqFt: 2131,
    areaSqM: 198,
    livingSqM: 144,
    alfrescoSqM: 18,
    garageSqM: 36,
    bedrooms: 3,
    bathrooms: 2,
    livingAreas: 2,
    garage: 2,
    storeys: 'Single Storey',
    minLotWidthM: 14,
    minLotDepthM: 26,
    lhaTier: 'Standard',
    ndisSuitable: false,
    slopingBlockReady: false,
    adaptableStandard: ['step-free-entry', 'reinforced-walls'],
    adaptableOptional: ['widened-corridors', 'hobless-showers', 'ground-accessible-suite'],
    summary:
      'Clean, cost-effective 3-bedroom + home office design for Southside Gympie estates, with modular wet-area framing ready to upgrade to LHA Silver.',
    highlights: [
      'Dedicated front home-office suite positioned beside entry portico',
      'Open galley kitchen overlooking covered corner alfresco and backyard',
      'Reinforced bathroom wall framing included as standard Micstar practice',
      'Upgradeable to full LHA Silver package prior to slab pour',
    ],
    roomDimensions: [
      { room: 'Open Kitchen / Living / Dining', size: '8.4m × 4.9m' },
      { room: 'Master Suite', size: '4.1m × 3.7m' },
      { room: 'Front Home Office', size: '3.2m × 3.0m' },
      { room: 'Corner Alfresco', size: '4.6m × 3.8m' },
      { room: 'Double Garage', size: '6.0m × 5.9m' },
    ],
    corridorWidthMm: 1000,
    doorwayClearanceMm: 820,
  },
  {
    id: 'rainbow-258',
    name: 'The Rainbow 258 Split-Dual',
    series: 'Sloping Block Specialist',
    defaultFacade: 'Gregale',
    availableFacades: ['Gregale', 'Quay West', 'Sirocco'],
    image: IMAGES.gregale,
    imageAlt: 'The Rainbow 258 elevated coastal split-level residence with independent lower living wing',
    archetype: 'dual-living',
    areaSqFt: 2777,
    areaSqM: 258,
    livingSqM: 194,
    alfrescoSqM: 28,
    garageSqM: 36,
    bedrooms: 4,
    bathrooms: 3,
    livingAreas: 2,
    garage: 2,
    storeys: 'Split-Level',
    minLotWidthM: 15,
    minLotDepthM: 28,
    lhaTier: 'LHA Gold',
    ndisSuitable: false,
    slopingBlockReady: true,
    adaptableStandard: [
      'step-free-entry',
      'widened-corridors',
      'hobless-showers',
      'reinforced-walls',
      'ground-accessible-suite',
      'adaptable-stairway',
      'dual-living-wing',
    ],
    adaptableOptional: ['wheelchair-turning'],
    summary:
      'Smart coastal split-level design separating an upper step-free LHA Gold primary residence from a self-contained lower garden suite for extended family or rental yield.',
    highlights: [
      'Level upper driveway access directly into primary 3-bedroom living level',
      'Self-contained lower 1-bedroom studio with private garden deck and entry',
      'Straight-flight adaptable internal stair with optional lockable acoustic door',
      'Engineered steel subfloor minimizes cut-and-fill earthworks on sloping blocks',
    ],
    roomDimensions: [
      { room: 'Upper Open Living & Coastal Deck', size: '9.6m × 5.0m' },
      { room: 'Upper Accessible Master Suite', size: '4.3m × 3.9m' },
      { room: 'Lower Self-Contained Studio Wing', size: '6.8m × 4.6m' },
      { room: 'Lower Covered Garden Patio', size: '5.5m × 3.4m' },
      { room: 'Upper Street-Level Garage', size: '6.0m × 6.0m' },
    ],
    corridorWidthMm: 1150,
    doorwayClearanceMm: 870,
  },
];

export const LHA_TIERS: LhaTierDetail[] = [
  {
    id: 'silver',
    name: 'LHA Silver Level',
    filterTier: 'LHA Silver',
    requiredFeatures: ['step-free-entry', 'widened-corridors', 'hobless-showers', 'reinforced-walls'],
    tagline: 'Essential future-proofing built directly into the slab and frame.',
    description:
      'Focuses on the 7 core structural elements that are prohibitively expensive to alter after handover — ensuring safe, step-free entry, widened hallways, hobless showers, and concealed grab-rail wall reinforcement.',
    retrofitSavingsNote: 'Saves $32,000–$48,000 compared to post-construction structural bathroom & doorway retrofits.',
    specs: [
      { label: 'Continuous Entry Path', value: '≥ 1000mm clear width, step-free (≤ 5mm lip)' },
      { label: 'Internal Doorways', value: '≥ 820mm–850mm clear opening width' },
      { label: 'Internal Corridors', value: '≥ 1000mm clear unobstructed width' },
      { label: 'Bathroom Wall Framing', value: '25mm solid timber noggings (700–1100mm)' },
    ],
  },
  {
    id: 'gold',
    name: 'LHA Gold Level',
    filterTier: 'LHA Gold',
    requiredFeatures: [
      'step-free-entry',
      'widened-corridors',
      'hobless-showers',
      'reinforced-walls',
      'ground-accessible-suite',
    ],
    tagline: 'Enhanced spatial comfort for ageing in place and multi-generational families.',
    description:
      'Expands circulation generously across kitchens, laundries, and entry-level bedrooms so residents of every age and mobility level navigate seamlessly — without ever feeling clinical.',
    retrofitSavingsNote: 'Increases long-term resale appeal across Gympie’s growing downsizer & multi-gen market.',
    specs: [
      { label: 'Primary Corridor Width', value: '≥ 1200mm clear gallery circulation' },
      { label: 'Internal Doorways', value: '≥ 850mm–870mm clear leaf opening' },
      { label: 'Kitchen & Laundry Clearances', value: '≥ 1200mm clear space in front of benches' },
      { label: 'Ground-Level Suite', value: 'Full bedroom + 900×900mm hobless ensuite' },
    ],
  },
  {
    id: 'platinum',
    name: 'LHA Platinum & NDIS SDA',
    filterTier: 'LHA Platinum / NDIS',
    requiredFeatures: [
      'step-free-entry',
      'widened-corridors',
      'hobless-showers',
      'reinforced-walls',
      'ground-accessible-suite',
      'wheelchair-turning',
    ],
    tagline: 'Full wheelchair turning clearances and NDIS High Physical Support readiness.',
    description:
      'Engineered from day one with 1500mm unobstructed turning circles, 950mm doorways, structural ceiling-hoist readiness, and dedicated carer/OOA zones — wrapped in warm Queensland residential architecture.',
    retrofitSavingsNote: 'Designed for direct LHA Platinum assessment and NDIS SDA certification pathways.',
    specs: [
      { label: 'Turning Clearances', value: '1500mm × 1500mm in bath, kitchen & suites' },
      { label: 'Doorway Clearances', value: '≥ 950mm clear opening with lever hardware' },
      { label: 'Roll-In Shower Recess', value: '1160mm × 1100mm zero-hob graded floor' },
      { label: 'Structural Provision', value: 'Ceiling hoist load beams + backup power conduit' },
    ],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'southside-sloping-case',
    title: 'Southside Sloping-Block Split-Level Residence',
    location: 'Southside, Gympie QLD',
    planBase: 'Customised Gregale 286 Split',
    completionDuration: '26 Weeks on Site',
    floorAreaSqM: 286,
    floorAreaSqFt: 3078,
    lhaCertification: 'LHA Silver + Lift-Ready Core',
    image: IMAGES.gregale,
    imageAlt: 'Completed Southside Gympie split-level family home perched on a landscaped sloping lot',
    headlineMetric: '$41,500 Earthworks Saved',
    secondaryMetric: '14° Fall Site · Zero-Step Upper Living',
    brief:
      'A local Gympie family purchased an elevated Southside block with sweeping Mary Valley views and a 14-degree rear slope. Volume builders quoted over $95,000 in retaining walls and fill to flatten the pad.',
    siteChallenge:
      'Steep reactive clay slope requiring engineered piers, combined with the homeowners’ goal to retire in the home long-term without climbing internal stairs for daily living.',
    architecturalSolution:
      'Micstar Homes stepped the Gregale 286 along the natural contour using an engineered steel subfloor, placing the garage, kitchen, living, cantilevered deck, and master suite on a single step-free upper plane while stacking two aligned walk-in storerooms for a future domestic lift.',
    adaptableFeaturesDelivered: [
      'Zero-step continuous access from street driveway to upper living and master suite',
      '1100mm upper hallway with 870mm flush internal doors and lever hardware',
      'Pre-framed 1400×1500mm stacked lift shaft concealed behind matching joinery',
      'Reinforced bathroom wall framing and hobless master shower with linear slot drain',
    ],
    clientQuote:
      'Other builders wanted to bulldoze the whole block flat and blow our budget before a slab was poured. Micstar designed around the slope so our entire daily life is on one level — and we kept the exact views we bought the land for.',
    clientName: 'David & Karen Hollis',
    clientContext: 'Homeowners · Southside, Gympie (Handed Over March 2025)',
  },
  {
    id: 'victory-heights-ndis-case',
    title: 'Victory Heights LHA Platinum Residence',
    location: 'Victory Heights, Gympie QLD',
    planBase: 'Customised Victory 226 SDA',
    completionDuration: '24 Weeks on Site',
    floorAreaSqM: 226,
    floorAreaSqFt: 2433,
    lhaCertification: 'LHA Platinum · NDIS HPS Aligned',
    image: IMAGES.interior,
    imageAlt: 'Sunlit accessible open-plan kitchen and flush alfresco transition in Victory Heights Gympie home',
    headlineMetric: '100% Platinum Audit Pass',
    secondaryMetric: 'Zero Clinical Feel · 24-Week Build',
    brief:
      'Following a family mobility change, the homeowners needed a wheelchair-accessible home in Victory Heights that met full LHA Platinum tolerances while feeling like a warm contemporary timber-and-stone residence.',
    siteChallenge:
      'Achieving 1500mm turning circles, recessed kitchen leg clearances, and flush indoor-outdoor alfresco drainage without sacrificing natural cross-ventilation or creating an institutional look.',
    architecturalSolution:
      'We re-proportioned the Victory 226 with 1250mm sunlit galleries, recessed cavity sliders with 950mm clear openings, flush channel-drained alfresco tracks, and concealed ceiling-hoist steel beams tucked cleanly above 2700mm square-set ceilings.',
    adaptableFeaturesDelivered: [
      'Full 1500mm × 1500mm turning circles in kitchen, living, master suite, and ensuites',
      'Zero-lip recessed alfresco track draining directly to concealed perimeter trench',
      'Cantilevered stone island section providing knee clearance for seated cooking',
      'Concealed structural ceiling reinforcement and dedicated carer study with ensuite',
    ],
    clientQuote:
      'Every friend who walks through the front door comments on how open and calm the house feels — nobody realizes it’s engineered to full Platinum mobility standards until we point out the flush tracks and wide doorways.',
    clientName: 'Claire & Nathan Mercer',
    clientContext: 'Homeowners · Victory Heights, Gympie (Handed Over October 2025)',
  },
  {
    id: 'tin-can-bay-dual-case',
    title: 'Tin Can Bay Multi-Generational Coastal Home',
    location: 'Tin Can Bay, Cooloola Coast QLD',
    planBase: 'Customised Quay West 310 Dual',
    completionDuration: '28 Weeks on Site',
    floorAreaSqM: 310,
    floorAreaSqFt: 3337,
    lhaCertification: 'LHA Gold · Dual-Living Wing',
    image: IMAGES.traditional,
    imageAlt: 'Completed coastal dual-living residence in Tin Can Bay with wide shaded veranda',
    headlineMetric: '2 Households · 1 Coastal Roof',
    secondaryMetric: 'Marine-Grade Spec · LHA Gold',
    brief:
      'Three generations wanted to relocate together to Tin Can Bay — giving ageing parents full independence and accessible bathing while keeping grandchildren close across a shared central deck.',
    siteChallenge:
      'Salt-air coastal exposure requiring marine-grade fixings and corrosion-resistant framing, plus strict acoustic privacy between the active family wing and the quieter parent suite.',
    architecturalSolution:
      'Using the Quay West 310 footprint, Micstar separated the dwelling around a sheltered central courtyard deck. The parent wing features its own step-free side entrance, kitchenette, 1200mm circulation, and LHA Gold roll-in ensuite behind an acoustic-insulated divider wall.',
    adaptableFeaturesDelivered: [
      'Private step-free coastal pathway and separate front door for the parent wing',
      'Double-studded R2.5 acoustic separation wall between primary living and guest wing',
      'Marine-grade 316 stainless lever hardware and corrosion-resistant Colorbond Ultra roof',
      'Hobless showers, 900mm doorways, and grab-rail noggings across all three bathrooms',
    ],
    clientQuote:
      'Mum has complete privacy in her own sunlit wing with her own patio and kitchen, yet we share dinner on the central deck every night. Micstar handled council approvals and every coastal build detail without a single surprise.',
    clientName: 'Greg & Sonia Patel',
    clientContext: 'Multi-Generational Homeowners · Tin Can Bay (Handed Over January 2026)',
  },
];

export const SQM_TO_SQFT = 10.7639;

export function formatArea(areaSqFt: number, areaSqM: number, unit: 'sqft' | 'sqm'): string {
  if (unit === 'sqft') {
    return `${areaSqFt.toLocaleString()} sq ft`;
  }
  return `${areaSqM.toLocaleString()} m²`;
}

export function formatDualArea(areaSqFt: number, areaSqM: number, unit: 'sqft' | 'sqm'): string {
  if (unit === 'sqft') {
    return `${areaSqFt.toLocaleString()} sq ft (${areaSqM} m²)`;
  }
  return `${areaSqM} m² (${areaSqFt.toLocaleString()} sq ft)`;
}

export function getLhaRank(tier: LhaTier): number {
  switch (tier) {
    case 'LHA Platinum / NDIS':
      return 3;
    case 'LHA Gold':
      return 2;
    case 'LHA Silver':
      return 1;
    default:
      return 0;
  }
}
