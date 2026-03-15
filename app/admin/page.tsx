const cards = [
  { title: "Product Management", desc: "Add, edit and delete product catalog entries." },
  { title: "Order Management", desc: "Track and update order statuses in real-time." },
  { title: "Inventory Tracking", desc: "Monitor stock levels and low inventory alerts." },
  { title: "Sales Analytics", desc: "View revenue trends and best-selling products." }
];

export default function AdminPage() {
  return (
    <div className="space-y-8">
      <h1 className="font-display text-4xl text-maroon">Admin Dashboard</h1>
      <div className="grid gap-6 md:grid-cols-2">
        {cards.map((card) => (
          <article key={card.title} className="rounded-2xl border border-gold/30 bg-white p-6 shadow-luxe">
            <h2 className="font-display text-2xl text-maroon">{card.title}</h2>
            <p className="mt-2 text-charcoal/75">{card.desc}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
