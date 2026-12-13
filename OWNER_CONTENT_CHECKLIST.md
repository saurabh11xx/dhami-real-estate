# Dhami Real Estate & Construction
## Owner Content & Launch Checklist

This document details all business information, credentials, and assets that the business owner should review and update before deploying to the live production domain (`dhamirealestate.com`).

All central business information is located in a single configuration file:
📁 **[`src/config/business.js`](./src/config/business.js)**

---

### 1. Contact & Communication Information

| Item | Configured Production Value | Notes | Status |
| :--- | :--- | :--- | :---: |
| **Founder / CEO** | `Birender Singh Dhami` | Displayed on About, Contact, Footer & JSON-LD | ✅ Verified |
| **Primary Calling & WhatsApp** | `+91 99904 24286` | `tel:+919990424286` & `wa.me/919990424286` | ✅ Verified |
| **Alternate Calling Number** | `+91 97168 07042` | `tel:+919716807042` | ✅ Verified |
| **Official Email Address** | `dhamirealestate48@gmail.com` | Active business mailbox | ✅ Verified |
| **Office Address** | `Sector 32, Noida, Uttar Pradesh` | Near Wave City Center & Noida City Centre Metro | ✅ Verified |
| **Postal Code** | `201301` | Sector 32, Noida | ✅ Verified |
| **GSTIN** | `09AQNPD2164R1Z8` | Displayed in Footer, About, Contact & Schema | ✅ Verified |
| **Google Maps Place URL** | Sector 32 Noida Query | *Optional: paste exact Google Business Profile Place Link when claimed* | ⏳ Optional |

> **Note:** Update these in `src/config/business.js`. When updated, all `tel:`, `mailto:`, WhatsApp prefilled links, header micro-bars, footers, contact pages, and Schema.org JSON-LD structured data will update automatically across the entire site.

---

### 2. Leadership & About Section Details

| Item | Description | Status / Next Step |
| :--- | :--- | :--- |
| **Founder & CEO Name** | `Birender Singh Dhami` | ✅ Added in `src/config/business.js`, `About.jsx`, `AboutIntro.jsx` |
| **Founder Photograph** | High-resolution portrait in office setting | Optional: place image in `src/assets/` when available |
| **Flagship Projects** | **Wave Amore (Sector 32)** & **Godrej Woods (Sector 43)** | ✅ Added in `src/data/projects.js` & `FeaturedProjects.jsx` |
| **Scope of Construction Services** | Clarify exact construction offerings | Confirm whether services are interior renovation, finishing advisory, or turnkey contracting |

---

### 3. Compliance & RERA Registration

| Field | Setting in `src/config/business.js` | Action |
| :--- | :--- | :--- |
| **RERA Registration Status** | `isReraRegistered: false` | If verified UP RERA agent registration exists, change to `true` |
| **RERA Agent Reg Number** | `reraAgentRegNo: null` | Provide certificate number (e.g. `UPRERAAGT...`) |
| **Statutory Disclaimer** | Included in footer and about pages | Preserved transparently to protect business credibility |

> **Crucial Ethical Note:** The website is purposefully configured **not** to claim RERA registration or registered builder status until official certificates are verified.

---

### 4. Live Property Listings Replacement

Currently, the site displays 8 structured demonstration listings clearly tagged with `Demo Preview` badges (including representative Wave Amore Sector 32 and Godrej Woods Sector 43 profiles) in:
📁 **[`src/data/properties.js`](./src/data/properties.js)**

To publish live property inventory:
1. Provide actual property photos (minimum 2–4 high-resolution images per property: exterior facade, living room, master bedroom, view).
2. Confirm exact sector, society name, super built-up area, carpet area, floor, facing, and asking price in INR.
3. For new promoter projects, specify the project's UP RERA registration number.
4. Set `isDemo: false` on genuine inventory cards.

---

### 5. Social Media Accounts (Optional)

In `src/config/business.js`, the `social` links are initially set to `null`:
- `facebook`: *Paste profile URL or leave null to hide*
- `instagram`: *Paste profile URL or leave null to hide*
- `linkedin`: *Paste profile URL or leave null to hide*
- `youtube`: *Paste channel URL or leave null to hide*

The UI will only render social icons for verified links that you provide.

---

### 6. Production Domain & Deployment

1. Register domain: `dhamirealestate.com` (or confirmed agency domain).
2. Configure DNS records:
   - If deploying to **Vercel / Netlify / Cloudflare Pages**: Connect Git repository, set build command to `npm run build`, output directory to `dist`.
   - If deploying to **Apache / Nginx cPanel hosting**: Upload the generated `dist/` directory directly to `public_html/`.
3. Set canonical domain in `src/config/business.js` (`domain: "https://dhamirealestate.com"`).
4. Run `npm run build` to re-generate static HTML files with the final production domain.
