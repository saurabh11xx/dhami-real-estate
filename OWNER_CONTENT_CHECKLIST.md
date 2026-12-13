# Dhami Real Estate & Construction
## Owner Content & Launch Checklist

This document details all business information, credentials, and assets that the business owner should review and update before deploying to the live production domain (`dhamirealestate.com`).

All central business information is located in a single configuration file:
📁 **[`src/config/business.js`](./src/config/business.js)**

---

### 1. Contact & Communication Information

| Item | Current Development Value | Owner's Verified Production Value | Status |
| :--- | :--- | :--- | :---: |
| **Primary Calling Number** | `+91 98111 00000` | *Owner to provide verified 10-digit SIM* | ⏳ Pending |
| **WhatsApp Business Number** | `919811100000` | *Owner to provide active WhatsApp number* | ⏳ Pending |
| **Official Email Address** | `contact@dhamirealestate.com` | *Owner to set up domain mailbox* | ⏳ Pending |
| **Office Address Line 1** | `Sector 62` | *Add exact Shop/Office/Floor number & Tower* | ⏳ Pending |
| **Office Address Line 2** | `Commercial District, Near Metro Station`| *Add specific landmark / market name* | ⏳ Pending |
| **Postal Code** | `201309` | Confirm pincode | ⏳ Pending |
| **Google Maps Place URL** | Generic Sector 62 Query | *Paste exact Google Business Profile Place Link* | ⏳ Pending |

> **Note:** Update these in `src/config/business.js`. When updated, all `tel:`, `mailto:`, WhatsApp prefilled links, header micro-bars, footers, contact pages, and Schema.org JSON-LD structured data will update automatically across the entire site.

---

### 2. Leadership & About Section Details

| Item | Description | Action Required |
| :--- | :--- | :--- |
| **Founder / Managing Director Name** | The primary consultant's actual name | Replace generic references in `src/pages/About.jsx` |
| **Founder Photograph** | High-resolution portrait in office setting | Place image in `src/assets/` or provide CDN URL |
| **Company Heritage Story** | True story of how Dhami Real Estate started | Review and customize text in `src/pages/About.jsx` |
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

Currently, the site displays 6 structured demonstration listings clearly tagged with `Demo Preview` badges in:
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
