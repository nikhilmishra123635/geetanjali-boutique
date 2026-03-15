import Link from "next/link";

type Product = {
  _id: string;
  name: string;
  category: string;
  price: number;
  image: string;
};

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-gold/40 bg-white shadow-luxe transition hover:-translate-y-1">
      <img src={product.image} alt={product.name} className="h-72 w-full object-cover" />
      <div className="space-y-2 p-4">
        <p className="text-xs uppercase tracking-[0.2em] text-maroon/70">{product.category}</p>
        <h3 className="font-display text-lg text-maroon">{product.name}</h3>
        <p className="font-semibold">₹{product.price.toLocaleString("en-IN")}</p>
        <div className="flex gap-2">
          <Link href={`/product/${product._id}`} className="rounded-full bg-maroon px-4 py-2 text-sm text-ivory">
            View
          </Link>
          <button className="rounded-full border border-maroon px-4 py-2 text-sm text-maroon">Wishlist</button>
        </div>
      </div>
    </article>
  );
}
