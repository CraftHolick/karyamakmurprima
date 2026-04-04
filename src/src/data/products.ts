import { Product } from "../types";

export const products: Product[] = [
  {
    id: "rubber-conveyor-belt",
    name: "Rubber Conveyor Belt",
    category: "Conveyor Continental",
    price: 450,
    originalPrice: 600,
    image: "/Image/Products/Rubber-Conveyor-Belt.png",
    images: [
      "/Image/Products/Wilden-Pump-AODD.png",
      "/Image/Products/ProFloShiftSeries.png",
    ],
    description:
      "High-quality rubber conveyor belt designed for heavy-duty industrial applications. Provides excellent durability and resistance to wear and tear.",
    rating: 4.8,
    brandLogo: "/Image/Products/ContinentalLogo.png",
    reviews: 124,
    stock: "In Stock",
    tags: ["Industrial", "Conveyor", "Rubber"],
    specs: {
      Material: "Natural Rubber",
      Width: "500mm - 2000mm",
      "Tensile Strength": "10MPa - 25MPa",
      "Heat Resistance": "Up to 120°C",
    },
  },
  {
    id: "steelcord-conveyor-belt",
    name: "Steelcord Conveyor Belt",
    category: "Conveyor Continental",
    price: 850,
    originalPrice: 1000,
    image: "/Image/Products/Steelcord-Conveyor-Belt.png",
    images: [
      "/Image/Products/Wilden-Pump-AODD.png",
      "/Image/Products/ProFloShiftSeries.png",
    ],
    description:
      "Steelcord reinforced conveyor belt for long-distance and high-tension material handling. Ideal for mining and large-scale industrial plants.",
    rating: 4.9,
    brandLogo: "/Image/Products/ContinentalLogo.png",
    reviews: 85,
    stock: "In Stock",
    tags: ["Mining", "Heavy Duty", "Steelcord"],
    specs: {
      Reinforcement: "Steel Cord",
      Elongation: "Low",
      "Impact Resistance": "High",
      Standard: "DIN 22131",
    },
  },
  {
    id: "solid-woven-conveyor-belt",
    name: "Solid Woven Conveyor Belt",
    category: "Conveyor Continental",
    price: 350,
    originalPrice: 450,
    image: "/Image/Products/Solid-Woven-Conveyor-Belt.png",
    images: [
      "/Image/Products/Wilden-Pump-AODD.png",
      "/Image/Products/ProFloShiftSeries.png",
    ],
    description:
      "Flame-resistant solid woven conveyor belt specifically designed for underground mining applications where safety is paramount.",
    rating: 4.7,
    brandLogo: "/Image/Products/ContinentalLogo.png",
    reviews: 56,
    stock: "In Stock",
    tags: ["Mining", "Safety", "Flame Resistant"],
    specs: {
      Cover: "PVC/PVG",
      "Fire Resistance": "Excellent",
      Width: "Up to 1600mm",
      Application: "Underground Mining",
    },
  },
  {
    id: "wilden-pump-aodd",
    name: "Wilden Pump AODD",
    category: "Wilden Pumps",
    price: 1200,
    originalPrice: 1500,
    image: "/Image/Products/Wilden-Pump-AODD.png",
    images: [
      "/Image/Products/Wilden-Pump-AODD.png",
      "/Image/Products/ProFloShiftSeries.png",
    ],
    description:
      "Air-Operated Double-Diaphragm (AODD) pump from Wilden. Versatile and reliable for handling a wide range of fluids, including corrosive and abrasive materials.",
    rating: 4.9,
    brandLogo: "/Image/Products/WildenLogo.png",
    reviews: 210,
    stock: "In Stock",
    tags: ["Pump", "Wilden Pump", "Wilden"],
    specs: {
      Type: "AODD",
      "Max Flow Rate": "Up to 1000 LPM",
      Material: "Aluminum/Stainless Steel",
      "Air Pressure": "Max 8.6 Bar",
    },
  },
  {
    id: "Turbo-Flo-Pump",
    name: "Turbo-Flo™ Utility Pumps",
    category: "Turbo-Flo Pump",
    price: 300,
    originalPrice: 400,
    image: "/Image/Products/Turbo-Flo-Pump.png",
    images: [
      "/Image/Products/Turbo-Flo-Pump.png",
      "/Image/Products/TurboFloPump.png",
    ],
    description:
      "Wilden menyebut Turbo-Flo sebagai ADS pertama yang berasal dari industri AODD. Lini ini ditekankan untuk long life, easy serviceability, cost effective, dan cocok ketika kualitas compressed air kurang baik; namun Wilden juga menegaskan Turbo-Flo memerlukan lubrication/oil untuk beroperasi dengan benar.",

    specs: {
      "Turbo-Flo": `T4 — 38 mm (1-1/2")
T8 — 51 mm (2")
T15 — 76 mm (3")
T20 — 102 mm (4")`,
    },
    rating: 4.7,
    brandLogo: "/Image/Products/WelthLogo.png",
    reviews: 92,
    stock: "In Stock",
    tags: ["Control", "Inverter", "VFD"],
  },
  {
    id: "blagdon-valve-pump",
    name: "Blagdon Pump",
    category: "Blagdon Pumps",
    price: 950,
    originalPrice: 1100,
    image: "/Image/Products/Blagdon-Valve-Pump.png",
    description:
      "Blagdon air-operated diaphragm pumps are known for their robust design and ability to handle difficult fluids in demanding environments.",
    rating: 4.6,
    brandLogo: "/Image/Products/BlagdonLogo.png",
    reviews: 42,
    stock: "In Stock",
    tags: ["Pump", "Blagdon Pumps", "Blagdon"],
    specs: {
      "Suction Lift": "Up to 6m",
      "Solids Handling": "Up to 6mm",
      Temperature: "Max 100°C",
      "Port Size": '1/2" - 3"',
    },
  },

  {
    id: "motor-gearbox",
    name: "Gearbox motive",
    category: "Gearbox motive",
    price: 550,
    originalPrice: 700,
    image: "/Image/Products/Motive.png",
    images: [
      "/Image/Products/Wilden-Pump-AODD.png",
      "/Image/Products/ProFloShiftSeries.png",
    ],
    description:
      "High-efficiency electric motor coupled with a precision gearbox for optimal power transmission in industrial machinery.",
    rating: 4.8,
    brandLogo: "/Image/Products/MotiveLogo.png",
    reviews: 135,
    stock: "In Stock",
    tags: ["Power", "Motor", "Gearbox"],
    specs: {
      Power: "0.37kW - 200kW",
      Ratio: "Customizable",
      Mounting: "Foot/Flange",
      Efficiency: "IE3",
    },
  },

  {
    id: "industrial-inverter",
    name: "Gearbox welth",
    category: "Gearbox welth",
    price: 300,
    originalPrice: 400,
    image: "/Image/Products/Welth.png",
    images: [
      "/Image/Products/Wilden-Pump-AODD.png",
      "/Image/Products/ProFloShiftSeries.png",
    ],
    description:
      "Pro-Flo® SHIFT Series adalah lini ADS premium Wilden dengan optimasi konsumsi udara tanpa mengurangi flow rate. Hingga 60% penghematan udara dan hingga 34% flow lebih besar dibanding teknologi kompetitor.",

    specs: {
      "Bolted Metal": `PS220/PS230 — 25 mm (1")
PS420/PS430 — 38 mm (1-1/2")
PS820/PS830 — 51 mm (2")
PS1520/PS1530 — 76 mm (3")`,
      "Clamped Metal": `PS1 — 13 mm (1/2")
PS4 — 38 mm (1-1/2")
PS8 — 51 mm (2")
PS15 — 76 mm (3")
PS20 — 102 mm (4")`,
      "Bolted Plastic": `PS25 — 6 mm (1/4")
PS400 — 38 mm (1-1/2")
PS800 — 51 mm (2")
PS1500 — 76 mm (3")`,
      "Clamped Plastic": `PS4 — 38 mm (1-1/2")
PS8 — 51 mm (2")`,
    },
    rating: 4.7,
    brandLogo: "/Image/Products/WelthLogo.png",
    reviews: 92,
    stock: "In Stock",
    tags: ["Control", "Inverter", "VFD"],
  },
];
