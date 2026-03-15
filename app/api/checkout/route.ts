import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";

export async function POST() {
  if (!process.env.NEXT_PUBLIC_BASE_URL) {
    return NextResponse.json(
      { message: "Set NEXT_PUBLIC_BASE_URL and Stripe keys in environment variables." },
      { status: 400 }
    );
  }

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    payment_method_types: ["card"],
    line_items: [
      {
        price_data: {
          currency: "inr",
          product_data: { name: "Geetanjali Boutique Order" },
          unit_amount: 4899900
        },
        quantity: 1
      }
    ],
    success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/order-tracking`,
    cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/cart`
  });

  return NextResponse.json({ id: session.id, url: session.url });
}
