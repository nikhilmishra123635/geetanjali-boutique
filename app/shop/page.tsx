"use client";

import { useMemo, useState } from "react";
import { categories, products } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [query, setQuery] = useState("");

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const categoryMatch = selectedCategory === "All" || product.category === selectedCategory;
      const searchMatch = product.name.toLowerCase().includes(query.toLowerCase());
      return categoryMatch && searchMatch;
    });
  }, [query, selectedCategory]);

  return (
    <div className="space-y-8">
      <h1 className="font-display text-4xl text-maroon">Shop</h1>
      <div className="grid gap-4 rounded-2xl border border-gold/30 bg-white p-4 md:grid-cols-[1fr_auto]">
        <input
          className="w-full rounded-full border border-maroon/20 px-4 py-2"
          placeholder="Search products..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-4 py-2 text-sm ${selectedCategory === category ? "bg-maroon text-ivory" : "border border-maroon text-maroon"}`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredProducts.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
}
