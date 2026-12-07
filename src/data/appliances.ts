import { Appliance } from "@/types";

/**
 * Appliance profiles used by the WATTQILA sizing tool.
 *
 * `watts` is the default/selected rating. Variants mirror the Stitch power
 * calculator so customers can pick the closest match when they are unsure of
 * the exact appliance rating.
 */
export const APPLIANCES: Appliance[] = [
  {
    id: "ceiling-fan",
    name: "Ceiling Fan",
    watts: 65,
    icon: "mode_fan",
    category: "essential",
    description: "Essential cooling airflow",
    tags: ["essential", "cooling"],
    variants: [
      { label: "Standard (75W)", watts: 75 },
      { label: "Inverter BLDC (50W)", watts: 50 },
      { label: "I'm Not Sure (~65W)", watts: 65 },
    ],
  },
  {
    id: "dc-fan",
    name: "DC Fan (12V)",
    watts: 35,
    icon: "toys_fan",
    category: "essential",
    description: "Low draw high efficiency",
    tags: ["essential", "cooling"],
    variants: [
      { label: "Energy Saver (~35W)", watts: 35 },
      { label: "High CFM (~40W)", watts: 40 },
      { label: "I'm Not Sure (~35W)", watts: 35 },
    ],
  },
  {
    id: "pedestal-fan",
    name: "Pedestal Fan",
    watts: 60,
    icon: "cyclone",
    category: "essential",
    description: "Floor standing directional",
    tags: ["cooling"],
    variants: [
      { label: "Standard (~60W)", watts: 60 },
      { label: "High Speed (~90W)", watts: 90 },
      { label: "I'm Not Sure (~75W)", watts: 75 },
    ],
  },
  {
    id: "led-bulb",
    name: "LED Bulb",
    watts: 12,
    icon: "lightbulb",
    category: "essential",
    description: "General room illumination",
    tags: ["essential"],
    variants: [
      { label: "Energy Saver (9W)", watts: 9 },
      { label: "Bright Room (18W)", watts: 18 },
      { label: "I'm Not Sure (~12W)", watts: 12 },
    ],
  },
  {
    id: "tube-light",
    name: "Tube Light",
    watts: 18,
    icon: "fluorescent",
    category: "essential",
    description: "Lounge & corridor lighting",
    tags: ["essential"],
    variants: [
      { label: "T8 LED (18W)", watts: 18 },
      { label: "Conventional Rod (40W)", watts: 40 },
      { label: "I'm Not Sure (~25W)", watts: 25 },
    ],
  },
  {
    id: "refrigerator",
    name: "Refrigerator",
    watts: 120,
    icon: "kitchen",
    category: "comfort",
    description: "Food preservation load",
    tags: ["kitchen", "heavy"],
    variants: [
      { label: "Inverter Fridge (~120W Avg)", watts: 120 },
      { label: "Direct Cool Standard (~200W)", watts: 200 },
      { label: "I'm Not Sure (~150W)", watts: 150 },
    ],
  },
  {
    id: "smart-tv",
    name: "LED TV",
    watts: 55,
    icon: "tv",
    category: "comfort",
    description: "Entertainment & news",
    tags: ["essential"],
    variants: [
      { label: "32 to 43 Inch (~55W)", watts: 55 },
      { label: "55 Inch and Above 4K (~95W)", watts: 95 },
      { label: "I'm Not Sure (~70W)", watts: 70 },
    ],
  },
  {
    id: "wifi-router",
    name: "Wi-Fi Router",
    watts: 15,
    icon: "router",
    category: "essential",
    description: "Fiber ONU & Dual-Band",
    tags: ["essential"],
    variants: [
      { label: "Fiber / 4G Router (~15W)", watts: 15 },
      { label: "High Gain Mesh (~25W)", watts: 25 },
      { label: "I'm Not Sure (~15W)", watts: 15 },
    ],
  },
  {
    id: "laptop",
    name: "Laptop",
    watts: 65,
    icon: "laptop_mac",
    category: "essential",
    description: "Workstation / MacBook",
    tags: ["essential"],
    variants: [
      { label: "Work / Office (~65W)", watts: 65 },
      { label: "Performance / Gaming (~100W)", watts: 100 },
      { label: "I'm Not Sure (~65W)", watts: 65 },
    ],
  },
  {
    id: "mobile-phone",
    name: "Mobile Phone",
    watts: 20,
    icon: "smartphone",
    category: "essential",
    description: "USB Fast Charging",
    tags: ["essential"],
    variants: [
      { label: "Fast Charger (~20W)", watts: 20 },
      { label: "Ultra Fast PD (~33W)", watts: 33 },
      { label: "I'm Not Sure (~20W)", watts: 20 },
    ],
  },
  {
    id: "water-pump",
    name: "Water Pump",
    watts: 400,
    icon: "water",
    category: "heavy",
    description: "Requires high startup surge",
    tags: ["kitchen", "heavy"],
    variants: [
      { label: "0.5 HP Motor (~400W)", watts: 400 },
      { label: "1.0 HP Motor (~750W)", watts: 750 },
      { label: "I'm Not Sure (~500W)", watts: 500 },
    ],
  },
  {
    id: "air-conditioner",
    name: "Air Conditioner",
    watts: 800,
    icon: "severe_cold",
    category: "heavy",
    description: "Inverter compressor load",
    tags: ["cooling", "heavy"],
    variants: [
      { label: "1.0 Ton Inverter (~800W)", watts: 800 },
      { label: "1.5 Ton Inverter Eco (~1,100W)", watts: 1100 },
      { label: "I'm Not Sure (~950W)", watts: 950 },
    ],
  },
];
