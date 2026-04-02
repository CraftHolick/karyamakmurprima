import { Product } from "../types";

export const products: Product[] = [
  {
    id: "rubber-conveyor-belt",
    name: "Rubber Conveyor Belt",
    category: "Conveyor Solutions",
    price: 450,
    originalPrice: 600,
    image:
      "https://images.unsplash.com/photo-1565106430482-8f6e74349ca1?auto=format&fit=crop&q=80&w=400",
    description:
      "High-quality rubber conveyor belt designed for heavy-duty industrial applications. Provides excellent durability and resistance to wear and tear.",
    rating: 4.8,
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
    category: "Heavy Duty",
    price: 850,
    originalPrice: 1000,
    image:
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=400",
    description:
      "Steelcord reinforced conveyor belt for long-distance and high-tension material handling. Ideal for mining and large-scale industrial plants.",
    rating: 4.9,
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
    category: "Mining & Industrial",
    price: 350,
    originalPrice: 450,
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=400",
    description:
      "Flame-resistant solid woven conveyor belt specifically designed for underground mining applications where safety is paramount.",
    rating: 4.7,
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
    category: "Fluid Handling",
    price: 1200,
    originalPrice: 1500,
    image:
      "https://images.unsplash.com/photo-1530124566582-aa37dd159a76?auto=format&fit=crop&q=80&w=400",
    description:
      "Air-Operated Double-Diaphragm (AODD) pump from Wilden. Versatile and reliable for handling a wide range of fluids, including corrosive and abrasive materials.",
    rating: 4.9,
    reviews: 210,
    stock: "In Stock",
    tags: ["Pump", "Fluid Handling", "Wilden"],
    specs: {
      Type: "AODD",
      "Max Flow Rate": "Up to 1000 LPM",
      Material: "Aluminum/Stainless Steel",
      "Air Pressure": "Max 8.6 Bar",
    },
  },
  {
    id: "blagdon-valve-pump",
    name: "Blagdon Valve Pump",
    category: "Pumping Systems",
    price: 950,
    originalPrice: 1100,
    image:
      "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=400",
    description:
      "Blagdon air-operated diaphragm pumps are known for their robust design and ability to handle difficult fluids in demanding environments.",
    rating: 4.6,
    reviews: 42,
    stock: "In Stock",
    tags: ["Pump", "Industrial", "Blagdon"],
    specs: {
      "Suction Lift": "Up to 6m",
      "Solids Handling": "Up to 6mm",
      Temperature: "Max 100°C",
      "Port Size": '1/2" - 3"',
    },
  },
  {
    id: "motor-gearbox",
    name: "Motor & Gearbox",
    category: "Power Transmission",
    price: 550,
    originalPrice: 700,
    image:
      "https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?auto=format&fit=crop&q=80&w=400",
    description:
      "High-efficiency electric motor coupled with a precision gearbox for optimal power transmission in industrial machinery.",
    rating: 4.8,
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
    name: "Industrial Inverter",
    category: "Drives & Control",
    price: 300,
    originalPrice: 400,
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=400",
    description:
      "Variable Frequency Drive (VFD) for precise control of motor speed and torque, leading to significant energy savings and process optimization.",
    rating: 4.7,
    reviews: 92,
    stock: "In Stock",
    tags: ["Control", "Inverter", "VFD"],
    specs: {
      "Input Voltage": "380V - 480V",
      "Output Frequency": "0 - 400Hz",
      "Control Mode": "Vector/V/F",
      Communication: "Modbus/Profibus",
    },
  },
];
