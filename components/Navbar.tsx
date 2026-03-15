import Link from "next/link";

const links = [
  ["Home", "/"],
  ["Shop", "/shop"],
  ["Wishlist", "/wishlist"],
  ["Order Tracking", "/order-tracking"],
  ["About", "/about"],
  ["Contact", "/contact"],
  ["Admin", "/admin"]
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-gold/30 bg-ivory/95 backdrop-blur-sm">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <Link href="/" className="font-display text-2xl font-semibold text-maroon">
          Geetanjali Boutique
        </Link>
        <div className="hidden gap-5 md:flex">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="text-sm font-medium text-charcoal transition hover:text-maroon">
              {label}
            </Link>
          ))}
        </div>
        <div className="flex gap-4 text-sm font-medium">
          <Link href="/cart">Cart</Link>
          <Link href="/auth">Login</Link>
        </div>
      </nav>
    </header>
  );
}
