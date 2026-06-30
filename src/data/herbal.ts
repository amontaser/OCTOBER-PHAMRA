import h1 from "../assets/herbal/h001.jpg.asset.json";
import h2 from "../assets/herbal/h002.jpg.asset.json";
import type { PharmaProduct } from "./pharmaceuticals";

export const HERBAL_PRODUCTS: PharmaProduct[] = [
  {
    name: "Biostrong",
    form: "S.G Capsule",
    ingredients: "Royal jelly 500 mg + Ginseng 100 mg + Wheat germ oil 400 mg",
    reg: "248H/2023",
    image: h1.url,
  },
  {
    name: "Prostacure 50 mg",
    form: "Capsule",
    ingredients: "Pygeum africanum extract 50 mg",
    reg: "474H/2025",
    image: h2.url,
  },
];
