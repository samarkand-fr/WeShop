import fs from "fs";
import path from "path";
import { PrismaClient } from "@prisma/client";
import { v2 as cloudinary } from "cloudinary";

// 1. Chargement explicite du fichier .env sans dépendance externe
function loadEnvFile() {
  const envPath = path.resolve(process.cwd(), ".env");
  if (!fs.existsSync(envPath)) {
    console.warn("[Seed] ⚠️  Fichier .env introuvable à la racine du projet.");
    return;
  }

  const content = fs.readFileSync(envPath, "utf-8");
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIndex = line.indexOf("=");
    if (eqIndex === -1) continue;

    const key = line.slice(0, eqIndex).trim();
    let value = line.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    if (!process.env[key]) {
      process.env[key] = value;
    }
  }
}

loadEnvFile();

// 2. Vérification des variables d'environnement requises
const requiredEnvVars = [
  "DATABASE_URL",
  "CLOUDINARY_CLOUD_NAME",
  "CLOUDINARY_API_KEY",
  "CLOUDINARY_API_SECRET",
] as const;

const missingEnvVars = requiredEnvVars.filter((key) => !process.env[key]);
if (missingEnvVars.length > 0) {
  console.error(
    `[Seed] ❌ Variables d'environnement manquantes : ${missingEnvVars.join(", ")}`
  );
  console.error("[Seed] Vérifiez votre fichier .env avant de relancer le seed.");
  process.exit(1);
}

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

const prisma = new PrismaClient();

// URLs ciblées par type de produit ergonomique
// Conseil : placez vos propres photos dans public/images/products/<key>.jpg pour un rendu 100% exact
const PRODUCT_PHOTO_SOURCES: Record<string, string> = {
  // Bras d'écran simple & double (écrans / moniteurs)
  "ergolift-pro-black":
    "https://eu.j5create.com/cdn/shop/files/JTSA105_1-1_1200x.jpg?v=1785869399",
  "ergolift-pro-grey":
    "https://alberenz.com/cdn/shop/files/single-monitor-arm-gas-spring-dark-gray-691497.png?v=1772629174&width=1000",
  "duoflex-black":
    "https://m.media-amazon.com/images/I/41%2BFpwh%2BpwL._SL500_.jpg",

  // Supports & stations laptop (ordinateurs portables)
  "aerostand-silver":
    "https://cdn.grupoelcorteingles.es/SGFM/dctm/MEDIA03/202404/02/00128638804279____1__1200x1200.jpg",
  "aerostand-anthracite":
    "https://cdn.grupoelcorteingles.es/SGFM/dctm/MEDIA03/202404/02/00128638804279____1__1200x1200.jpg",
  "deskrise-grey":
    "https://www.costco.com.au/medias/sys_master/images/ha8/h23/205820519579678.jpg",

  // Souris & trackball
  "ergogrip-black":
    "https://i5.walmartimages.com/asr/120beaa2-8f34-4934-90e9-3614282d16d8.ab8f0b772cb4dabeb69c7dd1b5139c8c.jpeg",
  "ergogrip-white":
    "https://cdn.rc-static.com/images/ProductImages/ScaleProducts/94486684_Icat_4.jpg",
  "precisionball-grey":
    "https://cdn11.bigcommerce.com/s-q8jsr/images/stencil/original/products/5076/35382/LOGITECH_MX_ERGO_S-2__20340.1730960909.jpg",

  // Claviers compacts & split
  "splitkey-black":
    "https://down-id.img.susercontent.com/file/id-11134207-7r990-lrwzs906q7uc8e",
  "ergosplit-titanium":
    "https://www.ergonomicsnow.com.au/cdn/shop/files/kinesis-advantage-360-wired-2_600x.jpg?v=1706749786",

  // Repose-poignets (clavier / bureau)
  "cloudrest-black":
    "https://images.prod.ecom.mueller.de/_next/image/?q=75&url=https%3A%2F%2Fstatic.prod.ecom.mueller.de%2Fproducts%2F4260664874843%2F4260664874843-pd-2.jpg&w=640",
  "cloudrest-navy":
    "https://c1.neweggimages.com/productimage/nb640/C8ZND26083008YUXR87.jpg",

  // Éclairage de bureau
  "lumibar-black":
    "https://m.media-amazon.com/images/I/51sMAEyCelL._AC_SL1200_.jpg",
};

function buildFallbackDataUri(label: string, colorHex: string): string {
  const safeLabel = label.replace(/[<>&"']/g, "").slice(0, 44);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">
    <rect width="800" height="800" fill="#F8FAFC"/>
    <rect x="140" y="160" width="520" height="360" rx="24" fill="${colorHex}" opacity="0.9"/>
    <text x="400" y="600" font-family="Arial, sans-serif" font-size="28" font-weight="bold" fill="#0F172A" text-anchor="middle">${safeLabel}</text>
  </svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

async function uploadProductImage(
  publicIdSlug: string,
  label: string,
  colorHex: string
): Promise<{ secure_url: string; public_id: string }> {
  const localPhotoPath = path.resolve(
    process.cwd(),
    "public",
    "images",
    "products",
    `${publicIdSlug}.jpg`
  );

  // Priorité : 1) fichier local s'il existe, 2) URL ciblée, 3) fallback SVG
  const source = fs.existsSync(localPhotoPath)
    ? localPhotoPath
    : PRODUCT_PHOTO_SOURCES[publicIdSlug] ?? buildFallbackDataUri(label, colorHex);

  try {
    const result = await cloudinary.uploader.upload(source, {
      folder: "weshop/products",
      public_id: publicIdSlug,
      unique_filename: false,
      use_filename: false,
      overwrite: true,
      invalidate: true,
      resource_type: "image",
      transformation: [
        { width: 800, height: 800, crop: "fill", gravity: "auto" },
        { quality: "auto", fetch_format: "auto" },
      ],
    });

    console.log(
      `[Cloudinary] ✅ Upload photo réussi : ${result.public_id} -> ${result.secure_url}`
    );

    return {
      secure_url: result.secure_url,
      public_id: result.public_id,
    };
  } catch (err) {
    console.warn(
      `[Cloudinary] ⚠️ Échec téléchargement photo pour ${publicIdSlug}, utilisation du fallback...`
    );
    const fallbackResult = await cloudinary.uploader.upload(
      buildFallbackDataUri(label, colorHex),
      {
        folder: "weshop/products",
        public_id: publicIdSlug,
        unique_filename: false,
        overwrite: true,
        invalidate: true,
        resource_type: "image",
      }
    );

    return {
      secure_url: fallbackResult.secure_url,
      public_id: fallbackResult.public_id,
    };
  }
}

const categoriesData = [
  {
    name: "Bras d'écran",
    slug: "bras-ecran",
    description:
      "Bras articulés simples et doubles compatibles VESA pour libérer l'espace de travail.",
    icon: "MdDesktopWindows",
    order: 1,
  },
  {
    name: "Rehausseurs laptop",
    slug: "rehausseurs-laptop",
    description:
      "Supports ventilés et réglables pour aligner l'écran à hauteur des yeux.",
    icon: "MdLaptopMac",
    order: 2,
  },
  {
    name: "Souris verticales",
    slug: "souris-verticales",
    description:
      "Souris ergonomiques à prise naturelle réduisant la torsion du poignet.",
    icon: "MdMouse",
    order: 3,
  },
  {
    name: "Claviers split",
    slug: "claviers-split",
    description:
      "Claviers compacts et ergonomiques favorisant un alignement naturel des épaules.",
    icon: "MdKeyboard",
    order: 4,
  },
  {
    name: "Repose-poignets",
    slug: "repose-poignets",
    description: "Repose-poignets à mémoire de forme pour clavier et souris.",
    icon: "MdPanToolAlt",
    order: 5,
  },
  {
    name: "Éclairage de bureau",
    slug: "eclairage-bureau",
    description:
      "Lampes asymétriques anti-reflets pour un confort visuel optimal.",
    icon: "MdLightbulbOutline",
    order: 6,
  },
];

const productsData = [
  {
    name: "Bras Articulé Simple Vérin à Gaz ErgoLift Pro",
    slug: "bras-articule-simple-ergolift-pro",
    sku: "ERG-ARM-001",
    description:
      "Bras d'écran simple à ressort à gaz fluide pour écrans de 17 à 34 pouces. Rotation 360°, gestion intégrée des câbles et fixation par pince ou œillet.",
    price: 89.9,
    brand: "ErgoDesk",
    category: "Bras d'écran",
    inStock: true,
    stockCount: 25,
    variants: [
      { color: "Noir Mat", colorCode: "#1F2937", key: "ergolift-pro-black" },
      { color: "Gris Sidéral", colorCode: "#6B7280", key: "ergolift-pro-grey" },
    ],
    ergonomicSpecs: {
      vesaCompatibility: ["75x75", "100x100"],
      maxLoadKg: 9.0,
      adjustableHeightMinCm: 16,
      adjustableHeightMaxCm: 48,
      tiltAngleMinDeg: -45,
      tiltAngleMaxDeg: 90,
      materials: ["Aluminium", "Acier"],
      usage: ["TELETRAVAIL", "BUREAU"] as ("TELETRAVAIL" | "BUREAU" | "NOMADE")[],
      warrantyYears: 5,
    },
  },
  {
    name: "Bras Double Écran Heavy-Duty DuoFlex",
    slug: "bras-double-ecran-duoflex",
    sku: "ERG-ARM-002",
    description:
      "Support double écran indépendant pour configurations productives jusqu'à deux moniteurs 32 pouces. Réglage indépendant de la hauteur et de l'inclinaison.",
    price: 149.0,
    brand: "ErgoDesk",
    category: "Bras d'écran",
    inStock: true,
    stockCount: 14,
    variants: [
      { color: "Noir Carbone", colorCode: "#111827", key: "duoflex-black" },
    ],
    ergonomicSpecs: {
      vesaCompatibility: ["75x75", "100x100"],
      maxLoadKg: 16.0,
      adjustableHeightMinCm: 18,
      adjustableHeightMaxCm: 52,
      tiltAngleMinDeg: -45,
      tiltAngleMaxDeg: 85,
      materials: ["Aluminium", "Acier"],
      usage: ["BUREAU", "TELETRAVAIL"] as ("TELETRAVAIL" | "BUREAU" | "NOMADE")[],
      warrantyYears: 5,
    },
  },
  {
    name: "Support Laptop Aluminium Pliable AeroStand",
    slug: "support-laptop-aluminium-aerostand",
    sku: "ERG-LAP-001",
    description:
      "Rehausseur ultra-léger en aluminium anodisé avec 6 niveaux d'inclinaison et patins en silicone antidérapants. Idéal pour le télétravail nomade.",
    price: 39.9,
    brand: "NomadWork",
    category: "Rehausseurs laptop",
    inStock: true,
    stockCount: 40,
    variants: [
      { color: "Argent Anodisé", colorCode: "#D1D5DB", key: "aerostand-silver" },
      { color: "Gris Anthracite", colorCode: "#374151", key: "aerostand-anthracite" },
    ],
    ergonomicSpecs: {
      vesaCompatibility: [],
      maxLoadKg: 5.0,
      adjustableHeightMinCm: 6,
      adjustableHeightMaxCm: 18,
      tiltAngleMinDeg: 15,
      tiltAngleMaxDeg: 45,
      materials: ["Aluminium", "Silicone"],
      usage: ["NOMADE", "TELETRAVAIL"] as ("TELETRAVAIL" | "BUREAU" | "NOMADE")[],
      warrantyYears: 2,
    },
  },
  {
    name: "Station Rehausseur Laptop Rotative 360° DeskRise",
    slug: "station-rehausseur-laptop-deskrise",
    sku: "ERG-LAP-002",
    description:
      "Support de bureau robuste avec base rotative à 360° et double articulation pour positionner votre ordinateur portable à hauteur exacte des yeux.",
    price: 59.0,
    brand: "ErgoDesk",
    category: "Rehausseurs laptop",
    inStock: true,
    stockCount: 18,
    variants: [
      { color: "Gris Sidéral", colorCode: "#4B5563", key: "deskrise-grey" },
    ],
    ergonomicSpecs: {
      vesaCompatibility: [],
      maxLoadKg: 8.0,
      adjustableHeightMinCm: 8,
      adjustableHeightMaxCm: 28,
      tiltAngleMinDeg: 0,
      tiltAngleMaxDeg: 60,
      materials: ["Aluminium", "Silicone"],
      usage: ["TELETRAVAIL", "BUREAU"] as ("TELETRAVAIL" | "BUREAU" | "NOMADE")[],
      warrantyYears: 3,
    },
  },
  {
    name: "Souris Verticale Sans Fil ErgoGrip 57°",
    slug: "souris-verticale-ergogrip-57",
    sku: "ERG-MOU-001",
    description:
      "Souris verticale inclinée à 57° réduisant la pronation de l'avant-bras. Capteur optique 4000 DPI, clics silencieux et double connexion Bluetooth / USB-C.",
    price: 64.9,
    brand: "PostureLab",
    category: "Souris verticales",
    inStock: true,
    stockCount: 30,
    variants: [
      { color: "Noir Graphite", colorCode: "#1F2937", key: "ergogrip-black" },
      { color: "Blanc Perle", colorCode: "#E5E7EB", key: "ergogrip-white" },
    ],
    ergonomicSpecs: {
      vesaCompatibility: [],
      maxLoadKg: null,
      adjustableHeightMinCm: null,
      adjustableHeightMaxCm: null,
      tiltAngleMinDeg: 57,
      tiltAngleMaxDeg: 57,
      materials: ["ABS recyclé", "Silicone"],
      usage: ["TELETRAVAIL", "BUREAU", "NOMADE"] as ("TELETRAVAIL" | "BUREAU" | "NOMADE")[],
      warrantyYears: 2,
    },
  },
  {
    name: "Trackball Ergonomique Pouce PrecisionBall",
    slug: "trackball-ergonomique-precisionball",
    sku: "ERG-MOU-002",
    description:
      "Souris trackball fixe éliminant les déplacements du poignet sur les petits bureaux. Charnière réglable de 0° à 20°.",
    price: 79.0,
    brand: "PostureLab",
    category: "Souris verticales",
    inStock: true,
    stockCount: 12,
    variants: [
      { color: "Anthracite", colorCode: "#374151", key: "precisionball-grey" },
    ],
    ergonomicSpecs: {
      vesaCompatibility: [],
      maxLoadKg: null,
      adjustableHeightMinCm: null,
      adjustableHeightMaxCm: null,
      tiltAngleMinDeg: 0,
      tiltAngleMaxDeg: 20,
      materials: ["ABS", "Acier"],
      usage: ["TELETRAVAIL", "BUREAU"] as ("TELETRAVAIL" | "BUREAU" | "NOMADE")[],
      warrantyYears: 2,
    },
  },
  {
    name: "Clavier Compact Sans Fil SplitKey 65%",
    slug: "clavier-compact-splitkey-65",
    sku: "ERG-KEY-001",
    description:
      "Clavier mécanique compact sans pavé numérique pour rapprocher la souris de l'axe de l'épaule. Switchs tactiles silencieux et inclinaison négative.",
    price: 119.0,
    brand: "KeyFlow",
    category: "Claviers split",
    inStock: true,
    stockCount: 20,
    variants: [
      { color: "Noir Mat", colorCode: "#111827", key: "splitkey-black" },
    ],
    ergonomicSpecs: {
      vesaCompatibility: [],
      maxLoadKg: null,
      adjustableHeightMinCm: 2,
      adjustableHeightMaxCm: 4,
      tiltAngleMinDeg: -4,
      tiltAngleMaxDeg: 8,
      materials: ["Aluminium", "PBT"],
      usage: ["TELETRAVAIL", "BUREAU", "NOMADE"] as ("TELETRAVAIL" | "BUREAU" | "NOMADE")[],
      warrantyYears: 2,
    },
  },
  {
    name: "Clavier Split Tenting ErgoSplit Pro",
    slug: "clavier-split-tenting-ergosplit-pro",
    sku: "ERG-KEY-002",
    description:
      "Clavier en deux parties séparables avec pieds de tenting réglables jusqu'à 15° pour une posture neutre des poignets et des épaules.",
    price: 189.0,
    brand: "KeyFlow",
    category: "Claviers split",
    inStock: true,
    stockCount: 8,
    variants: [
      { color: "Gris Titane", colorCode: "#4B5563", key: "ergosplit-titanium" },
    ],
    ergonomicSpecs: {
      vesaCompatibility: [],
      maxLoadKg: null,
      adjustableHeightMinCm: 2,
      adjustableHeightMaxCm: 6,
      tiltAngleMinDeg: 0,
      tiltAngleMaxDeg: 15,
      materials: ["Aluminium", "PBT"],
      usage: ["BUREAU", "TELETRAVAIL"] as ("TELETRAVAIL" | "BUREAU" | "NOMADE")[],
      warrantyYears: 3,
    },
  },
  {
    name: "Repose-Poignet Mémoire de Forme CloudRest Clavier",
    slug: "repose-poignet-memoire-forme-cloudrest",
    sku: "ERG-WRT-001",
    description:
      "Coussin ergonomique en mousse à mémoire de forme haute densité recouvert de tissu respirant. Réduit la pression sur le canal carpien.",
    price: 24.9,
    brand: "PostureLab",
    category: "Repose-poignets",
    inStock: true,
    stockCount: 55,
    variants: [
      { color: "Noir", colorCode: "#1F2937", key: "cloudrest-black" },
      { color: "Bleu Nuit", colorCode: "#1E3A8A", key: "cloudrest-navy" },
    ],
    ergonomicSpecs: {
      vesaCompatibility: [],
      maxLoadKg: null,
      adjustableHeightMinCm: 2.2,
      adjustableHeightMaxCm: 2.2,
      tiltAngleMinDeg: null,
      tiltAngleMaxDeg: null,
      materials: ["Mousse à mémoire de forme", "Tissu respirant", "Silicone"],
      usage: ["TELETRAVAIL", "BUREAU"] as ("TELETRAVAIL" | "BUREAU" | "NOMADE")[],
      warrantyYears: 2,
    },
  },
  {
    name: "Lampe de Bureau Asymétrique Barre Écran LumiBar Pro",
    slug: "lampe-bureau-asymetrique-lumibar-pro",
    sku: "ERG-LGT-001",
    description:
      "Barre lumineuse LED à optique asymétrique se fixant sur le haut de l'écran. Zéro reflet sur la dalle, réglage tactile de la température (2700K-6500K) et capteur de luminosité ambiante.",
    price: 69.9,
    brand: "LumiWork",
    category: "Éclairage de bureau",
    inStock: true,
    stockCount: 22,
    variants: [
      { color: "Noir Anodisé", colorCode: "#111827", key: "lumibar-black" },
    ],
    ergonomicSpecs: {
      vesaCompatibility: [],
      maxLoadKg: null,
      adjustableHeightMinCm: null,
      adjustableHeightMaxCm: null,
      tiltAngleMinDeg: -15,
      tiltAngleMaxDeg: 35,
      materials: ["Aluminium", "ABS"],
      usage: ["TELETRAVAIL", "BUREAU"] as ("TELETRAVAIL" | "BUREAU" | "NOMADE")[],
      warrantyYears: 2,
    },
  },
];

async function main() {
  console.log("[Seed] Connexion à MongoDB via Prisma...");
  await prisma.$connect();
  console.log("[Seed] ✅ Connexion MongoDB établie.");

  console.log("[Seed] Insertion des catégories ergonomiques...");
  const categoryMap = new Map<string, string>();

  for (const cat of categoriesData) {
    const upserted = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {
        name: cat.name,
        description: cat.description,
        icon: cat.icon,
        order: cat.order,
        isActive: true,
      },
      create: cat,
    });
    categoryMap.set(cat.name, upserted.id);
    console.log(`[MongoDB] ✅ Catégorie prête : ${upserted.name} (${upserted.id})`);
  }

  console.log("[Seed] Upload des photos produits sur Cloudinary et insertion...");
  for (const prod of productsData) {
    const { variants, ...productFields } = prod;
    const uploadedImages = [];

    for (const variant of variants) {
      const label = `${prod.name} (${variant.color})`;
      const uploaded = await uploadProductImage(
        variant.key,
        label,
        variant.colorCode
      );
      uploadedImages.push({
        color: variant.color,
        colorCode: variant.colorCode,
        image: uploaded.secure_url,
        publicId: uploaded.public_id,
      });
    }

    const categoryId = categoryMap.get(prod.category) ?? null;
    const upsertedProduct = await prisma.product.upsert({
      where: { slug: prod.slug },
      update: {
        ...productFields,
        categoryId,
        images: uploadedImages,
      },
      create: {
        ...productFields,
        categoryId,
        images: uploadedImages,
      },
    });

    console.log(
      `[MongoDB] ✅ Produit inséré/mis à jour : ${upsertedProduct.name} (${upsertedProduct.id})`
    );
  }

  console.log(
    `[Seed] 🎉 Terminé : ${categoriesData.length} catégories et ${productsData.length} produits insérés avec leurs photos Cloudinary.`
  );
}

main()
  .catch((error) => {
    console.error("[Seed] ❌ Erreur critique :", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    console.log("[Seed] Connexion MongoDB fermée.");
  });