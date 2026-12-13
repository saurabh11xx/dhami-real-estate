# Dhami Real Estate & Construction
## Google Business Profile & Local SEO Setup Guide

> **Important Disclosure:**  
> Website code alone cannot create or verify a Google Business Profile (Google Maps listing). Google requires physical office verification (postcard, video verification, or phone OTP). Follow the step-by-step instructions below to maximize local discoverability for high-intent searches such as:
> - *Dhami Real Estate & Construction*
> - *Property Dealer in Noida Sector 32*
> - *Wave Amore Sector 32 Noida*
> - *Godrej Woods Sector 43 Noida*
> - *Real Estate Consultant in Noida*

---

### Part 1: Setting Up Google Business Profile (Google Maps)

#### Step 1: Create or Claim the Profile
1. Visit [google.com/business](https://www.google.com/business/) while logged into your primary business Google/Gmail account.
2. Search for: **Dhami Real Estate & Construction**.
3. If not already claimed, click **"Add your business to Google"**.

#### Step 2: Exact Business Name & Category
- **Business Name:** Use the exact business name: `Dhami Real Estate & Construction`  
  *(Avoid keyword-stuffing like "Dhami Real Estate Best Cheap Property Dealer" as Google suspends accounts for this).*
- **Primary Category:** `Real Estate Agency` or `Real Estate Consultant`.
- **Secondary Categories:**
  - `Commercial Real Estate Agency`
  - `Property Management Company`
  - `Real Estate Rental Agency`

#### Step 3: Office Location & Service Areas
- **Office Location:** Choose "Yes, I have an office location customers can visit".
- Enter the exact office address matching your website (`src/config/business.js`):
  - *Sector 32, Near Wave City Center, Noida, Uttar Pradesh, 201301, India*
- **Service Areas (Crucial for Local Visibility):**
  - Add:
    - `Noida, Uttar Pradesh`
    - `Greater Noida, Uttar Pradesh`
    - `Greater Noida West (Noida Extension)`
    - `East Delhi, Delhi`

#### Step 4: Contact Details & Website Connection
- **Phone Number:** Add your primary verified mobile / landline number.
- **Website URL:** Enter your canonical production URL: `https://dhamirealestate.com`
- **Working Hours:** Set matching hours:
  - Monday – Saturday: `10:00 AM – 7:30 PM`
  - Sunday: `10:30 AM – 5:00 PM` (or marked as *Appointment Only*)

#### Step 5: Verification Process
Google typically initiates one of the following methods for Indian local businesses:
1. **Video Verification:** Google prompt to record a continuous 1-minute video showing:
   - Street name / building exterior signboard showing "Dhami Real Estate & Construction".
   - Key entering the office door and unlocking.
   - Office interior, desk, business registration certificate, or visiting cards.
2. **Postcard / OTP Verification:** If offered, an OTP is received via SMS or postcard.

#### Step 6: Visual Assets & Credibility
- Upload a high-resolution logo (use the official favicon emblem or letterhead).
- Upload 5–10 real office photographs:
  - Office exterior signboard.
  - Reception / consultation desk.
  - Team members in professional attire.
  - *(Never use generic 3D architectural renders as your profile's physical office photos).*

#### Step 7: Continuous Reputation Management
- After closing a deal or conducting an accompanied property walkthrough, share your direct Google Review shortlink with satisfied clients.
- Always respond professionally to every client review within 48 hours.

---

### Part 2: Google Search Console Setup & Indexing

Once the website is deployed to your live domain (`https://dhamirealestate.com`):

#### Step 1: Add Property in Search Console
1. Navigate to [search.google.com/search-console](https://search.google.com/search-console).
2. Choose **Domain** property type and enter `dhamirealestate.com`.
3. Add the TXT verification record provided by Google to your domain DNS provider (e.g., GoDaddy, Namecheap, Cloudflare).
4. Click **Verify**.

#### Step 2: Submit the XML Sitemap
1. In the left navigation menu, click **Sitemaps**.
2. Under "Add a new sitemap", enter: `sitemap.xml`
3. Click **Submit**.
4. The status will update to **"Success"**. Google will discover all 18 pre-rendered routes immediately:
   - `https://dhamirealestate.com/`
   - `https://dhamirealestate.com/about`
   - `https://dhamirealestate.com/services`
   - `https://dhamirealestate.com/services/buy-property`
   - `https://dhamirealestate.com/services/sell-property`
   - `https://dhamirealestate.com/services/rental-properties`
   - `https://dhamirealestate.com/properties`
   - `https://dhamirealestate.com/properties/3bhk-wave-amore-wave-city-center-sector-32-noida`
   - `https://dhamirealestate.com/properties/3bhk-godrej-woods-forest-living-sector-43-noida`
   - All other individual property detail pages
   - `https://dhamirealestate.com/areas`
   - `https://dhamirealestate.com/contact`
   - `https://dhamirealestate.com/privacy-policy`

#### Step 3: Inspect Key URLs & Request Indexing
1. Use the **URL Inspection** tool at the top of Search Console.
2. Enter `https://dhamirealestate.com/` and `https://dhamirealestate.com/services/buy-property`.
3. Click **"Test Live URL"** to confirm that Google's bot renders the static HTML, detects the Schema.org `RealEstateAgent` markup, and reads all text without JavaScript delays.
4. Click **"Request Indexing"**.

---

### Part 3: Local NAP Consistency Checklist

**NAP** stands for **Name, Address, Phone**. For optimal local ranking in Noida, ensure that the exact spelling and formatting match across:
- ✅ Website footer & Contact page
- ✅ Schema.org JSON-LD structured data
- ✅ Google Business Profile
- ✅ WhatsApp Business Profile
- ✅ JustDial / Sulekha / IndiaMART listings (if utilized)

Consistency builds high algorithmic confidence with Google and protects the agency from duplicate or fragmented ranking signals.
