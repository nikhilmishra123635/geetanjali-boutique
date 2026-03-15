export default function OrderTrackingPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <h1 className="font-display text-4xl text-maroon">Order Tracking</h1>
      <div className="rounded-2xl border border-gold/30 bg-white p-6 shadow-luxe">
        <input className="w-full rounded-lg border p-3" placeholder="Enter order ID" />
        <button className="mt-4 rounded-full bg-maroon px-6 py-2 text-ivory">Track Order</button>
      </div>
    </div>
  );
}
