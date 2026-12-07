export const revalidate = 0;

import Container from "./components/Container";
import HomeBanner from "./components/HomeBanner";
import NullData from "./components/products/NullData";
import ProductCard from "./components/products/ProductCard";
import getProducts, { IProductsParams } from "@/actions/getProducts";

interface HomeProps {
  searchParams: IProductsParams;
}

export default async function Home({ searchParams }: HomeProps) {
  const products = await getProducts(searchParams);

  return (
    <main className="px-4 pb-8 pt-6 sm:px-6 sm:pt-8 lg:px-8">
      <Container>
        <HomeBanner />

        <section id="catalogue" aria-label="Product catalogue" className="scroll-mt-40 pt-14 sm:pt-16">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-pink-600">
                Made for everyday
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                Explore the collection
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">
                Find your next favourite, from useful essentials to the latest technology.
              </p>
            </div>
            <span className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 shadow-sm">
              {products.length} {products.length === 1 ? "product" : "products"}
            </span>
          </div>

          {products.length === 0 ? (
            <NullData title="No products found. Try another search or clear the filters." />
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
              {products.map((product) => (
                <ProductCard key={product.id} data={product} />
              ))}
            </div>
          )}
        </section>
      </Container>
    </main>
  );
}
