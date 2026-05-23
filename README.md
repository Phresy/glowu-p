# GlowUp Beauty Studio — Next.js 14 Landing Page

A high-conversion landing page for a beauty salon, built to drive WhatsApp bookings.

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
glowup/
├── app/
│   ├── layout.tsx        # Root layout with metadata & fonts
│   ├── page.tsx          # Main page — assembles all sections
│   └── globals.css       # Global styles, animations, utilities
├── components/
│   ├── Header.tsx         # Sticky nav with mobile hamburger menu
│   ├── HeroSection.tsx    # Hero with tagline & primary CTA
│   ├── ServicesSection.tsx # Service cards grid
│   ├── PricingSection.tsx  # Pricing list
│   ├── HowItWorksSection.tsx # 3-step booking process
│   ├── TrustSection.tsx   # Credibility / trust signals
│   ├── CTASection.tsx     # Final call-to-action
│   ├── Footer.tsx         # Footer with links
│   ├── WhatsAppButton.tsx # Reusable WhatsApp CTA button
│   ├── ScrollRevealInit.tsx # Scroll animation initializer
│   └── useScrollReveal.tsx  # Intersection Observer hook
├── tailwind.config.js
├── next.config.js
├── tsconfig.json
└── package.json
```

## ⚙️ Configuration

### 1. Set your WhatsApp number

In `components/WhatsAppButton.tsx`, replace:
```ts
const WHATSAPP_NUMBER = "233000000000";
```
with your real WhatsApp number including country code (no + sign).

Also update the same number in:
- `components/ServicesSection.tsx`
- `components/CTASection.tsx`
- `components/Footer.tsx`

### 2. Update business hours

Edit the hours in `components/Footer.tsx`.

## 🎨 Design System

| Token | Value |
|-------|-------|
| Primary font | Cormorant Garamond (display/headings) |
| Body font | DM Sans |
| Brand color | Rose `#f43f5e` |
| Background | Cream `#fefaf7` |
| Petal | `#fdf0f3` |

## 🌐 Deploy to Vercel

```bash
npm run build
vercel --prod
```

Or connect your GitHub repo to [vercel.com](https://vercel.com) for automatic deploys.

## 📱 Features

- ✅ Mobile-first responsive design
- ✅ Sticky header with mobile hamburger menu
- ✅ Scroll reveal animations (Intersection Observer)
- ✅ WhatsApp deep link with pre-filled message
- ✅ Hover animations on cards
- ✅ Floating icon animations
- ✅ SEO metadata & Open Graph tags
- ✅ Static export ready (`output: 'export'`)
