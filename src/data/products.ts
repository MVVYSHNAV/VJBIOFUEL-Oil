export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  tagline: string;
  category: string;
  specs: ProductSpec[];
  applications: string[];
}

export const products: Product[] = [
  {
    id: "ldo",
    name: "Light Diesel Oil (LDO)",
    tagline: "Industrial-Grade Refined Energy",
    description: "Our LDO is a high-quality blend of distillate components and residual oils, optimized for industrial furnaces, boilers, and specialized engines.",
    category: "Biofuels",
    specs: [
      { label: "Flash Point", value: "> 66°C" },
      { label: "Viscosity @ 40°C", value: "2.0 - 15.0 cSt" },
      { label: "Sulfur Content", value: "< 1.5%" },
      { label: "Water Content", value: "< 0.25%" },
      { label: "Sediment", value: "< 0.1%" }
    ],
    applications: [
      "Industrial Furnaces",
      "Steam Boilers",
      "Agricultural Pumps",
      "Power Generation",
      "Heating Systems"
    ]
  },
  {
    id: "biofuel",
    name: "VJ Sustainable Biofuel",
    tagline: "Eco-Friendly Power for a Greener Tomorrow",
    description: "A premium biofuel derived from recycled vegetable and industrial oils, offering a significant reduction in carbon footprint compared to traditional fossil fuels.",
    category: "Sustainable",
    specs: [
      { label: "Flash Point", value: "> 130°C" },
      { label: "Viscosity @ 40°C", value: "3.5 - 5.0 cSt" },
      { label: "Cetane Number", value: "> 51" },
      { label: "Glycerin Content", value: "< 0.02%" },
      { label: "Acid Value", value: "< 0.50 mg KOH/g" }
    ],
    applications: [
      "Commercial Fleet",
      "Power Generators",
      "Marine Engines",
      "Industrial Burners",
      "Public Transportation"
    ]
  }
];
