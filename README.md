# Life in Color Nail Spa — Website

A stunning one-page landing site for LiC Nails (Life in Color Nail Spa), built with Next.js 14, Tailwind CSS, and Framer Motion.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

Copy `.env.local.example` to `.env.local` and fill in your Twilio credentials:

| Variable | Description |
|---|---|
| `TWILIO_ACCOUNT_SID` | Twilio Account SID |
| `TWILIO_AUTH_TOKEN` | Twilio Auth Token |
| `TWILIO_PHONE_NUMBER` | Your Twilio phone number (e.g. `+1234567890`) |

> Without Twilio credentials, the contact form still works — inquiries are logged server-side but no SMS is sent.

## Deploy to Vercel

1. Push to GitHub
2. Import in [vercel.com/new](https://vercel.com/new)
3. Add environment variables in Vercel project settings
4. Deploy — done!

## Customization

- **Photos:** Replace Unsplash URLs in `components/Gallery.tsx` and `components/About.tsx` with real salon photos
- **Google Maps:** Update the iframe URL in `components/Location.tsx` with the actual business location
- **Booking:** Integrate a booking system (Calendly, Square, etc.) by updating the CTA links
- **Domain:** Connect a custom domain in Vercel settings

## Tech Stack

- Next.js 14 (App Router)
- Tailwind CSS
- Framer Motion
- TypeScript
- Twilio (SMS via API route)
