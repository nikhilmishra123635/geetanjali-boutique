# Geetanjali Boutique

Premium traditional Indian boutique ecommerce website built with **Next.js + Tailwind CSS + Framer Motion + Stripe + MongoDB + Cloudinary**.

## Features
- Luxury-themed responsive design (gold, ivory, maroon palette)
- Home, Shop, Product detail, Cart, Checkout, Wishlist, Order tracking, Auth
- Admin dashboard with product/order/inventory/sales sections
- Product search + category filters (Lehenga, Blouse, Saree, Dupatta)
- API routes prepared for product listing and Stripe checkout
- SEO-ready metadata in app layout

## Quick Start
```bash
npm install
npm run dev
```

## Environment
Copy `.env.example` into `.env.local` and fill in values.

## Deployment to Vercel
1. Push repo to GitHub.
2. Import project in Vercel.
3. Add environment variables from `.env.example`.
4. Deploy.

## Production-ready Structure
```
app/
  api/
  admin/
  auth/
  cart/
  checkout/
  contact/
  order-tracking/
  product/[id]/
  shop/
  wishlist/
components/
lib/
data/
```
