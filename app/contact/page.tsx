export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <h1 className="font-display text-4xl text-maroon">Contact</h1>
      <form className="space-y-4 rounded-2xl border border-gold/30 bg-white p-6 shadow-luxe">
        <input className="w-full rounded-lg border p-3" placeholder="Name" />
        <input className="w-full rounded-lg border p-3" placeholder="Email" />
        <textarea className="h-40 w-full rounded-lg border p-3" placeholder="Message" />
        <button className="rounded-full bg-maroon px-5 py-2 text-ivory">Send</button>
      </form>
    </div>
  );
}
