import { Store } from "lucide-react";
import { EmptyState } from "@/components/empty-state";
import { Hero } from "@/components/home/hero";
import {
  Brands,
  CategoryRails,
  CategoryTiles,
  FeaturedDeals,
  ProductSection,
  PromoBanner,
  TopSellers,
  TrustBadges,
} from "@/components/home/sections";
import { BestTabs, DealOfDay, FlashDeal } from "@/components/home/timed-sections";
import { ProductGrid } from "@/components/storefront/product-card";
import { SectionHeader } from "@/components/storefront/section-header";
import { getDepartments, getHomeData } from "@/lib/catalog/queries";

/** Home.dc.html — section order matches the mockup. */
export default async function HomePage() {
  const [departments, home] = await Promise.all([getDepartments(), getHomeData()]);

  const hasCatalog = home.newArrivals.length > 0;

  return (
    <>
      <Hero departments={departments} />

      {!hasCatalog ? (
        <EmptyState
          icon={Store}
          title="The marketplace is getting ready"
          message="Sellers are setting up their stores. Check back soon, or open your own store on Covet."
          action={{ label: "Open a store", href: "/vendor/register" }}
        />
      ) : (
        <>
          {home.flashDeal && <FlashDeal deal={home.flashDeal} />}

          <ProductSection
            title="Featured Products"
            subtitle="Hand-picked by our merchandising team this week."
            href="/search?featured=1"
            products={home.featured}
          />

          <CategoryTiles tiles={home.departmentTiles} />
          <FeaturedDeals products={home.featuredDeals} />
          <PromoBanner />
          <TopSellers sellers={home.topSellers} />

          {/* Deal of the Day + Latest */}
          <section aria-label="Deal of the day and latest products" className="mx-auto max-w-page px-cpad pt-18">
            <div className={`grid grid-cols-1 items-start gap-6 ${home.dealOfDay ? "lg:grid-cols-[340px_1fr]" : ""}`}>
              {home.dealOfDay && <DealOfDay deal={home.dealOfDay} />}
              <div>
                <SectionHeader title="Latest Products" href="/search?sort=newest" />
                <ProductGrid products={home.latest} min="200px" />
              </div>
            </div>
          </section>

          <ProductSection
            id="new-arrivals"
            title="New Arrivals"
            subtitle="Fresh drops from across the marketplace."
            href="/search?sort=newest"
            products={home.newArrivals}
          />

          <BestTabs bestSelling={home.bestSelling} topRated={home.topRated} />
          <Brands brands={home.brands} />
          <CategoryRails rails={home.rails} />
        </>
      )}

      <TrustBadges />
    </>
  );
}
