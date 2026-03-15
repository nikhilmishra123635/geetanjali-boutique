import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Geetanjali Boutique | Premium Indian Traditional Ecommerce",
  description:
    "Luxury Indian boutique for lehengas, sarees, blouses, and dupattas with secure checkout, wishlist, and premium handcrafted collections."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="mx-auto min-h-screen max-w-7xl px-4 py-6">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
