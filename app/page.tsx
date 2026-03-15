import Link from "next/link";
import { AnimatedSection } from "@/components/AnimatedSection";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/data/products";

export default function HomePage() {
  return (
    <div className="space-y-20">
      <section className="pattern-overlay maroon-gradient relative overflow-hidden rounded-3xl px-6 py-20 text-ivory shadow-luxe md:px-14">
        <div className="max-w-3xl space-y-6">
          <p className="text-sm uppercase tracking-[0.35em] text-gold">Luxury Indian Couture</p>
          <h1 className="font-display text-4xl leading-tight md:text-6xl">Geetanjali Boutique</h1>
          <p className="text-lg text-ivory/85">
            Where timeless tradition meets modern elegance. Explore handcrafted lehengas, sarees, blouses and dupattas.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/shop" className="rounded-full bg-gold px-6 py-3 font-semibold text-charcoal">Shop Collection</Link>
            <Link href="/about" className="rounded-full border border-gold px-6 py-3">Our Story</Link>
          </div>
        </div>
      </section>

      <AnimatedSection>
        <section className="space-y-6">
          <div className="flex items-end justify-between">
            <h2 className="font-display text-3xl text-maroon">Featured Collections</h2>
            <Link href="/shop" className="text-sm font-semibold text-maroon">View all</Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </section>
      </AnimatedSection>
    </div>
  );
}
