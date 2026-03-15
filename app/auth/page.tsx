export default function AuthPage() {
  return (
    <div className="mx-auto max-w-lg space-y-6">
      <h1 className="font-display text-4xl text-maroon">Login / Register</h1>
      <form className="space-y-4 rounded-2xl border border-gold/30 bg-white p-6 shadow-luxe">
        <input className="w-full rounded-lg border p-3" type="email" placeholder="Email" />
        <input className="w-full rounded-lg border p-3" type="password" placeholder="Password" />
        <button className="w-full rounded-full bg-maroon px-4 py-3 text-ivory">Continue</button>
      </form>
    </div>
  );
}
