import s1 from "../assets/supplements/s001.jpg.asset.json";
import s2 from "../assets/supplements/s002.jpg.asset.json";
import type { PharmaProduct } from "./pharmaceuticals";

export const SUPPLEMENT_PRODUCTS: PharmaProduct[] = [
  {
    name: "Acti-Folic 1 mg",
    form: "tablets",
    ingredients: "L-Methyl folate calcium 1 mg",
    reg: "272/2020",
    image: s1.url,
  },
  {
    name: "Apifortyl",
    form: "Capsule",
    ingredients: "Multi Vitamins & Minerals",
    reg: "",
    image: s2.url,
  },
];
