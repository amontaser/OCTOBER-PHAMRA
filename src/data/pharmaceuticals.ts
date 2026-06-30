// Pharmaceutical product catalog. Images are CDN-hosted asset pointers.
const modules = import.meta.glob("../assets/pharma/*.asset.json", {
  eager: true,
  import: "default",
}) as Record<string, { url: string }>;

const imgs: string[] = Object.keys(modules)
  .sort()
  .map((k) => modules[k].url);

export interface PharmaProduct {
  name: string;
  form: string;
  ingredients: string;
  reg: string;
  image: string;
}

const raw: Array<Omit<PharmaProduct, "image">> = [
  { name: "Armodacure 150 mg", form: "tablets", ingredients: "Armodafinil 150 mg", reg: "31626/2023" },
  { name: "Actifast", form: "Sachets", ingredients: "Diclofenac potassium 50 mg", reg: "26034/2009" },
  { name: "Actifast 50 mg F.C", form: "tabs.", ingredients: "Diclofenac potassium 50 mg", reg: "26324/2019" },
  { name: "Basebone F.C.", form: "Tablet", ingredients: "Alendronic acid 70 mg + Vitamin D3 (500000 IU/gm) eq. 70 mcg cholecalciferol", reg: "29747/2022" },
  { name: "Bradipect 5 mg F.C.", form: "Tablet", ingredients: "Ivabradine 5 mg", reg: "27284/2019" },
  { name: "Bradipect 7.5 mg F.C.", form: "Tablet", ingredients: "Ivabradine 7.5 mg", reg: "27285/2019" },
  { name: "Brain-ox 30 mg S.R", form: "Capsule", ingredients: "Vincamine 30 mg", reg: "24157/2021" },
  { name: "Bromocriptine 2.5 mg", form: "Tablet", ingredients: "Bromocriptine Mesylate 2.87 eq.to Bromocriptin 2.5 mg", reg: "28895/2021" },
  { name: "Bronchopro 7.5 mg / ml", form: "oral solution", ingredients: "Ambroxol HCL 7.5 mg / ml", reg: "22973/2003" },
  { name: "Bronchopro 75 mg Retard", form: "Capsule", ingredients: "Ambroxol Hcl 75 mg", reg: "19593/2023" },
  { name: "Bronchopro", form: "Syrup", ingredients: "Ambroxol HCL 15 mg / 5 ml", reg: "21635/2014" },
  { name: "Collomak", form: "topical Solution", ingredients: "Salicylic acid 2 g + Lactic acid 0.5 g + Polidocanol 0.2 g / 10 g", reg: "21870/2019" },
  { name: "Carledopa plus", form: "F.C tab.", ingredients: "carbidopa 25 mg + levodopa 100 mg + Entacapone 200 mg", reg: "30391/2022" },
  { name: "Clindam 150 mg", form: "capsules", ingredients: "Clindamycin 150 mg", reg: "20348/2011" },
  { name: "Clindam 300 mg", form: "capsules", ingredients: "Clindamycin 300 mg", reg: "20372/2011" },
  { name: "Diabetonorm 45 mg", form: "Tablet", ingredients: "Pioglitazone 45 mg", reg: "24903/2021" },
  { name: "Dimra 50/500 mg", form: "f.c Tablet", ingredients: "Diclofenac potassium 50 mg + methocarbamol 500 mg", reg: "23653/2005" },
  { name: "Dessantaxine E.R.", form: "F.C. tab.", ingredients: "Desvenlafaxine 50 mg", reg: "32442/2024" },
  { name: "Erectoback 20 mg", form: "F.C tablets", ingredients: "Tadalafil 20 mg", reg: "31846/2023" },
  { name: "Erectoback 10 mg", form: "F.C tablets", ingredients: "Tadalafil 10 mg", reg: "36001/2022" },
  { name: "Erectoback 5 mg", form: "F.C tablets", ingredients: "Tadalafil 5 mg", reg: "36000/2022" },
  { name: "Enalapril maleate 20 mg", form: "Tablet", ingredients: "Enalapril maleate 20 mg", reg: "475/2021" },
  { name: "Famalzyl 8 mg", form: "F.C Tablet", ingredients: "Galantamine Hydrobromide 10.25 mg eq.to Galantamine 8 mg", reg: "29297/2021" },
  { name: "Famalzyl 4 mg", form: "oral solu.", ingredients: "Galantamine Hydrobromide 5.126 mg eq.to Galantamine 4 mg/ml", reg: "30593/2023" },
  { name: "Fastcure 10 mg", form: "capsule", ingredients: "Omeprazole 10 mg", reg: "31061/2023" },
  { name: "Fastcure 20 mg", form: "Capsule", ingredients: "Omeprazole 20 mg", reg: "24326/05" },
  { name: "Fastcure 40 mg", form: "Capsule", ingredients: "Omeprazole 40 mg", reg: "25603/2023" },
  { name: "Glucoless 4 mg", form: "Tablet", ingredients: "Glimepiride 4 mg", reg: "26904/2010" },
  { name: "Goutyless 500 / 0.5 mg", form: "Tablet", ingredients: "Probenecid 500 mg + Colchicine 0.5 mg", reg: "27888/2021" },
  { name: "Isomak Retard 20 mg", form: "Capsule", ingredients: "Isosorbide dinitrate 20 mg", reg: "23415/2004" },
  { name: "Isomak Retard 40 mg", form: "Capsule", ingredients: "Isosorbide dinitrate 40 mg", reg: "23306/2004" },
  { name: "Klarimix 250 mg", form: "F.C tablets", ingredients: "Clarithromycin 250 mg", reg: "20997/2014" },
  { name: "Klarimix 500 mg", form: "F.C tablets", ingredients: "Clarithromycin 500 mg", reg: "20932/2000" },
  { name: "Larypro lozenges", form: "Tablet", ingredients: "Lysozyme-HCL 10 mg + Dequalinium chloride 0.25 mg", reg: "24325/05" },
  { name: "Lipidnorm Co F.C.", form: "Tablet", ingredients: "Ezetimibe 10 mg + Simvastatin 10 mg", reg: "27678/2021" },
  { name: "Lipidnorm 10 mg", form: "Tablet", ingredients: "Ezetimibe 10 mg", reg: "27677/2021" },
  { name: "Monomak 20 mg", form: "Tablet", ingredients: "Isosorbide-5-nitrate 20 mg", reg: "22694/2017" },
  { name: "Monomak 40 mg", form: "Tablet", ingredients: "Isosorbide-5-nitrate 40 mg", reg: "23285/2004" },
  { name: "Monomak Depot 100 mg", form: "Tablet", ingredients: "Isosorbide-5-nitrate 100 mg", reg: "24121/2005" },
  { name: "Mixderm", form: "Cream", ingredients: "Betamethason 0.5 mg + Tolnaftate 10 mg + Gentamicin 1 mg + clioquinol 10 mg", reg: "21035/2013" },
  { name: "Mixderm", form: "Cream", ingredients: "Betamethason 0.5 mg + Tolnaftate 10 mg + Gentamicin 1 mg + clioquinol 10 mg", reg: "21035/2013" },
  { name: "Nitromak Retard 5 mg", form: "Capsule", ingredients: "Nitroglycerin 5 mg", reg: "25080/2023" },
  { name: "Nitromak Retard 2.5 mg", form: "Capsule", ingredients: "Nitroglycerin 2.5 mg", reg: "23965/05" },
  { name: "Octoconval 300 mg", form: "capsules", ingredients: "Gabapentin 300 mg", reg: "36324/2023" },
  { name: "Octoconval 100 mg", form: "capsules", ingredients: "Gabapentin 100 mg", reg: "36323/2023" },
  { name: "Octoconval 800 mg", form: "F.C. Tablet", ingredients: "Gabapentin 800 mg", reg: "29943/2022" },
  { name: "Octovent 4 mg C.R.", form: "Tablet", ingredients: "Salbutamol 4 mg", reg: "24490/2024" },
  { name: "Octovent plus", form: "Syrup", ingredients: "salbutamol 2 mg + guaifenesin 50 mg", reg: "23954/2022" },
  { name: "Octozac 20 mg", form: "Capsule", ingredients: "Fluoxetine 20 mg", reg: "24139/05" },
  { name: "Octozinc 25 mg", form: "Capsule", ingredients: "Elemental Zinc 25 mg", reg: "22650/2003" },
  { name: "Onced 5 mg", form: "Tablet", ingredients: "Torsemide 5 mg", reg: "29327/2021" },
  { name: "Octozinreef", form: "capsules", ingredients: "Olanzapine 6 mg + Fluoxetine (as Hcl) 25 mg", reg: "31367/2022" },
  { name: "Olmepinzide", form: "F.C. tab.", ingredients: "Amlodipine 5 mg + Hydrochlorothiazide 12.5 mg + Olmesartan 20 mg", reg: "31804/2023" },
  { name: "Orlistat 120 mg", form: "capsules", ingredients: "Orlistat 120 mg", reg: "25446/2025" },
  { name: "Onced 10 mg", form: "tab.", ingredients: "Torsemide 10 mg", reg: "32624/2024" },
  { name: "Onced 20 mg", form: "tab.", ingredients: "Torsemide 20 mg", reg: "32625/2024" },
  { name: "Pectipro", form: "oral suspension", ingredients: "Benproperine 300 mg / 100 gm", reg: "23185/2004" },
  { name: "Prostat 5 mg", form: "F.C. Tablet", ingredients: "Finasteride 5 mg", reg: "22627/2003" },
  { name: "Protostop 500 mg", form: "F.C. Tablet", ingredients: "Nitazoxanide 500 mg", reg: "26191/2009" },
  { name: "Pronto Plus", form: "Tablet", ingredients: "Paracetamol 400 mg + Caffeine 50 mg", reg: "21492/2017" },
  { name: "Rhinopro", form: "oral suspension", ingredients: "Pseudoephedrine HCL 540 mg + Carbinoxamine 24 mg / 90 ml", reg: "24498/2023" },
  { name: "Rhinopro 20 / 4 mg", form: "S.R. Capsule", ingredients: "Phenylephrine HCL 20 mg + Carbinoxamine maleate 4 mg", reg: "23097/2004" },
  { name: "Rhinotus", form: "oral suspension", ingredients: "Dextromethorphan 90 mg + Pseudoephedrine HCL 540 mg + Carbinoxamine 24 mg / 90 ml", reg: "24497/2023" },
  { name: "Safinozol 50 mg", form: "F.C tablets", ingredients: "Safinamide (as mesylate) 50 mg", reg: "34641/2021" },
  { name: "Safinozol 100 mg", form: "F.C tablets", ingredients: "Safinamide (as mesylate) 100 mg", reg: "34642/2021" },
  { name: "Sarcozide", form: "Tablet", ingredients: "Candesartan cilexetil 16 mg + Hydrochlorothiazide 12.5", reg: "26624/2010" },
  { name: "Sleep Aid 10 mg", form: "Tablet", ingredients: "zaleplon 10 mg", reg: "25079/2007" },
  { name: "Sleep Aid 5 mg", form: "Tablet", ingredients: "zaleplon 5 mg", reg: "24932/2006" },
  { name: "Siloprostate 8 mg", form: "caps.", ingredients: "Silodosin 8 mg", reg: "36673/2023" },
  { name: "Siloprostate 4 mg", form: "caps.", ingredients: "Silodosin 4 mg", reg: "30764/2015" },
  { name: "Thiazopril", form: "Tablet", ingredients: "Enalapril maleate 20 mg + hydrochlorothiazide 12.5 mg", reg: "18879/2007" },
  { name: "Famichew", form: "chewable Tablet", ingredients: "Famotidine 10 mg, Calcium Carbonate 800 mg, Magnesium Hydroxide 165 mg", reg: "29127/2013" },
  { name: "Utrocare 100 mg", form: "soft gelatin Capsule", ingredients: "Micronized Progesterone 100 mg", reg: "24006/2019" },
  { name: "Utrocare 200 mg", form: "soft gelatin Capsule", ingredients: "Micronized Progesterone 200 mg", reg: "32956/2018" },
  { name: "Vasocare 400 mg", form: "S.R tab.", ingredients: "Pentoxifylline 400 mg", reg: "20505/2014" },
  { name: "Viracure 200 mg", form: "Capsule", ingredients: "Ribavirin 200 mg", reg: "19143/2007" },
  { name: "Viracure 400 mg", form: "Capsule", ingredients: "Ribavirin 400 mg", reg: "19170/2007" },
  { name: "Zegapets 5 mg", form: "F.C tab.", ingredients: "Dapagliflozin 5 mg", reg: "32382/2017" },
  { name: "Zathrotrue 500 mg", form: "F.C. Tabet", ingredients: "Azithromycin 500 mg", reg: "28171/2012" },
  { name: "Zathrotrue 500 mg", form: "F.C. Tabet", ingredients: "Azithromycin 500 mg", reg: "28171/2012" },
];

export const PHARMACEUTICAL_PRODUCTS: PharmaProduct[] = raw.map((p, i) => ({
  ...p,
  image: imgs[i],
}));
