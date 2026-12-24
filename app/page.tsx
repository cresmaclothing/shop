import type { Metadata } from "next";

import { ProductsGrid } from "@/components/product/products-grid";
import { Container } from "@/components/ui/container";
import { Page } from "@/components/ui/page";
import { Sections } from "@/components/ui/sections";
import { shopConfig } from "@/lib/config";
import { buildAlternates, buildOpenGraph } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const title = "Home";
  const description = "Explore featured products, curated collections, and seasonal campaigns.";
  return {
    alternates: buildAlternates({ pathname: "/" }),
    description,
    openGraph: buildOpenGraph({
      description,
      title,
      type: "website",
      url: "/",
    }),
    title: `${title} | ${shopConfig.site.name}`,
  };
}


export default function HomePage() {
  return (
    <Page className="pt-0">
      <Sections>
        <section className="grid grid-cols-1 md:grid-cols-2 bg-[#f5f2ed] min-h-[620px]">
          <div className="flex flex-col justify-center items-start px-8 py-16 md:px-16 lg:px-24">
            <p className="text-xs tracking-[0.3em] uppercase text-neutral-500 mb-6">
              CRESMA · EVERYDAY COLLECTION
            </p>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-light leading-tight text-neutral-900">
              Everyday,
              <br />
              Elevated.
            </h1>

            <p className="mt-6 max-w-md text-base md:text-lg leading-relaxed text-neutral-600">
              Discover premium everyday wear, designed for effortless style and made to stand out.
            </p>

            <a
              href="/collections/all"
              className="mt-9 inline-block bg-neutral-900 px-9 py-4 text-sm tracking-[0.2em] text-white hover:bg-neutral-700 transition-colors"
            >
              SHOP NOW
            </a>

            <p className="mt-8 text-xs tracking-widest text-neutral-500">
              QUIET LUXURY. EVERYDAY COMFORT.
            </p>
          </div>

          <div className="relative min-h-[480px] md:min-h-[620px]">
            <img
              src="/cresma-hero.webp.jpg"
              alt="CRESMA premium graphic T-shirt"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
          </div>
        </section>

        <Container>
          <ProductsGrid
            title="Products"
            eagerCount={4}
            limit={8}
            collectionUrl="/collections/all"
          />
        </Container>
      </Sections>
    </Page>
  );
}
