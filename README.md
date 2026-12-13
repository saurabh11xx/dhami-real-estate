# Dhami Real Estate & Construction
## Premium Real Estate Consultancy Website

A production-ready website built for **Dhami Real Estate & Construction**, a boutique real estate consultancy and property advisory firm operating in **Noida, Greater Noida, and Delhi NCR**.

---

### Key Features & Architecture

- **Human-Crafted Brand Identity:** Minimal, architectural, editorial design utilizing a curated color palette:
  - Warm Ivory (`#F8F7F4`)
  - Deep Forest Green (`#27483A`)
  - Charcoal (`#1F2926`)
  - Soft Sandstone (`#E9E5DD`)
  - Muted Brass (`#B8915B`)
- **Typography:** Refined typography pairing using *Plus Jakarta Sans* and *Playfair Display*.
- **Technical SEO & HTML Pre-rendering:** Full static HTML pre-rendering (`prerender.js`) generating search-engine-readable static pages for all 18 public routes, complete with route-specific `<title>`, `<meta description>`, OpenGraph tags, and Schema.org JSON-LD structured data (`RealEstateAgent`, `Accommodation`, `BreadcrumbList`).
- **Interactive Property Search & Filters:** Filter properties by Buy / Rent purpose, property category (Apartments, Builder Floors, Commercial, Plots), locality, and budget. All filter states sync with URL search parameters.
- **Dedicated Service Pages:** In-depth guidance for buying assistance (`/services/buy-property`), selling assistance (`/services/sell-property`), and rental services (`/services/rental-properties`).
- **Real Micro-Market Knowledge:** Flagship coverage for **Wave Amore (Sector 32)** and **Godrej Woods (Sector 43)** alongside distinct local insights across Noida sectors (Sector 150, Sector 50, Sector 78, Sector 62, Sector 137), Greater Noida West, and Delhi NCR.
- **Zero Fabricated Claims:** Transparent disclaimer, clear labelling of demonstration listings, and no fake statistics or false credentials.
- **Direct WhatsApp & Phone Integration:** Verified WhatsApp links with pre-filled context-specific messages (including property titles and IDs), phone `tel:` links, and an on-demand Google Maps preview.
- **Mobile-First Responsiveness:** Clean navigation drawer, touch-friendly UI, and a sticky bottom contact bar for mobile screens that never obscures content.

---

### Project Structure

```text
Real-Estate/
├── index.html                     # Root HTML template with Google Fonts & SEO tags
├── package.json                   # Dependencies and build scripts
├── vite.config.js                 # Vite configuration
├── tailwind.config.js             # Custom colors, typography & design tokens
├── postcss.config.js              # PostCSS configuration
├── prerender.js                   # Node.js static generation script
├── vercel.json                    # Vercel clean URLs, build & caching config
├── public/
│   ├── favicon.svg                # Architectural monogram favicon
│   ├── robots.txt                 # Search engine crawling rules
│   ├── sitemap.xml                # Canonical XML sitemap for Google
│   └── site.webmanifest           # Progressive web app manifest
├── src/
│   ├── main.jsx                   # Client-side hydration and mounting
│   ├── entry-server.jsx           # Server-side render entry point
│   ├── App.jsx                    # Routing table
│   ├── index.css                  # Tailwind styles and custom button/card tokens
│   ├── config/
│   │   ├── business.js            # Central single source of truth configuration
│   │   └── seo.js                 # Route SEO metadata & Schema.org generators
│   ├── data/
│   │   ├── projects.js            # Flagship developments (Wave Amore & Godrej Woods)
│   │   ├── properties.js          # Property inventory data & price filters
│   │   ├── services.js            # Service definitions & guidance frameworks
│   │   └── areas.js               # Sector micro-market local knowledge
│   ├── components/
│   │   ├── common/                # Reusable UI (SeoHead, PropertyCard, ContactForm, etc.)
│   │   ├── layout/                # Header, Footer, Layout wrapper
│   │   └── home/                  # Homepage strategic sections (Hero, FeaturedProjects, Services, etc.)
│   └── pages/                     # Route pages (Home, About, Services, Properties, etc.)
├── OWNER_CONTENT_CHECKLIST.md     # Business information needed before production launch
└── GOOGLE_BUSINESS_SEO_SETUP.md   # Google Maps & Search Console setup guide
```

---

### Getting Started

#### Prerequisites
- Node.js (version 18 or higher; tested on v22)
- npm (version 9 or higher)

#### 1. Install Dependencies
```bash
npm install
```

#### 2. Run Development Server
```bash
npm run dev
```
Open `http://localhost:5180/` in your browser.

#### 3. Build Production Bundle with HTML Pre-rendering
```bash
npm run build
```
This command executes:
1. `vite build` (client-side bundle in `dist/`)
2. `vite build --ssr src/entry-server.jsx` (SSR bundle in `dist-ssr/`)
3. `node prerender.js` (generates pre-rendered static HTML files for all routes in `dist/` with full SEO tags and cleans up `dist-ssr/`)

#### 4. Preview the Production Build Locally
```bash
npm run preview
```
Open `http://localhost:5180/` to inspect the pre-rendered production website.

---

### Deployment

The project includes `vercel.json` pre-configured for static pre-rendered Vite hosting:
- **Vercel (Recommended):**
  1. Import your GitHub repository (`saurabh11xx/dhami-real-estate`) on [vercel.com/new](https://vercel.com/new).
  2. Vercel automatically detects `vercel.json` (`framework: vite`, `buildCommand: npm run build`, `outputDirectory: dist`, `cleanUrls: true`, `trailingSlash: false`).
  3. Click **Deploy** — all 18 pre-rendered static HTML routes and `404.html` will deploy cleanly.
- **Netlify / Cloudflare Pages:** Connect repository, set build command to `npm run build`, output directory to `dist`.
- **Traditional Apache / Nginx cPanel Hosting:** Upload the contents of `dist/` directly to your server's `public_html/`.

---

### Documentation for Owner
- 📋 [**Owner Content Checklist**](./OWNER_CONTENT_CHECKLIST.md)
- 🗺️ [**Google Business & SEO Setup**](./GOOGLE_BUSINESS_SEO_SETUP.md)
