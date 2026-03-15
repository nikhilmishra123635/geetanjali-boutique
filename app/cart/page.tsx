import Link from "next/link";

export default function CartPage() {
  return (
    <div className="space-y-6">
      <h1 className="font-display text-4xl text-maroon">Shopping Cart</h1>
      <div className="rounded-2xl border border-gold/30 bg-white p-6 shadow-luxe">
        <p className="text-charcoal/70">Your selected couture pieces appear here.</p>
        <div className="mt-4 flex items-center justify-between border-t pt-4">
          <p className="font-semibold">Estimated Total: ₹48,999</p>
          <Link href="/checkout" className="rounded-full bg-maroon px-5 py-2 text-ivory">Checkout</Link>
        </div>
      </div>
    </div>
  );
}
