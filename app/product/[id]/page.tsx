import { notFound } from "next/navigation";
import Link from "next/link";
import { products } from "@/data/products";

export default function ProductDetail({ params }: { params: { id: string } }) {
  const product = products.find((item) => item._id === params.id);
  if (!product) return notFound();

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <img src={product.image} alt={product.name} className="h-[500px] w-full rounded-2xl object-cover shadow-luxe" />
      <div className="space-y-5">
        <p className="text-xs uppercase tracking-[0.2em] text-maroon/70">{product.category}</p>
        <h1 className="font-display text-4xl text-maroon">{product.name}</h1>
        <p className="text-2xl font-semibold">₹{product.price.toLocaleString("en-IN")}</p>
        <p className="text-charcoal/80">{product.description}</p>
        <div className="flex gap-3">
          <Link href="/cart" className="rounded-full bg-maroon px-6 py-3 text-ivory">Add to Cart</Link>
          <button className="rounded-full border border-maroon px-6 py-3 text-maroon">Add to Wishlist</button>
        </div>
      </div>
    </div>
  );
}
