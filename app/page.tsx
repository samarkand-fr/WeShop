export const revalidate = 0;

import Container from "./components/Container";
import HomeBanner from "./components/HomeBanner";
import CatalogFilters from "./components/products/CatalogFilters";
import NullData from "./components/products/NullData";
import ProductCard from "./components/products/ProductCard";
import getProducts from "@/actions/getProducts";
import { UsageContext } from "@prisma/client";

interface RawSearchParams {
  category?: string;
  searchTerm?: string;
  minPrice?: string;
  maxPrice?: string;
  inStock?: string;
  vesa?: string;
  minLoadKg?: string;
  minHeightCm?: string;
  material?: string;
  usage?: string;
  sortBy?: string;
}

interface HomeProps {
  searchParams: RawSearchParams;
}

function parseNumberParam(value?: string): number | null {
  if (!value) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

const VALID_USAGES = new Set<string>(["TELETRAVAIL", "BUREAU", "NOMADE"]);

export default async function Home({ searchParams }: HomeProps) {
  const usage =
    searchParams.usage && VALID_USAGES.has(searchParams.usage)
      ? (searchParams.usage as UsageContext)
      : null;

  const sortBy =
    searchParams.sortBy === "price_asc" ||
    searchParams.sortBy === "price_desc" ||
    searchParams.sortBy === "newest"
      ? searchParams.sortBy
      : null;

  const products = await getProducts({
    category: searchParams.category ?? null,
    searchTerm: searchParams.searchTerm ?? null,
    minPrice: parseNumberParam(searchParams.minPrice),
    maxPrice: parseNumberParam(searchParams.maxPrice),
    inStock:
      searchParams.inStock === "true"
        ? true
        : searchParams.inStock === "false"
          ? false
          : null,
    vesa: searchParams.vesa ?? null,
    minLoadKg: parseNumberParam(searchParams.minLoadKg),
    minHeightCm: parseNumberParam(searchParams.minHeightCm),
    material: searchParams.material ?? null,
    usage,
    sortBy,
  });

  return (
    <main className="px-4 pb-12 pt-6 sm:px-6 sm:pt-8 lg:px-8">
      <Container>
        <HomeBanner />

        <section
          id="catalogue"
          aria-label="Catalogue ergonomique"
          className="scroll-mt-40 pt-6 sm:pt-10"
        >
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2D5A43]">
                Confort &amp; Posture
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#18181B] sm:text-4xl">
                Explorez la collection ergonomique
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-[#52525B] sm:text-base">
                Des équipements pensés pour prévenir les tensions cervicales et optimiser votre poste de télétravail.
              </p>
            </div>
            <span className="rounded-full border border-[#E5E7EB] bg-white px-4 py-2 text-sm font-medium text-[#52525B] shadow-card">
              {products.length} {products.length <= 1 ? "produit" : "produits"}
            </span>
          </div>

          <CatalogFilters />

          {products.length === 0 ? (
            <NullData title="Aucun produit ne correspond à vos critères." />
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {products.map((product) => (
                <ProductCard key={product.id} data={product} />
              ))}
            </div>
          )}
        </section>

        <section
          aria-label="Engagements ergonomiques"
          className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-card">
            <span className="inline-block rounded-full bg-[#EEF4F0] px-3 py-1 text-xs font-semibold text-[#2D5A43]">
              01 · Posture saine
            </span>
            <h3 className="mt-3 text-lg font-semibold text-[#18181B]">
              Alignement nuque &amp; poignets
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
              Nos bras articulés, supports laptop et souris verticales réduisent
              la fatigue cervicale et la tension du canal carpien dès les
              premiers jours.
            </p>
          </div>

          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-card">
            <span className="inline-block rounded-full bg-[#FAF1EB] px-3 py-1 text-xs font-semibold text-[#C27849]">
              02 · Compatibilité universelle
            </span>
            <h3 className="mt-3 text-lg font-semibold text-[#18181B]">
              Standards VESA &amp; réglages précis
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
              Chaque fiche indique la charge max en kg, la plage de hauteur en
              cm et les standards VESA 75×75 / 100×100 pour un choix sans erreur.
            </p>
          </div>

          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-card">
            <span className="inline-block rounded-full bg-[#EEF4F0] px-3 py-1 text-xs font-semibold text-[#2D5A43]">
              03 · Conception durable
            </span>
            <h3 className="mt-3 text-lg font-semibold text-[#18181B]">
              Aluminium, acier &amp; garantie 2–5 ans
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
              Des matériaux robustes et recyclables sélectionnés pour durer,
              livrés rapidement avec retour possible sous 30 jours.
            </p>
          </div>
        </section>
      </Container>
    </main>
  );
}
