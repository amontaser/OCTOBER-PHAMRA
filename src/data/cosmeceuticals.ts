import c1 from "../assets/cosmeceuticals/c001.jpg.asset.json";
import c2 from "../assets/cosmeceuticals/c002.jpg.asset.json";
import type { PharmaProduct } from "./pharmaceuticals";

export const COSMECEUTICAL_PRODUCTS: PharmaProduct[] = [
  {
    name: "October pharma Panthenol 2%",
    form: "Cream",
    ingredients: "panthenol 2%",
    reg: "",
    image: c1.url,
  },
  {
    name: "October pharma Panthenol 5%",
    form: "Cream",
    ingredients: "panthenol 5%",
    reg: "",
    image: c2.url,
  },
];
