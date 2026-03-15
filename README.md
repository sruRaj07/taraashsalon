# TaRaash Salon Website

A premium, mobile-first salon demo website built with React, Vite, Tailwind CSS, Framer Motion, React Router and Lucide Icons.

## File Structure

```text
taraash-salon-website/
├── public/
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── BookingForm.jsx
│   │   ├── CTASection.jsx
│   │   ├── Footer.jsx
│   │   ├── Gallery.jsx
│   │   ├── Hero.jsx
│   │   ├── MapSection.jsx
│   │   ├── Navbar.jsx
│   │   ├── ScrollProgress.jsx
│   │   ├── ScrollToTopButton.jsx
│   │   ├── ServiceCard.jsx
│   │   ├── Services.jsx
│   │   ├── SpecialOffers.jsx
│   │   ├── Testimonials.jsx
│   │   └── WhatsAppButton.jsx
│   ├── data/
│   │   ├── salonConfig.json
│   │   ├── services.json
│   │   └── testimonials.json
│   ├── pages/
│   │   ├── BookingPage.jsx
│   │   ├── ContactPage.jsx
│   │   ├── GalleryPage.jsx
│   │   ├── Home.jsx
│   │   └── ServicesPage.jsx
│   ├── utils/
│   │   └── seo.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## Features

- Luxury salon-inspired visual design with Playfair Display and Poppins
- Sticky navbar, scroll progress indicator, scroll-to-top button and CTA popup
- Responsive pages for Home, Services, Gallery, Booking and Contact
- Booking form with validation and success state
- Floating WhatsApp booking button with prefilled message
- SEO-ready metadata and JSON-LD `BeautySalon` schema
- Lazy-loaded imagery, route-based code splitting and mobile-first layout

## Installation

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
```

## Deployment

### Vercel

1. Push the project to GitHub.
2. Import the repository in Vercel.
3. Framework preset: `Vite`
4. Build command: `npm run build`
5. Output directory: `dist`

### Netlify

1. Push the project to GitHub.
2. Create a new site from the repository in Netlify.
3. Build command: `npm run build`
4. Publish directory: `dist`

## Notes

- Update `src/data/salonConfig.json` to customize brand content, contact details, offers and SEO.
- Replace demo image URLs with real salon photography for the strongest sales impact.
