export default function CheckoutPage() {
  return (
    <div className="space-y-6">
      <h1 className="font-display text-4xl text-maroon">Secure Checkout</h1>
      <form className="grid gap-4 rounded-2xl border border-gold/30 bg-white p-6 shadow-luxe md:grid-cols-2">
        <input className="rounded-lg border p-3" placeholder="Full name" />
        <input className="rounded-lg border p-3" placeholder="Email" />
        <input className="rounded-lg border p-3 md:col-span-2" placeholder="Address" />
        <input className="rounded-lg border p-3" placeholder="City" />
        <input className="rounded-lg border p-3" placeholder="PIN Code" />
        <button className="gold-gradient rounded-full px-6 py-3 font-semibold text-charcoal md:col-span-2" type="submit">
          Pay with Stripe
        </button>
      </form>
    </div>
  );
}
