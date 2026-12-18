export type ProductCategory =
  | "Biostimulant Series"
  | "Beneficial Elemental Fertiliser"
  | "Micronutrient Fertilisers"
  | "Biopesticides"
  | "Biofertilizers"
  | "Adjuvant"
  | "Speciality NPK and Micronutrient Fertilizer"
  | "Nutrient Based Plant Protector"
  | "Insecticides & Pesticides";

export type Product = {
  id: string;
  slug: string;
  name: string;
  displayName: string;
  category: ProductCategory;
  image: string;
  description: string;
  composition: string;
  benefits: string[];
  applicationMethod: string;
  dosage: string;
  packSizes: string[];
  crops: string[];
  sourceConflicts: string[];
  handlingNotes: string[];
};

export const productCategories: ProductCategory[] = ["Micronutrient Fertilisers","Beneficial Elemental Fertiliser","Speciality NPK and Micronutrient Fertilizer","Nutrient Based Plant Protector","Biostimulant Series","Biofertilizers","Biopesticides","Adjuvant","Insecticides & Pesticides"];

export const products: Product[] = [
  {
    "id": "/media/products/1-stroke.webp",
    "slug": "1-stroke",
    "name": "1 Stroke",
    "displayName": "1 Stroke",
    "category": "Biostimulant Series",
    "image": "/media/products/catalogue/1-stroke.webp",
    "description": "1 Stroke is a protein-hydrolysate product that supports flower initiation, fruit setting, vegetative growth, crop yield, product quality and chlorophyll content.",
    "composition": "Protein hydrolysate: 10%.",
    "benefits": [],
    "applicationMethod": "Spray.",
    "dosage": "0.25 ml per liter of water.",
    "packSizes": [
      "7 ml",
      "50 ml",
      "100 ml",
      "250 ml"
    ],
    "crops": [],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/biostim-ascopower-220.webp",
    "slug": "biostim-ascopower-220",
    "name": "Biostim Ascopower 220",
    "displayName": "Biostim Ascopower 220",
    "category": "Biostimulant Series",
    "image": "/media/products/catalogue/biostim-ascopower-220.webp",
    "description": "Biostim Ascopower 220 is a seaweed-extract biostimulant derived from Ascophyllum nodosum that supports natural plant hormones and plant growth.",
    "composition": "Ascophyllum nodosum: 22%.",
    "benefits": [
      "Stronger roots and improved nutrient and water uptake.",
      "Supports cytokinin levels, flower initiation, cell division and elongation, fruit size, colour and shelf life."
    ],
    "applicationMethod": "Foliar spray.",
    "dosage": "2–2.5 ml per liter of water.",
    "packSizes": [
      "250 ml",
      "500 ml",
      "1 L"
    ],
    "crops": [],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/biostim-biocombi-mix.webp",
    "slug": "biostim-biocombi-mix",
    "name": "Biostim Biocombi Mix",
    "displayName": "Biostim Biocombi Mix",
    "category": "Biostimulant Series",
    "image": "/media/products/catalogue/biostim-biocombi-mix.webp",
    "description": "Biostim BIOCombi Mix is a liquid mixture of seaweed extract, protein hydrolysate and humic acid that supports root growth, stress tolerance, flowering, fruit set, crop quality, yield and soil health.",
    "composition": "Mixture of seaweed extract, protein hydrolysate and humic acid (liquid).",
    "benefits": [
      "Improved nutrient availability, beneficial microbial activity, soil structure and fertility.",
      "Contains natural auxins, cytokinins and gibberellins that support cell division and elongation."
    ],
    "applicationMethod": "Foliar spray.",
    "dosage": "2–2.5 ml per liter of water.",
    "packSizes": [
      "250 ml",
      "500 ml",
      "1 L"
    ],
    "crops": [],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/biostim-florex-250.webp",
    "slug": "biostim-florex-250",
    "name": "Biostim Florex 250",
    "displayName": "Biostim Florex 250",
    "category": "Biostimulant Series",
    "image": "/media/products/catalogue/biostim-florex-250.webp",
    "description": "Biostim Florex 250 is an enzymatically hydrolysed protein plant-growth promoter containing free and oligopeptidic amino acids.",
    "composition": "Protein hydrolysates: 25%.",
    "benefits": [
      "Supports flowering in fruit and vegetable crops, fruit size and chlorophyll content."
    ],
    "applicationMethod": "Foliar spray.",
    "dosage": "2–2.5 ml per liter of water.",
    "packSizes": [
      "250 ml",
      "500 ml",
      "1 L"
    ],
    "crops": [],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/biostim-hf-power.webp",
    "slug": "biostim-hf-power",
    "name": "Biostim HF Power",
    "displayName": "Biostim HF Power",
    "category": "Biostimulant Series",
    "image": "/media/products/catalogue/biostim-hf-power.webp",
    "description": "Biostim HF Power is a concentrated aqueous mixture of humic and fulvic acid substances formulated from leonardite, for crops, fruits and ornamentals.",
    "composition": "Humic acid and fulvic acid: 19.5%.",
    "benefits": [
      "Has a natural acidic pH range of 3.5–5.5 and improves nutrient availability.",
      "Supports beneficial soil microorganisms and stronger, longer, more branched root systems."
    ],
    "applicationMethod": "Foliar spray.",
    "dosage": "2–2.5 ml per liter of water.",
    "packSizes": [
      "250 ml",
      "500 ml",
      "1 L"
    ],
    "crops": [],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/biostim-mark-850.webp",
    "slug": "biostim-mark-850",
    "name": "Biostim Mark 850",
    "displayName": "Biostim Mark 850",
    "category": "Biostimulant Series",
    "image": "/media/products/catalogue/biostim-mark-850.webp",
    "description": "Humic and fulvic acid 85% in a high-concentration organic biostimulant for soil amendment, foliar spray or fertigation.",
    "composition": "Humic acid and fulvic acid: 85%.",
    "benefits": [
      "Stronger root development, balanced soil pH, beneficial microbial activity, flowering, fruit set, development and marketable quality."
    ],
    "applicationMethod": "Spray and soil application via drip irrigation.",
    "dosage": "Spray: 2 g/L of water. Soil application: 500 g per acre via drip.",
    "packSizes": [
      "500 g",
      "1 kg"
    ],
    "crops": [],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/biostim-tripower.webp",
    "slug": "biostim-tripower",
    "name": "Biostim Tripower",
    "displayName": "Biostim Tripower",
    "category": "Biostimulant Series",
    "image": "/media/products/catalogue/biostim-tripower.webp",
    "description": "Biostim Tripower is a granule mixture of seaweed extract, protein hydrolysate and humic acid.",
    "composition": "Mixture of seaweed extract, protein hydrolysate and humic acid (granule).",
    "benefits": [
      "Improved soil condition and fertility, root development and nutrient absorption.",
      "Supports photosynthesis, plant growth, flowering, reduced flower and fruit shedding, yield and crop quality."
    ],
    "applicationMethod": "Broadcast soil application.",
    "dosage": "5 kg per acre by broadcast method; this may change depending on soil and crop type.",
    "packSizes": [
      "5 kg"
    ],
    "crops": [],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/d-more-grape.webp",
    "slug": "d-mor-grape",
    "name": "D-Mor Grape",
    "displayName": "D-Mor Grape",
    "category": "Biostimulant Series",
    "image": "/media/products/catalogue/d-mor-grape.webp",
    "description": "D-Mor Grape is a homobrassinolide 0.03% liquid formulation for grape crops.",
    "composition": "Homobrassinolide 0.03% liquid",
    "benefits": [
      "Supports cell division and elongation in grapes and helps increase berry diameter and grape size."
    ],
    "applicationMethod": "Spray",
    "dosage": "1 ml/L water.",
    "packSizes": [
      "250 ml",
      "500 ml",
      "1 L"
    ],
    "crops": [
      "grape"
    ],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/danziger-200000-power.webp",
    "slug": "danziger-200000-power",
    "name": "Danziger 200000 Power",
    "displayName": "Danziger 200000 Power",
    "category": "Biostimulant Series",
    "image": "/media/products/catalogue/danziger-200000-power.webp",
    "description": "Danziger 200000 Power is a botanical extract derived from basil, cottonseed and neem species. It acts as a natural repellent and antifeedant for chewing, biting and sucking insects and helps protect plants from wild animals.",
    "composition": "Basil oil (Eugenol): 5% w/v minimum; Tween 80: 6% w/v minimum; cotton seed oil: 89% w/v minimum; total: 100% w/v.",
    "benefits": [],
    "applicationMethod": "",
    "dosage": "",
    "packSizes": [],
    "crops": [],
    "sourceConflicts": [],
    "handlingNotes": [
      "Wear a safety mask and gloves when handling and applying this product."
    ]
  },
  {
    "id": "/media/products/exporter.webp",
    "slug": "exporter",
    "name": "Exporter",
    "displayName": "Exporter",
    "category": "Biostimulant Series",
    "image": "/media/products/catalogue/exporter.webp",
    "description": "A botanical insecticide formulation based on Pongamia pinnata oil. The brochure lists use against sucking pests including thrips, whitefly and mites.",
    "composition": "Pongamia pinnata oil 5% EC.",
    "benefits": [],
    "applicationMethod": "Spray.",
    "dosage": "1.5 ml/L water.",
    "packSizes": [
      "100 ml",
      "250 ml",
      "500 ml",
      "1 L"
    ],
    "crops": [],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/neofert-beeosa.webp",
    "slug": "ferticrop-beeosa",
    "name": "FertiCrop Beeosa",
    "displayName": "FertiCrop Beeosa",
    "category": "Beneficial Elemental Fertiliser",
    "image": "/media/products/catalogue/ferticrop-beeosa.webp",
    "description": "A stabilized ortho-silicic-acid (OSA) 2% fertilizer that supports nutrient absorption, stress resistance and crop quality.",
    "composition": "Ortho silicic acid (OSA) 2%",
    "benefits": [
      "Supports nutrient absorption, stress resistance, crop quality and water balance."
    ],
    "applicationMethod": "Foliar spray",
    "dosage": "2–2.5 ml/L water; a jar test is recommended before mixing with other agrochemicals.",
    "packSizes": [
      "250 ml",
      "500 ml",
      "1 L"
    ],
    "crops": [],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/dhruv-ferticrop-ca-edta-9.webp",
    "slug": "ferticrop-ca-edta-9",
    "name": "FertiCrop Ca-EDTA 9%",
    "displayName": "FertiCrop Ca-EDTA 9%",
    "category": "Micronutrient Fertilisers",
    "image": "/media/products/catalogue/ferticrop-ca-edta-9.webp",
    "description": "Supports cell growth and reproductive development, including flower and fruit setting.",
    "composition": "Calcium (Ca) 9%, EDTA-chelated",
    "benefits": [
      "Supports cell elongation, cell division and reproductive-system growth.",
      "Increases flower and fruit setting.",
      "Helps address calcium and boron deficiencies."
    ],
    "applicationMethod": "Foliar spray; drip (soil application)",
    "dosage": "Foliar: 1–1.5 g/L water. Drip: 500 g–1 kg/acre; depends on soil type.",
    "packSizes": [
      "250 g",
      "500 g"
    ],
    "crops": [],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/ferticrop-calleed.webp",
    "slug": "ferticrop-calleed",
    "name": "FertiCrop Calleed",
    "displayName": "FertiCrop Calleed",
    "category": "Micronutrient Fertilisers",
    "image": "/media/products/catalogue/ferticrop-calleed.webp",
    "description": "Glycine-chelated calcium 6% to supplement calcium nutrition.",
    "composition": "Glycine-chelated calcium 6%",
    "benefits": [
      "Supports calcium uptake, stronger cell walls and improved fruit quality.",
      "Adequate calcium may help resist certain disorders in fruit and vegetable crops."
    ],
    "applicationMethod": "Foliar spray",
    "dosage": "1–1.5 ml/L water; apply at 21-day intervals during the crop cycle.",
    "packSizes": [
      "250 ml",
      "500 ml",
      "1 L"
    ],
    "crops": [],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/neofert-cazibo-essence-2.webp",
    "slug": "ferticrop-cazibo-essence",
    "name": "FertiCrop CAZIBO Essence",
    "displayName": "FertiCrop CAZIBO Essence",
    "category": "Micronutrient Fertilisers",
    "image": "/media/products/catalogue/ferticrop-cazibo-essence.webp",
    "description": "An amino-acid-chelated mixed micronutrient fertilizer that supports photosynthesis and crop yield.",
    "composition": "Amino-acid-chelated mixed micronutrient; regional w/v composition varies.",
    "benefits": [
      "Supports cell elongation, cell division and reproductive-system growth.",
      "Increases flower and fruit setting.",
      "Helps address zinc and boron deficiencies."
    ],
    "applicationMethod": "Foliar spray; drip (soil application)",
    "dosage": "Foliar: 1–1.5 g/L water. Drip: 500 g–1 kg/acre; depends on soil type.",
    "packSizes": [
      "300 g",
      "600 g"
    ],
    "crops": [],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/dhruv-ferticrop-cu-edta-12.webp",
    "slug": "ferticrop-cu-edta-12",
    "name": "FertiCrop Cu-EDTA 12%",
    "displayName": "FertiCrop Cu-EDTA 12%",
    "category": "Micronutrient Fertilisers",
    "image": "/media/products/catalogue/ferticrop-cu-edta-12.webp",
    "description": "Helps reduce copper deficiency, regulate plant metabolism and support cell-wall formation.",
    "composition": "Copper (Cu) 12%, EDTA-chelated; 100% water-soluble",
    "benefits": [
      "Helps reduce copper deficiency and regulate plant metabolism.",
      "Supports cell-wall formation.",
      "Helps increase growth, yield and crop quality."
    ],
    "applicationMethod": "Foliar spray; drip (soil application)",
    "dosage": "Foliar: 0.5–1 g/L water. Drip: 500 g–1 kg/acre; depends on soil type.",
    "packSizes": [
      "100 g",
      "250 g"
    ],
    "crops": [],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/ferticrop-glycobor.webp",
    "slug": "ferticrop-glycobor",
    "name": "FertiCrop Glycobor",
    "displayName": "FertiCrop Glycobor",
    "category": "Micronutrient Fertilisers",
    "image": "/media/products/catalogue/ferticrop-glycobor.webp",
    "description": "A glycine-chelated liquid boron fertilizer for plant growth and yield.",
    "composition": "Glycine-chelated boron 5%",
    "benefits": [
      "Supports boron absorption, nutrient utilization, flowering, fruit production and stress tolerance."
    ],
    "applicationMethod": "Foliar spray",
    "dosage": "1–1.5 ml/L water.",
    "packSizes": [
      "250 ml",
      "500 ml",
      "1 L"
    ],
    "crops": [],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/dhruv-ferticrop-mg-edta-5.webp",
    "slug": "ferticrop-mg-edta-5",
    "name": "FertiCrop Mg-EDTA 5%",
    "displayName": "FertiCrop Mg-EDTA 5%",
    "category": "Micronutrient Fertilisers",
    "image": "/media/products/catalogue/ferticrop-mg-edta-5.webp",
    "description": "Helps reduce magnesium deficiency, increase leaf chlorophyll and regulate plant metabolism.",
    "composition": "Magnesium (Mg) 5%, EDTA-chelated; 100% water-soluble",
    "benefits": [
      "Helps reduce magnesium deficiency.",
      "Helps increase leaf chlorophyll and regulate plant metabolism.",
      "Helps increase growth, yield and crop quality."
    ],
    "applicationMethod": "Foliar spray; drip (soil application)",
    "dosage": "Foliar: 0.5–1 g/L water. Drip: 500 g–1 kg/acre; depends on soil type.",
    "packSizes": [
      "250 g",
      "500 g"
    ],
    "crops": [],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/dhruv-ferticrop-mn-edta-10.webp",
    "slug": "ferticrop-mn-edta-10",
    "name": "FertiCrop Mn-EDTA 10%",
    "displayName": "FertiCrop Mn-EDTA 10%",
    "category": "Micronutrient Fertilisers",
    "image": "/media/products/catalogue/ferticrop-mn-edta-10.webp",
    "description": "Helps reduce manganese deficiency, regulate plant metabolism and increase crop growth, yield and quality.",
    "composition": "Manganese (Mn) 10%, EDTA-chelated; 100% water-soluble",
    "benefits": [
      "Helps reduce manganese deficiency and regulate plant metabolism.",
      "Helps increase growth, yield and crop quality."
    ],
    "applicationMethod": "Foliar spray; drip (soil application)",
    "dosage": "Foliar: 0.5–1 g/L water. Drip: 500 g–1 kg/acre; depends on soil type.",
    "packSizes": [
      "250 g"
    ],
    "crops": [],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "ferticrop-ultra-maxx",
    "slug": "ferticrop-ultra-maxx",
    "name": "FertiCrop Ultra Maxx",
    "displayName": "FertiCrop Ultra Maxx",
    "category": "Micronutrient Fertilisers",
    "image": "/media/products/catalogue/ferticrop-ultra-maxx.webp",
    "description": "Amino-acid-chelated mixed micronutrient fertilizer containing zinc, iron, manganese, copper, boron, magnesium, calcium and sulphur.",
    "composition": "Amino-acid-chelated mixture of Zn, Fe, Mn, Cu, B, Mg, Ca and S; individual concentrations are not specified in the brochure.",
    "benefits": [
      "The brochure describes it as a source of chelated micronutrients that supports nutrient absorption and plant metabolism."
    ],
    "applicationMethod": "Foliar spray; soil application via drip irrigation.",
    "dosage": "Foliar: 1.5 g/L water. Drip: 500 g–1 kg/acre, depending on soil type.",
    "packSizes": [
      "250 g",
      "500 g",
      "1 kg"
    ],
    "crops": [],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "ferticrop-zincon",
    "slug": "ferticrop-zincon",
    "name": "FertiCrop Zincon",
    "displayName": "FertiCrop Zincon",
    "category": "Micronutrient Fertilisers",
    "image": "/media/products/catalogue/ferticrop-zincon.webp",
    "description": "A silicon-based foliar fertilizer. The brochure describes its use for chlorophyll content, photosynthesis and plant stress.",
    "composition": "Zn 10%, B 0.5% and silicon 60% (as stated in the brochure).",
    "benefits": [
      "The brochure describes support for chlorophyll content, photosynthesis and recovery from stress."
    ],
    "applicationMethod": "Foliar spray; soil application via drip irrigation.",
    "dosage": "Spray: 2 g/L water. Drip: 2 kg/acre.",
    "packSizes": [
      "250 g",
      "500 g",
      "1 kg"
    ],
    "crops": [],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/ferticrop-zinkacine.webp",
    "slug": "ferticrop-zinkacine",
    "name": "FertiCrop Zinkacine",
    "displayName": "FertiCrop Zinkacine",
    "category": "Micronutrient Fertilisers",
    "image": "/media/products/catalogue/ferticrop-zinkacine.webp",
    "description": "Glycine-chelated zinc 6.8% to support zinc uptake, plant growth, flowering and yield.",
    "composition": "Glycine-chelated zinc 6.8%",
    "benefits": [
      "enhanced zinc uptake, plant growth, flowering and fruit setting."
    ],
    "applicationMethod": "Foliar spray",
    "dosage": "1–1.5 ml/L water.",
    "packSizes": [
      "250 ml",
      "500 ml",
      "1 L"
    ],
    "crops": [],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "himeta",
    "slug": "himeta-metarhizium-anisolpilae-spp",
    "name": "Himeta",
    "displayName": "HIMETA (Metarhizium Anisolpilae spp)",
    "category": "Biopesticides",
    "image": "/media/products/catalogue/himeta-metarhizium-anisolpilae-spp.webp",
    "description": "An entomopathogenic fungus used as a biological insecticide. The brochure describes infection through adhesion, germination, appressorium formation, penetration, colonization, extrusion and sporulation.",
    "composition": "Specification: 5 × 10⁹ CFU/g.",
    "benefits": [
      "The brochure describes chitinase and protease enzyme production and parasitic action against insects."
    ],
    "applicationMethod": "Soil application or spray.",
    "dosage": "Soil: 200 g/acre. Spray: 1 g/L water.",
    "packSizes": [
      "200 g"
    ],
    "crops": [],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/larvacin.webp",
    "slug": "larvacin-150000-power",
    "name": "Larvacin 150000 Power",
    "displayName": "Larvacin 150000 Power",
    "category": "Biostimulant Series",
    "image": "/media/products/catalogue/larvacin-150000-power.webp",
    "description": "Larvacin 150000 Power is a botanical formulation derived from indigenous plant extracts, including basil species rich in eugenol, cottonseed derivatives and neem-based compounds. It is described as having bitter, repellent and antifeedant properties against chewing, biting and sucking insect pests.",
    "composition": "",
    "benefits": [],
    "applicationMethod": "Foliar spray.",
    "dosage": "",
    "packSizes": [
      "100 ml",
      "250 ml",
      "500 ml",
      "1 L"
    ],
    "crops": [],
    "sourceConflicts": [
      "IndiaMART's structured active-ingredient field says botanical extracts, while its description identifies Cinnamomum verum oil 3 EC; composition is withheld pending label confirmation.",
      "IndiaMART lists 1 ml/L in its dosage field but says “1ml of water” in the description; dosage is withheld pending clarification."
    ],
    "handlingNotes": [
      "Wear protective gloves and a safety mask when handling and applying this formulation."
    ]
  },
  {
    "id": "/media/products/mycogold.webp",
    "slug": "mycogold-vam-mycorrhiza-spp",
    "name": "Mycogold",
    "displayName": "Mycogold (VAM Mycorrhiza spp.)",
    "category": "Biofertilizers",
    "image": "/media/products/catalogue/mycogold-vam-mycorrhiza-spp.webp",
    "description": "Mycogold contains Mycorrhiza spp. It helps absorb NPK and micronutrients from lower soil layers, develop root mass and increase plant stress capacity.",
    "composition": "Mycorrhiza 30%, ascorbic acid 20%, amino 15% and Ascophyllum extract 35%.",
    "benefits": [
      "Supports nutrient absorption, root-mass development and plant stress capacity."
    ],
    "applicationMethod": "Soil application by drip irrigation or drenching.",
    "dosage": "200 g per acre via drip irrigation or drenching.",
    "packSizes": [
      "100 g",
      "200 g"
    ],
    "crops": [],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/neofert-ankur.webp",
    "slug": "neofert-ankur-5g",
    "name": "NEOFERT Ankur 5G",
    "displayName": "NEOFERT Ankur 5G",
    "category": "Micronutrient Fertilisers",
    "image": "/media/products/catalogue/neofert-ankur-5g.webp",
    "description": "A mixed micronutrient fertilizer with an organic biostimulant, used to recover or prevent crop micronutrient deficiencies.",
    "composition": "A combination of essential micronutrients and organic biostimulant fertilizer; regional grades vary.",
    "benefits": [
      "Helps prevent or address micronutrient deficiencies.",
      "Supports bud formation, flower initiation, fruit setting and fruit development."
    ],
    "applicationMethod": "Soil application via drip irrigation",
    "dosage": "2 kg/acre at initial crop stages.",
    "packSizes": [
      "2 kg",
      "5 kg"
    ],
    "crops": [],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/neofert-boomer.webp",
    "slug": "neofert-boomer",
    "name": "NEOFERT Boomer",
    "displayName": "NEOFERT Boomer",
    "category": "Micronutrient Fertilisers",
    "image": "/media/products/catalogue/neofert-boomer.webp",
    "description": "Neofert Boomer 10 contains seaweed, amino acids (protein) and micronutrients. It supports flowering, flower retention, root development, cytokinin levels and water-holding capacity.",
    "composition": "Ascophyllum nodosum (seaweed): 37%; amino acid (protein): 30%; micronutrients. Regional composition (w/v): Maharashtra—Zn 5%, Fe 2.5%, B 0.5%, Mn 0%, Mo 0.1%; MP—Zn 3%, Fe 0%, B 0.1%, Mn 0.5%, Mo 0%.",
    "benefits": [],
    "applicationMethod": "Spray and soil application via drip irrigation.",
    "dosage": "Spray: 2 ml per liter of water. Soil application: 1 L per acre via drip irrigation.",
    "packSizes": [
      "250 ml",
      "500 ml",
      "1 L",
      "5 L"
    ],
    "crops": [],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/neofert-boralex.webp",
    "slug": "neofert-boralex",
    "name": "NEOFERT Boralex",
    "displayName": "NEOFERT Boralex",
    "category": "Micronutrient Fertilisers",
    "image": "/media/products/catalogue/neofert-boralex.webp",
    "description": "Neofert Boralex is a boron ethanolamine fertilizer that supports plant growth and reproductive development.",
    "composition": "Boron (B): 10% (w/v), as boron ethanolamine.",
    "benefits": [
      "Support for cambium tissue and apical meristem growth, calcium mobility and assimilation, flower initiation, fruit development, cell-wall and tissue formation, and root development."
    ],
    "applicationMethod": "Spray.",
    "dosage": "1.5 ml per liter of water.",
    "packSizes": [
      "250 ml",
      "500 ml",
      "1 L"
    ],
    "crops": [],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/neofert-b.webp",
    "slug": "neofert-boron-20",
    "name": "NEOFERT Boron 20%",
    "displayName": "NEOFERT Boron 20%",
    "category": "Micronutrient Fertilisers",
    "image": "/media/products/catalogue/neofert-boron-20.webp",
    "description": "Supports reproductive metabolism, flower initiation, fruit development and crop yield.",
    "composition": "Boron (B) 20%",
    "benefits": [
      "Supports reproductive metabolism, flower initiation and fruit development.",
      "Supports root development and crop yield, and helps reduce fruit cracking, discoloration and rotting."
    ],
    "applicationMethod": "Foliar spray; drip (soil application)",
    "dosage": "Foliar: 0.5–1 g/L water. Drip: 500 g–1 kg/acre; depends on soil type.",
    "packSizes": [
      "250 g",
      "500 g"
    ],
    "crops": [],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/neofert-cabinate.webp",
    "slug": "neofert-cabinate",
    "name": "NEOFERT Cabinate",
    "displayName": "NEOFERT Cabinate",
    "category": "Micronutrient Fertilisers",
    "image": "/media/products/catalogue/neofert-cabinate.webp",
    "description": "A calcium-nitrate fertilizer fortified with magnesium in suspension form for use on a range of crops.",
    "composition": "Calcium nitrate fortified with magnesium (suspension); concentrations are not stated.",
    "benefits": [
      "Delivers calcium, nitrogen and magnesium to support fruiting, chlorophyll production and yield."
    ],
    "applicationMethod": "Foliar spray; drip irrigation (drip dosage not stated)",
    "dosage": "Foliar: 2 ml/L water, depending on plant condition.",
    "packSizes": [
      "250 ml",
      "500 ml",
      "1 L"
    ],
    "crops": [],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/neofert-cabzi.webp",
    "slug": "neofert-cabzi",
    "name": "NEOFERT Cabzi",
    "displayName": "NEOFERT Cabzi",
    "category": "Micronutrient Fertilisers",
    "image": "/media/products/catalogue/neofert-cabzi.webp",
    "description": "Neofert Cabzi is a micronutrient fertilizer for foliar and drip application. It contains amino acids to support product efficiency on crops.",
    "composition": "Ca 4% as carrier, B 0.5% and Zn 3%. Regional composition (w/v): Maharashtra—Zn 3%, B 0.5%, Mn 0%; MP—Zn 3%, B 0.1%, Mn 0.5%.",
    "benefits": [
      "Supports cell elongation and division, reproductive growth, flower and fruit setting, and calcium, boron and zinc nutrition."
    ],
    "applicationMethod": "Foliar spray and drip irrigation.",
    "dosage": "Foliar spray: 1 ml per liter of water. Drip irrigation: 1 L per acre via drip, depending on soil type.",
    "packSizes": [
      "250 ml",
      "500 ml",
      "1 L"
    ],
    "crops": [],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/neofert-calmaet.webp",
    "slug": "neofert-calmate",
    "name": "NEOFERT Calmate",
    "displayName": "NEOFERT Calmate",
    "category": "Micronutrient Fertilisers",
    "image": "/media/products/catalogue/neofert-calmate.webp",
    "description": "Neofert Calmate is a calcium micronutrient fertilizer for foliar and drip application, supporting fruit development and crop quality.",
    "composition": "Calcium (Ca): 11%.",
    "benefits": [
      "Helps reduce water berries in grapes, fruit dropping, fruit cracking and fruit rot.",
      "Supports enzyme and hormone synthesis, crop growth, yield and quality."
    ],
    "applicationMethod": "Foliar spray and drip irrigation.",
    "dosage": "Foliar spray: 1 ml per liter of water. Drip irrigation: 1 L per acre via drip, depending on soil type.",
    "packSizes": [
      "250 ml",
      "500 ml",
      "1 L"
    ],
    "crops": [],
    "sourceConflicts": [
      "The brochure heading describes Calmate as calcium in oxide form, while its accompanying description says calcium is in carbonate form. Confirm the current label with Dhruv."
    ],
    "handlingNotes": []
  },
  {
    "id": "/media/products/neofert-combi.webp",
    "slug": "neofert-combi",
    "name": "NEOFERT Combi",
    "displayName": "NEOFERT Combi",
    "category": "Micronutrient Fertilisers",
    "image": "/media/products/catalogue/neofert-combi.webp",
    "description": "A water-soluble EDTA-chelated micronutrient mixture for plant micronutrient requirements and reproductive activity.",
    "composition": "Regional w/v composition varies; contact Dhruv for current Maharashtra and MP grades.",
    "benefits": [
      "Supports plant micronutrient requirements.",
      "Increases photosynthetic and reproductive activity."
    ],
    "applicationMethod": "Foliar spray; drip (soil application)",
    "dosage": "Foliar: 1–1.5 g/L water, depending on crop stage and soil type. Drip: 500 g–1 kg/acre; depends on soil type.",
    "packSizes": [
      "100 g",
      "250 g",
      "500 g",
      "1 kg"
    ],
    "crops": [],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/d-mor.webp",
    "slug": "neofert-d-mor",
    "name": "NEOFERT D-Mor",
    "displayName": "NEOFERT D-Mor",
    "category": "Biostimulant Series",
    "image": "/media/products/catalogue/neofert-d-mor.webp",
    "description": "Homobrassinolide 0.04% liquid plant growth promoter that supports cell division and elongation in fruit crops.",
    "composition": "Homobrassinolide 0.04% liquid",
    "benefits": [
      "Acts synergistically with gibberellic acid and supports fruit size."
    ],
    "applicationMethod": "Spray",
    "dosage": "1–1.5 ml/L water.",
    "packSizes": [
      "100 ml",
      "250 ml",
      "500 ml",
      "1 L"
    ],
    "crops": [
      "banana",
      "papaya",
      "pomegranate"
    ],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/champion-11.webp",
    "slug": "neofert-dhruv-champion-11",
    "name": "NEOFERT Dhruv Champion 11",
    "displayName": "NEOFERT Dhruv Champion 11",
    "category": "Micronutrient Fertilisers",
    "image": "/media/products/catalogue/neofert-dhruv-champion-11.webp",
    "description": "Neofert Dhruv Champion 11 is an organic-based lignosulphonate product that supports flower initiation, fruit setting, dormant buds, flower retention, fruit quality and weight.",
    "composition": "Lignosulphonate 92%, Zn 5%, Fe 2.5% and B 0.5%.",
    "benefits": [],
    "applicationMethod": "Spray and foliar application.",
    "dosage": "1 ml per liter of water.",
    "packSizes": [
      "100 ml",
      "250 ml",
      "500 ml"
    ],
    "crops": [],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/distributor.webp",
    "slug": "neofert-distributor-trisilixone-based-silicon-adjuvant",
    "name": "NEOFERT Distributor",
    "displayName": "NEOFERT DISTRIBUTOR (Trisilixone based Silicon Adjuvant)",
    "category": "Adjuvant",
    "image": "/media/products/catalogue/neofert-distributor-trisilixone-based-silicon-adjuvant.webp",
    "description": "Silicon-based spray adjuvant used as a sticker, spreader and penetrator with crop sprays.",
    "composition": "Silicon-based.",
    "benefits": [
      "Helps the applied spray solution adhere to and spread across plant parts.",
      "The brochure describes its use to improve the efficiency of pesticides, fungicides and plant growth promoters."
    ],
    "applicationMethod": "Spray; soil application via drip irrigation.",
    "dosage": "Spray: 0.25 ml/L water. Drip: 1 L/acre.",
    "packSizes": [
      "5 ml",
      "100 ml",
      "250 ml",
      "500 ml",
      "1 L"
    ],
    "crops": [],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/neofert-falmaster.webp",
    "slug": "neofert-falmaster-npk-00-11-42-s-10-cao-2-te",
    "name": "NEOFERT Falmaster",
    "displayName": "NEOFERT FALMASTER (NPK 00:11:42+S-10%+CaO-2%+TE)",
    "category": "Speciality NPK and Micronutrient Fertilizer",
    "image": "/media/products/catalogue/neofert-falmaster-npk-00-11-42-s-10-cao-2-te.webp",
    "description": "Falmaster is a water-soluble mixture fertilizer with a balanced ratio of primary nutrients for foliar application.",
    "composition": "(NPK -N 00%+P2O5-11+K2O-42%+S-10%+CaO-2%+TE)",
    "benefits": [
      "Used as a foliar spray to support crop yield."
    ],
    "applicationMethod": "Foliar spray.",
    "dosage": "1 kg/acre.",
    "packSizes": [
      "1 kg"
    ],
    "crops": [],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/neofert-fe.webp",
    "slug": "neofert-fe-edta-12",
    "name": "NEOFERT Fe-EDTA 12%",
    "displayName": "NEOFERT Fe-EDTA 12%",
    "category": "Micronutrient Fertilisers",
    "image": "/media/products/catalogue/neofert-fe-edta-12.webp",
    "description": "Helps reduce ferrous deficiency in crops and increase crop growth, yield and quality.",
    "composition": "Iron (Fe) 12%, EDTA-chelated",
    "benefits": [
      "Helps reduce ferrous deficiency in crops.",
      "Helps increase crop growth, yield and quality."
    ],
    "applicationMethod": "Foliar spray; drip (soil application)",
    "dosage": "Foliar: 0.5–1 g/L water. Drip: 500 g–1 kg/acre; depends on soil type.",
    "packSizes": [
      "100 g",
      "250 g",
      "500 g"
    ],
    "crops": [],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/neofert-eddha-fe.webp",
    "slug": "neofert-ferro-eddha-fe-6",
    "name": "NEOFERT Ferro (EDDHA Fe 6%)",
    "displayName": "NEOFERT Ferro (EDDHA Fe 6%)",
    "category": "Micronutrient Fertilisers",
    "image": "/media/products/catalogue/neofert-ferro-eddha-fe-6.webp",
    "description": "Helps reduce ferrous deficiency in crops and increase crop growth, yield and quality.",
    "composition": "Iron (Fe) 6%, EDDHA-chelated",
    "benefits": [
      "Helps reduce ferrous deficiency in crops.",
      "Helps increase growth, yield and crop quality."
    ],
    "applicationMethod": "Drip (soil application)",
    "dosage": "500 g–1 kg/acre via drip irrigation; depends on soil type.",
    "packSizes": [
      "500 g",
      "1 kg"
    ],
    "crops": [],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/ferrokopa.webp",
    "slug": "neofert-ferrokopa-npk-00-42-47-fe2-8",
    "name": "NEOFERT Ferrokopa",
    "displayName": "NEOFERT FERROKOPA (NPK 00:42:47+Fe2.8)",
    "category": "Speciality NPK and Micronutrient Fertilizer",
    "image": "/media/products/catalogue/neofert-ferrokopa-npk-00-42-47-fe2-8.webp",
    "description": "Ferrokopa (00:42:47 + Fe 2.8%) is a water-soluble fertilizer for flowering and fruiting stages. Phosphorus supports root development, flower initiation and fruit setting; potassium supports fruit quality; and iron supports chlorophyll formation and photosynthesis.",
    "composition": "(NPK -N-00+ P2O5-42+ k2O-47 + Fe 2.8%)",
    "benefits": [
      "Root development, flowering and fruit set, improved fruit quality, and iron nutrition.",
      "Contains 0% nitrogen."
    ],
    "applicationMethod": "Drip irrigation, foliar spray, or fertigation.",
    "dosage": "",
    "packSizes": [
      "1 kg",
      "2.5 kg"
    ],
    "crops": [],
    "sourceConflicts": [
      "The brochure composition table and product description list P₂O₅ at 42%, but one benefits bullet says 55%. The conflicting 55% figure is not presented as product composition; confirm the current label with Dhruv."
    ],
    "handlingNotes": []
  },
  {
    "id": "/media/products/humer-11.webp",
    "slug": "neofert-humar-111",
    "name": "NEOFERT HUMAR 111",
    "displayName": "NEOFERT HUMAR 111",
    "category": "Micronutrient Fertilisers",
    "image": "/media/products/catalogue/neofert-humar-111.webp",
    "description": "NEOFERT HUMAR 111 is a liquid humic-acid product for foliar application. It supports root development, fertilizer uptake and translocation, chlorophyll content and crop yield.",
    "composition": "Active ingredients: Humic acid 12%, Fe 3%, Mn 2%, Zn 5%, Cu 0.5% and B 0.5%. Regional composition (w/v): Maharashtra—Zn 5%, Cu 0.5%, Fe 3%, Mn 2%, Mo 0%, B 0.5%; MP—Zn 5%, Cu 0.5%, Fe 0%, Mn 0.4%, Mo 0%, B 0.5%.",
    "benefits": [],
    "applicationMethod": "Foliar spray and soil application via drip irrigation.",
    "dosage": "Contact Dhruv to confirm the current application guidance.",
    "packSizes": [
      "500 ml",
      "1 L",
      "5 L"
    ],
    "crops": [],
    "sourceConflicts": [
      "The brochure labels the 1 L/acre drip-irrigation advisory as “Spray.” Confirm the application method on the current product label before use."
    ],
    "handlingNotes": []
  },
  {
    "id": "/media/products/neofert-magzee-plus.webp",
    "slug": "neofert-magzee-plus",
    "name": "NEOFERT Magzee Plus",
    "displayName": "NEOFERT Magzee Plus",
    "category": "Micronutrient Fertilisers",
    "image": "/media/products/catalogue/neofert-magzee-plus.webp",
    "description": "Combines magnesium hydroxide and zinc phosphate to support plant growth and fruit quality.",
    "composition": "Magnesium hydroxide and zinc phosphate; no individual nutrient concentrations are stated.",
    "benefits": [
      "Supports photosynthesis, phosphorus metabolism, enzyme activity and nutrient transport.",
      "Supports plant growth, fruit quality and yield in deficient soils."
    ],
    "applicationMethod": "Spray; soil application via drip",
    "dosage": "Spray: 2 g/L water. Soil application: 500 g–1 kg/acre via drip.",
    "packSizes": [
      "500 g",
      "1 kg"
    ],
    "crops": [],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/neofert-neo-balancer.webp",
    "slug": "neofert-neo-balancer-npk-12-36-12-mgo-3",
    "name": "NEOFERT Neo Balancer",
    "displayName": "NEOFERT NEO BALANCER (NPK 12:36:12+MgO-3%)",
    "category": "Speciality NPK and Micronutrient Fertilizer",
    "image": "/media/products/catalogue/neofert-neo-balancer-npk-12-36-12-mgo-3.webp",
    "description": "Neo Balancer is a water-soluble mixture fertilizer with a balanced ratio of primary nutrients for foliar application.",
    "composition": "(NPK -N 12%+P2O5-36%+K2O-12%+MgO-3%)",
    "benefits": [
      "Used as a foliar spray to support crop yield."
    ],
    "applicationMethod": "Foliar spray.",
    "dosage": "1 kg/acre.",
    "packSizes": [
      "1 kg"
    ],
    "crops": [],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/neofert-neo-kc-ultra.webp",
    "slug": "neofert-neo-kc-ultra",
    "name": "NEOFERT Neo KC Ultra",
    "displayName": "NEOFERT Neo KC Ultra",
    "category": "Micronutrient Fertilisers",
    "image": "/media/products/catalogue/neofert-neo-kc-ultra.webp",
    "description": "A potassium, magnesium and calcium combination in oxide form for late-stage nutrient needs and fruit size, sweetness and colour.",
    "composition": "K₂O 42%; CaO 3%; MgO 3%",
    "benefits": [
      "Supports vegetative growth, fruit-size development, sweetness and colour pigmentation before harvest."
    ],
    "applicationMethod": "Soil application via drip",
    "dosage": "1–2 L/acre; depends on crop stage and soil type.",
    "packSizes": [
      "500 ml",
      "1 L",
      "5 L"
    ],
    "crops": [],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/neofert-neoflow.webp",
    "slug": "neofert-neoflow-npk-5-55-17-te",
    "name": "NEOFERT Neoflow",
    "displayName": "NEOFERT NEOFLOW (NPK 5:55:17+TE)",
    "category": "Speciality NPK and Micronutrient Fertilizer",
    "image": "/media/products/catalogue/neofert-neoflow-npk-5-55-17-te.webp",
    "description": "Neoflow is a water-soluble mixture fertilizer with a balanced ratio of primary nutrients for foliar application.",
    "composition": "(NPK -N 5%+P2O5-55%+K2O-17%+TE)",
    "benefits": [
      "Used as a foliar spray to support crop yield."
    ],
    "applicationMethod": "Foliar spray.",
    "dosage": "1 kg/acre.",
    "packSizes": [
      "1 kg"
    ],
    "crops": [],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/neofert-protinate-new.webp",
    "slug": "neofert-protinate",
    "name": "NEOFERT Protinate",
    "displayName": "NEOFERT Protinate",
    "category": "Micronutrient Fertilisers",
    "image": "/media/products/catalogue/neofert-protinate.webp",
    "description": "A water-soluble amino-acid-chelated mixed micronutrient fertilizer that supports reproductive development.",
    "composition": "Amino-acid-chelated mixed micronutrient; contact Dhruv for current regional composition.",
    "benefits": [
      "Supports bud formation, flower initiation, fruit setting and fruit development."
    ],
    "applicationMethod": "Foliar spray; drip (soil application)",
    "dosage": "Foliar: 1–1.5 g/L water. Contact Dhruv for current drip application guidance.",
    "packSizes": [
      "250 g",
      "500 g",
      "1 kg"
    ],
    "crops": [],
    "sourceConflicts": [
      "Drip rate conflict: the 2026 brochure lists 500 g–1 kg/acre; the official Neofert page lists 2–2.5 kg/hectare. Neither value is presented as current guidance."
    ],
    "handlingNotes": []
  },
  {
    "id": "/media/products/recover.webp",
    "slug": "neofert-recover",
    "name": "NEOFERT Recover",
    "displayName": "NEOFERT Recover",
    "category": "Micronutrient Fertilisers",
    "image": "/media/products/catalogue/neofert-recover.webp",
    "description": "Neofert Recover is a liquid chelated mixed-micronutrient fertilizer for foliar application and prevention or recovery of crop micronutrient deficiencies.",
    "composition": "Regional composition (w/v): Maharashtra—Zn 3%, Cu 1%, Fe 2.5%, Mn 1%, Mo 0.1%, B 0.5%; MP—Zn 3%, Cu 0%, Fe 0%, Mn 0.5%, Mo 0%, B 0.1%.",
    "benefits": [
      "Supports photosynthetic activity, crop yield and resistance against disease."
    ],
    "applicationMethod": "Foliar spray and drip irrigation.",
    "dosage": "Foliar spray: 2–2.5 ml per liter of water. Drip irrigation: 4–5 L per hectare via drip, depending on soil type.",
    "packSizes": [
      "500 ml",
      "1 L",
      "5 L"
    ],
    "crops": [],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/set-more.webp",
    "slug": "neofert-set-more-11",
    "name": "NEOFERT Set More 11",
    "displayName": "NEOFERT Set More 11",
    "category": "Micronutrient Fertilisers",
    "image": "/media/products/catalogue/neofert-set-more-11.webp",
    "description": "Neofert Set More 11 combines 17 types of amino acid to support flowering and fruiting in vegetable crops, flower retention, fruit size and productivity.",
    "composition": "Protein, Zn 5%, Fe 2.5% and B 0.5%.",
    "benefits": [],
    "applicationMethod": "Spray and foliar application.",
    "dosage": "2.5 ml per liter of water.",
    "packSizes": [
      "250 ml",
      "500 ml",
      "1 L",
      "5 L"
    ],
    "crops": [],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/xantho-blast-9.webp",
    "slug": "neofert-xantho-blast-9",
    "name": "NEOFERT Xantho Blast 9",
    "displayName": "NEOFERT Xantho Blast 9",
    "category": "Nutrient Based Plant Protector",
    "image": "/media/products/catalogue/neofert-xantho-blast-9.webp",
    "description": "Xantho Blast 9 is a nutrient-based fungicide for bacterial blight (Telya) on pomegranate and blight on vegetable crops.",
    "composition": "Zinc (Zn) 3%, boron (B) 0.5%, EDTA-chelated.",
    "benefits": [
      "use against bacterial blight on pomegranate and early and late blight on vegetable crops."
    ],
    "applicationMethod": "Foliar application.",
    "dosage": "2.5 ml/L water.",
    "packSizes": [
      "250 ml",
      "500 ml",
      "1 L"
    ],
    "crops": [
      "pomegranate"
    ],
    "sourceConflicts": [
      "IndiaMART's product page lists composition and foliar use, but its dose text is ambiguous; the published 2.5 ml/L dose comes from the brochure and is not verified by that listing."
    ],
    "handlingNotes": []
  },
  {
    "id": "/media/products/zincore.webp",
    "slug": "neofert-zincore",
    "name": "NEOFERT Zincore",
    "displayName": "NEOFERT Zincore",
    "category": "Micronutrient Fertilisers",
    "image": "/media/products/catalogue/neofert-zincore.webp",
    "description": "Neofert Zincore is an oxide-form micronutrient fertilizer in suspension form for foliar and drip application.",
    "composition": "Zinc (Zn): 39.5% in oxide form; suspension.",
    "benefits": [
      "Helps address zinc deficiency and supports crop growth, yield and quality."
    ],
    "applicationMethod": "Foliar spray and drip irrigation.",
    "dosage": "Foliar spray: 0.5–1 ml per liter of water, depending on plant condition. Drip irrigation: 1 L per acre via drip, depending on soil type.",
    "packSizes": [
      "250 ml",
      "500 ml",
      "1 L"
    ],
    "crops": [],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/neofert-zn.webp",
    "slug": "neofert-zn-edta-12",
    "name": "NEOFERT Zn-EDTA 12%",
    "displayName": "NEOFERT Zn-EDTA 12%",
    "category": "Micronutrient Fertilisers",
    "image": "/media/products/catalogue/neofert-zn-edta-12.webp",
    "description": "Helps reduce zinc deficiency in plants and increase crop growth, yield and quality.",
    "composition": "Zinc (Zn) 12%, EDTA-chelated",
    "benefits": [
      "Helps reduce zinc deficiency in plants.",
      "Helps increase crop growth, yield and quality."
    ],
    "applicationMethod": "Foliar spray; drip (soil application)",
    "dosage": "Foliar: 0.5–1 g/L water. Drip: 500 g–1 kg/acre; depends on soil type.",
    "packSizes": [
      "100 g",
      "250 g",
      "500 g",
      "1 kg"
    ],
    "crops": [],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/corasuper.webp",
    "slug": "neoguard-corasuper-chlorantraniliprole-18-5-w-w-sc",
    "name": "NEOGUARD Corasuper",
    "displayName": "NEOGUARD Corasuper (Chlorantraniliprole 18.5% w/w SC)",
    "category": "Insecticides & Pesticides",
    "image": "/media/products/catalogue/neoguard-corasuper-chlorantraniliprole-18-5-w-w-sc.webp",
    "description": "Chlorantraniliprole 18.5% w/w SC for crop-specific insect-pest control.",
    "composition": "Chlorantraniliprole 18.5% w/w SC",
    "benefits": [
      "rice, cabbage, cotton, sugarcane, tomato, chilli, soybean, brinjal, pigeon pea, Bengal gram, black gram, bitter gourd, okra, maize and groundnut."
    ],
    "applicationMethod": "Foliar spray.",
    "dosage": "",
    "packSizes": [
      "30 ml",
      "60 ml",
      "150 ml"
    ],
    "crops": [
      "rice",
      "cabbage",
      "cotton",
      "sugarcane",
      "tomato",
      "chilli",
      "soybean",
      "brinjal",
      "pigeon pea",
      "chickpea",
      "black gram",
      "bitter gourd",
      "okra",
      "maize",
      "groundnut"
    ],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/larvasuper.webp",
    "slug": "neoguard-larvasuper-5-emamectin-benzoate-5-sg",
    "name": "NEOGUARD Larvasuper 5",
    "displayName": "NEOGUARD LARVASUPER 5 (Emamectin Benzoate 5% SG)",
    "category": "Insecticides & Pesticides",
    "image": "/media/products/catalogue/neoguard-larvasuper-5-emamectin-benzoate-5-sg.webp",
    "description": "Emamectin benzoate 5% SG for crop-specific pest control.",
    "composition": "Emamectin benzoate 5% SG",
    "benefits": [
      "For use on cotton, okra, cabbage, chilli, brinjal, red gram, grapes and tea."
    ],
    "applicationMethod": "",
    "dosage": "",
    "packSizes": [
      "100 g",
      "250 g",
      "500 g"
    ],
    "crops": [
      "cotton",
      "okra",
      "cabbage",
      "chilli",
      "brinjal",
      "pigeon pea",
      "grape",
      "tea"
    ],
    "sourceConflicts": [
      "The brochure prints “red gram chickpea” without a separator; this ambiguous phrase is not used to create a chickpea mapping for this product."
    ],
    "handlingNotes": []
  },
  {
    "id": "neoguard-leemaben-19",
    "slug": "neoguard-leemaben-19-emamectin-benzoate-1-9-ec",
    "name": "NEOGUARD Leemaben 19",
    "displayName": "NEOGUARD LEEMABEN 19 (Emamectin Benzoate 1.9% EC)",
    "category": "Insecticides & Pesticides",
    "image": "/media/products/catalogue/neoguard-leemaben-19-emamectin-benzoate-1-9-ec.webp",
    "description": "An Emamectin Benzoate 1.9% EC insecticide. The brochure lists crop-specific pest indications for cotton, paddy, soybean, chickpea, chilli and tomato.",
    "composition": "Emamectin Benzoate 1.9% EC.",
    "benefits": [
      "Cotton: bollworms.",
      "Paddy: leaf folder and thrips.",
      "Soybean: green semilooper, pod borer, girdle beetle and tobacco caterpillar.",
      "Chickpea: pod borer; chilli: fruit borer and thrips; tomato: fruit borer (Helicoverpa armigera)."
    ],
    "applicationMethod": "",
    "dosage": "",
    "packSizes": [
      "100 ml",
      "250 ml",
      "500 ml",
      "1 L"
    ],
    "crops": [
      "Cotton",
      "Paddy",
      "Soybean",
      "Chickpea",
      "Chilli",
      "Tomato"
    ],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/neema-300.webp",
    "slug": "neoguard-neema-300",
    "name": "NEOGUARD Neema 300",
    "displayName": "NEOGUARD Neema 300",
    "category": "Insecticides & Pesticides",
    "image": "/media/products/catalogue/neoguard-neema-300.webp",
    "description": "Part of the Neoguard Neem Insecticide Series.",
    "composition": "Azadirachtin 0.03% w/w minimum (300 ppm).",
    "benefits": [],
    "applicationMethod": "",
    "dosage": "",
    "packSizes": [],
    "crops": [],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/neemabenz-1500-ec.webp",
    "slug": "neoguard-neemabenz-1500",
    "name": "NEOGUARD Neemabenz 1500",
    "displayName": "NEOGUARD Neemabenz 1500",
    "category": "Insecticides & Pesticides",
    "image": "/media/products/catalogue/neoguard-neemabenz-1500.webp",
    "description": "Part of the Neoguard Neem Insecticide Series.",
    "composition": "Azadirachtin 0.15% EC (1,500 ppm).",
    "benefits": [],
    "applicationMethod": "",
    "dosage": "",
    "packSizes": [],
    "crops": [],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/neemadhan-10000-power.webp",
    "slug": "neoguard-neemadhan-10000-power",
    "name": "NEOGUARD Neemadhan 10000 Power",
    "displayName": "NEOGUARD Neemadhan 10000 Power",
    "category": "Insecticides & Pesticides",
    "image": "/media/products/catalogue/neoguard-neemadhan-10000-power.webp",
    "description": "Part of the Neoguard Neem Insecticide Series.",
    "composition": "Azadirachtin 1% w/w minimum (10,000 ppm).",
    "benefits": [],
    "applicationMethod": "",
    "dosage": "",
    "packSizes": [],
    "crops": [],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/neemafun-300.webp",
    "slug": "neoguard-neemafun-300",
    "name": "NEOGUARD Neemafun 300",
    "displayName": "NEOGUARD Neemafun 300",
    "category": "Insecticides & Pesticides",
    "image": "/media/products/catalogue/neoguard-neemafun-300.webp",
    "description": "A botanical fungicide in the Neoguard Neem Insecticide Series.",
    "composition": "Azadirachtin 0.03% w/w minimum (300 ppm); botanical fungicide.",
    "benefits": [],
    "applicationMethod": "",
    "dosage": "",
    "packSizes": [],
    "crops": [],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/neematin-50000.webp",
    "slug": "neoguard-neematin-50000",
    "name": "NEOGUARD Neematin 50000",
    "displayName": "NEOGUARD Neematin 50000",
    "category": "Insecticides & Pesticides",
    "image": "/media/products/catalogue/neoguard-neematin-50000.webp",
    "description": "Part of the Neoguard Neem Insecticide Series.",
    "composition": "Azadirachtin 5% w/w minimum (50,000 ppm).",
    "benefits": [],
    "applicationMethod": "",
    "dosage": "",
    "packSizes": [],
    "crops": [],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/neematoma-3000.webp",
    "slug": "neoguard-neematoma-3000",
    "name": "NEOGUARD Neematoma 3000",
    "displayName": "NEOGUARD Neematoma 3000",
    "category": "Insecticides & Pesticides",
    "image": "/media/products/catalogue/neoguard-neematoma-3000.webp",
    "description": "A neem-kernel-based EC insecticide in the Neoguard Neem Series.",
    "composition": "Azadirachtin 0.3% w/w minimum (3,000 ppm).",
    "benefits": [],
    "applicationMethod": "",
    "dosage": "",
    "packSizes": [],
    "crops": [],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/neemax-super-100000.webp",
    "slug": "neoguard-neemax-super-100000",
    "name": "NEOGUARD Neemax Super 100000",
    "displayName": "NEOGUARD Neemax Super 100000",
    "category": "Insecticides & Pesticides",
    "image": "/media/products/catalogue/neoguard-neemax-super-100000.webp",
    "description": "Part of the Neoguard Neem Insecticide Series.",
    "composition": "Azadirachtin concentration: contact Dhruv to confirm the current product label.",
    "benefits": [],
    "applicationMethod": "",
    "dosage": "",
    "packSizes": [],
    "crops": [],
    "sourceConflicts": [
      "The brochure lists Azadirachtin at 10% w/w minimum (100,000 ppm), while the supplied product packshot states 1% (10,000 ppm) minimum. Confirm the current product label with Dhruv; neither concentration is presented as settled guidance."
    ],
    "handlingNotes": []
  },
  {
    "id": "/media/products/pabu-40.webp",
    "slug": "neoguard-pabu-40-paclobutrazole-40-sc",
    "name": "NEOGUARD PABU 40",
    "displayName": "NEOGUARD PABU 40 (Paclobutrazole 40% SC)",
    "category": "Insecticides & Pesticides",
    "image": "/media/products/catalogue/neoguard-pabu-40-paclobutrazole-40-sc.webp",
    "description": "Paclobutrazole 40% SC is a systemic plant growth regulator that supports branching and flowering.",
    "composition": "Paclobutrazole 40% SC",
    "benefits": [
      "Supports branching and flowering, stronger plants and reduced lodging."
    ],
    "applicationMethod": "",
    "dosage": "",
    "packSizes": [
      "50 ml",
      "100 ml",
      "250 ml"
    ],
    "crops": [],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/pacoma-23.webp",
    "slug": "neoguard-pacoma-23-paclobutrazole-23-sc",
    "name": "NEOGUARD Pacoma 23",
    "displayName": "NEOGUARD PACOMA 23 (Paclobutrazole 23% SC)",
    "category": "Insecticides & Pesticides",
    "image": "/media/products/catalogue/neoguard-pacoma-23-paclobutrazole-23-sc.webp",
    "description": "Paclobutrazole 23% SC is a plant growth regulator for mango.",
    "composition": "Paclobutrazole 23% SC",
    "benefits": [
      "Regulates vegetative growth and supports mango flowering, fruit set, size, colour and yield."
    ],
    "applicationMethod": "",
    "dosage": "",
    "packSizes": [],
    "crops": [
      "mango"
    ],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/redspin-303-box.webp",
    "slug": "neoguard-redspin-303-abamectin-1-9-ec",
    "name": "NEOGUARD Redspin 303",
    "displayName": "NEOGUARD REDSPIN 303 (Abamectin 1.9% EC)",
    "category": "Insecticides & Pesticides",
    "image": "/media/products/catalogue/neoguard-redspin-303-abamectin-1-9-ec.webp",
    "description": "Abamectin 1.9% EC for control of two-spotted spider mites in rose.",
    "composition": "Abamectin 1.9% EC",
    "benefits": [
      "For control of two-spotted spider mites in rose."
    ],
    "applicationMethod": "",
    "dosage": "",
    "packSizes": [
      "100 ml",
      "250 ml",
      "500 ml",
      "1 L"
    ],
    "crops": [
      "rose"
    ],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/spid2.webp",
    "slug": "neoguard-spid-2-5-spinosad-2-5-sc",
    "name": "NEOGUARD SPID 2.5",
    "displayName": "NEOGUARD SPID 2.5 (Spinosad 2.5 % SC)",
    "category": "Insecticides & Pesticides",
    "image": "/media/products/catalogue/neoguard-spid-2-5-spinosad-2-5-sc.webp",
    "description": "Spinosad 2.5% SC for crop-specific diamondback-moth control.",
    "composition": "Spinosad 2.5% SC",
    "benefits": [
      "For use on cabbage and cauliflower."
    ],
    "applicationMethod": "",
    "dosage": "",
    "packSizes": [
      "100 ml",
      "250 ml",
      "500 ml",
      "1 L"
    ],
    "crops": [
      "cabbage",
      "cauliflower"
    ],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/sipnomax-2.webp",
    "slug": "neoguard-spinomax-45-spinosad-45-sc",
    "name": "NEOGUARD SPINOMAX 45",
    "displayName": "NEOGUARD SPINOMAX 45 (Spinosad 45 % SC)",
    "category": "Insecticides & Pesticides",
    "image": "/media/products/catalogue/neoguard-spinomax-45-spinosad-45-sc.webp",
    "description": "Spinosad 45% SC for crop-specific pest control.",
    "composition": "Spinosad 45% SC",
    "benefits": [
      "For use on cotton, chilli and red gram."
    ],
    "applicationMethod": "",
    "dosage": "",
    "packSizes": [
      "7 ml",
      "75 ml"
    ],
    "crops": [
      "cotton",
      "chilli",
      "pigeon pea"
    ],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "/media/products/spiral-22.webp",
    "slug": "neoguard-spiral-22-9-spiromesifen-22-9-sc",
    "name": "NEOGUARD Spiral 22.9",
    "displayName": "NEOGUARD SPIRAL 22.9 (Spiromesifen 22.9% SC)",
    "category": "Insecticides & Pesticides",
    "image": "/media/products/catalogue/neoguard-spiral-22-9-spiromesifen-22-9-sc.webp",
    "description": "A spiromesifen 22.9% SC formulation listed in the CIB Reg. Insecticide Series.",
    "composition": "Spiromesifen 22.9% SC",
    "benefits": [],
    "applicationMethod": "",
    "dosage": "",
    "packSizes": [],
    "crops": [],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "sampurna-kit",
    "slug": "sampurna-kit-bacterial-and-fungal-kit",
    "name": "Sampurna Kit",
    "displayName": "SAMPURNA KIT (Bacterial & Fungal Kit)",
    "category": "Biofertilizers",
    "image": "/media/products/catalogue/sampurna-kit-bacterial-and-fungal-kit.webp",
    "description": "A combination of bacterial and fungal probiotic microorganisms based on microbial biotechnology.",
    "composition": "Combination of bacterial and fungal probiotic microorganisms; species and concentrations are not specified in the brochure.",
    "benefits": [
      "Helps control soil-borne diseases of roots.",
      "Creates an adverse environment for harmful microorganisms by secreting enzymes.",
      "Helps reduce nematode infestation of roots.",
      "Helps make nutrients available from the soil.",
      "Helps restore soil nutrient levels and improve fertility through microbial processes."
    ],
    "applicationMethod": "",
    "dosage": "Vegetable crops: 1 kit/acre. Horticulture crops: 1 kit/acre.",
    "packSizes": [
      "1,600 ml kit"
    ],
    "crops": [],
    "sourceConflicts": [],
    "handlingNotes": []
  },
  {
    "id": "sidgrow",
    "slug": "sidgrow-consortia-of-micro-organisms",
    "name": "Sidgrow",
    "displayName": "Sidgrow (Consortia of Micro-Organisms)",
    "category": "Biofertilizers",
    "image": "/media/products/catalogue/sidgrow-consortia-of-micro-organisms.webp",
    "description": "A consortium of microorganisms for seed treatment. The brochure describes support for seed germination and protection from soil-borne diseases.",
    "composition": "Microbial consortium; individual organisms and concentrations are not specified in the brochure.",
    "benefits": [
      "The brochure describes support for seed germination and resistance to soil-borne diseases."
    ],
    "applicationMethod": "Uniformly spray on seeds, coat, and allow them to dry for 15–20 minutes before sowing.",
    "dosage": "200 ml/acre of seed.",
    "packSizes": [
      "200 ml"
    ],
    "crops": [
      "Leguminous/pulse crops",
      "tuber crops",
      "cereal crops",
      "cash crops"
    ],
    "sourceConflicts": [],
    "handlingNotes": []
  }
];
