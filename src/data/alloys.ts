export interface AlloyFinish {
  name: string;
  hex: string;
  promptHint: string;
}

export interface AlloyWheel {
  id: string;
  name: string;
  code: string;
  spokeStyle: string;
  sizes: string[];
  finishes: AlloyFinish[];
  /** Real photo URL or local image path (for example /alloys/apex-gt.png). */
  imageUrl: string;
  priceInr: number;
  /** Common bolt patterns. Confirm hub bore and offset against the vehicle. */
  pcdNotes: string[];
  fitmentNotes: string;
  isCustom?: boolean;
}

export const ALLOY_CATALOG: AlloyWheel[] = [
  {
    id: "apex-gt-10",
    name: "Apex GT-10 Monoblock",
    code: "AX-GT10",
    spokeStyle: "10-Spoke Forged Motorsport",
    sizes: ['17"', '18"', '19"'],
    finishes: [
      { name: "Gloss Black", hex: "#141416", promptHint: "high-gloss deep black painted finish with crisp rim highlights" },
      { name: "Gunmetal Grey", hex: "#4b525c", promptHint: "metallic gunmetal grey finish with realistic specular reflections" },
      { name: "Crimson Accent", hex: "#dc2626", promptHint: "dark graphite spokes with subtle crimson red lip/accent detail" },
      { name: "Machined Silver", hex: "#c8c9c7", promptHint: "bright machined silver face with fine directional lathe marks" },
    ],
    imageUrl: "https://jpmgroup.co.in/assets/companies/jjf/17.1.webp",
    priceInr: 48000,
    pcdNotes: ["4×100", "5×100", "5×112", "5×114.3"],
    fitmentNotes: "Available in vehicle-specific offsets. Verify hub bore, brake clearance, and load rating before purchase.",
  },
  {
    id: "veloce-y-mesh",
    name: "Veloce Y-Spoke Flow",
    code: "VL-YM05",
    spokeStyle: "Split Y-Spoke Performance",
    sizes: ['17"', '18"'],
    finishes: [
      { name: "Diamond Cut Silver", hex: "#d4d4d8", promptHint: "machined diamond-cut silver face with dark inner barrels" },
      { name: "Satin Bronze", hex: "#7c5838", promptHint: "satin motorsport bronze finish with natural sunlight sheen" },
      { name: "Gloss Black", hex: "#141416", promptHint: "high-gloss deep black painted finish with crisp rim highlights" },
    ],
    imageUrl: "https://wheelsandaudio.com/assets/wheel-5-Djjc9I8T.jpg",
    priceInr: 42500,
    pcdNotes: ["4×100", "5×100", "5×108", "5×112"],
    fitmentNotes: "Flow-formed performance wheel. Confirm brake-caliper clearance for larger brake packages.",
  },
  {
    id: "kuro-deep-dish",
    name: "Kuro Concave Dish",
    code: "KR-CD08",
    spokeStyle: "Deep Concave 8-Spoke",
    sizes: ['18"', '19"', '20"'],
    finishes: [
      { name: "Matte Obsidian", hex: "#27272a", promptHint: "matte obsidian black finish with subtle edge bevels" },
      { name: "Brushed Titanium", hex: "#71717a", promptHint: "brushed titanium metallic finish with realistic depth" },
      { name: "Satin Bronze", hex: "#7c5838", promptHint: "satin motorsport bronze finish with natural sunlight sheen" },
    ],
    imageUrl: "https://jpmgroup.co.in/assets/companies/jjf/22.1.webp",
    priceInr: 56000,
    pcdNotes: ["5×112", "5×114.3", "5×120", "5×130"],
    fitmentNotes: "Deep-concave face profile. Requires vehicle-specific offset selection to avoid bodywork contact.",
  },
  {
    id: "forza-mesh-6",
    name: "Forza Heritage Mesh",
    code: "FZ-HM06",
    spokeStyle: "Motorsport Multi-Spoke",
    sizes: ['17"', '18"', '19"'],
    finishes: [
      { name: "Machined Silver", hex: "#c8c9c7", promptHint: "bright machined silver face with fine directional lathe marks" },
      { name: "Gunmetal Grey", hex: "#4b525c", promptHint: "metallic gunmetal grey finish with realistic specular reflections" },
      { name: "Satin Bronze", hex: "#7c5838", promptHint: "satin motorsport bronze finish with natural sunlight sheen" },
    ],
    imageUrl: "https://images.vannetukku.fi/images/fitfor_RS50_silver_1.jpg",
    priceInr: 51500,
    pcdNotes: ["4×100", "5×100", "5×112", "5×114.3", "5×120"],
    fitmentNotes: "Classic motorsport profile with a broad fitment range. Select load rating for your vehicle class.",
  },
];
