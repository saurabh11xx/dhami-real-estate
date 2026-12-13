/**
 * Dhami Real Estate & Construction
 * Technical SEO & Metadata Configuration
 */

import { BUSINESS_CONFIG } from './business.js';

export const DEFAULT_SEO = {
  siteName: "Dhami Real Estate & Construction",
  titleTemplate: "%s | Dhami Real Estate & Construction Noida",
  defaultTitle: "Dhami Real Estate & Construction | Property Consultants in Sector 32 Noida",
  defaultDescription: "Dhami Real Estate & Construction, led by Birender Singh Dhami in Sector 32 Noida, specialises in Wave Amore (Sector 32), Godrej Woods (Sector 43), and verified residential & commercial properties across Noida and Delhi NCR.",
  canonicalBase: BUSINESS_CONFIG.domain,
  locale: "en_IN",
  ogImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
  twitterHandle: "@DhamiRealEstate",
};

export const ROUTE_SEO = {
  "/": {
    title: "Dhami Real Estate & Construction | Wave Amore & Godrej Woods Specialists, Sector 32 Noida",
    description: "Looking to buy, sell, or rent in Wave Amore (Sector 32), Godrej Woods (Sector 43), or across Noida & Greater Noida? Connect with Birender Singh Dhami at Dhami Real Estate & Construction.",
    canonical: `${BUSINESS_CONFIG.domain}/`,
    keywords: "Dhami Real Estate, Birender Singh Dhami, Wave Amore Sector 32 Noida, Godrej Woods Sector 43 Noida, Property Dealer Sector 32 Noida, Real Estate Consultant Noida",
  },
  "/about": {
    title: "About Birender Singh Dhami & Our Firm | Dhami Real Estate Sector 32 Noida",
    description: "Meet Birender Singh Dhami, Founder & CEO of Dhami Real Estate & Construction in Sector 32, Noida. Dedicated property consultancy for Wave Amore, Godrej Woods, and Noida NCR.",
    canonical: `${BUSINESS_CONFIG.domain}/about`,
    keywords: "About Dhami Real Estate, Birender Singh Dhami, Real Estate Agency Sector 32 Noida, Property Consultant Noida Sector 32, Wave Amore Advisor",
  },
  "/services": {
    title: "Real Estate Services | Buying, Selling & Rental Guidance in Noida",
    description: "Explore comprehensive property services by Dhami Real Estate & Construction: home buying, property selling, rental advisory, commercial leasing, and residential plots in Noida & NCR.",
    canonical: `${BUSINESS_CONFIG.domain}/services`,
    keywords: "Real Estate Services Noida, Buy Property Sector 32 Noida, Sell Property Noida, Property Rental Services Noida, Property Consultation Delhi NCR",
  },
  "/services/buy-property": {
    title: "Property Buying Assistance in Noida (Wave Amore & Godrej Woods) | Dhami Real Estate",
    description: "Personalized assistance for buying your flat in Wave Amore (Sector 32), Godrej Woods (Sector 43), or across Noida. Unbiased sector analysis, guided visits, and clear registry advice.",
    canonical: `${BUSINESS_CONFIG.domain}/services/buy-property`,
    keywords: "Buy Flat in Wave Amore Noida, Buy Apartment in Godrej Woods Sector 43, Buy Property in Sector 32 Noida, Home Buying Assistance Noida",
  },
  "/services/sell-property": {
    title: "Sell Your Property in Noida & NCR | Dhami Real Estate & Construction",
    description: "Sell your residential flat in Wave Amore, Godrej Woods, builder floor, or commercial unit with confidence. Realistic valuations, screened genuine buyers, and closing assistance.",
    canonical: `${BUSINESS_CONFIG.domain}/services/sell-property`,
    keywords: "Sell Property in Noida, Sell Flat in Wave Amore, Sell Apartment Godrej Woods, Property Valuation Sector 32 Noida",
  },
  "/services/rental-properties": {
    title: "Rental & Tenancy Services in Noida | Dhami Real Estate & Construction",
    description: "Find verified rental apartments or reliable tenants in Noida and Greater Noida. Complete assistance with tenant verification, rent agreements, and society handovers.",
    canonical: `${BUSINESS_CONFIG.domain}/services/rental-properties`,
    keywords: "Property for Rent in Noida, Flat for Rent Sector 32 Noida, Flat for Rent Wave Amore, Rent Apartment Noida, Tenant Verification Noida",
  },
  "/properties": {
    title: "Property Listings in Noida & Greater Noida | Dhami Real Estate",
    description: "Browse curated apartments in Wave Amore (Sector 32), Godrej Woods (Sector 43), builder floors, plots, and commercial properties in Noida and Greater Noida.",
    canonical: `${BUSINESS_CONFIG.domain}/properties`,
    keywords: "Wave Amore Listings, Godrej Woods Sector 43 Flats, Properties in Sector 32 Noida, Flats for Sale in Noida, Commercial Office Noida",
  },
  "/areas": {
    title: "Areas We Serve | Sector 32, Sector 43, Noida & Greater Noida Real Estate",
    description: "Explore the micro-markets we serve including Sector 32 (Wave City Center / Wave Amore), Sector 43 (Godrej Woods), Expressway sectors, Greater Noida West, and East Delhi links.",
    canonical: `${BUSINESS_CONFIG.domain}/areas`,
    keywords: "Sector 32 Noida Real Estate, Wave Amore Sector 32, Godrej Woods Sector 43, Noida Extension Property, Sector 150 Noida",
  },
  "/contact": {
    title: "Contact Sector 32 Noida Office & Verified Details | Dhami Real Estate",
    description: "Get in touch with Birender Singh Dhami and Dhami Real Estate & Construction in Sector 32, Noida. Call +91 99904 24286 or +91 97168 07042, WhatsApp directly, or visit our office.",
    canonical: `${BUSINESS_CONFIG.domain}/contact`,
    keywords: "Contact Dhami Real Estate, Birender Singh Dhami Phone Number, Dhami Real Estate Sector 32 Noida Address, Property Dealer Office Sector 32 Noida",
  },
  "/privacy-policy": {
    title: "Privacy Policy | Dhami Real Estate & Construction",
    description: "Privacy policy and client data handling commitments for Dhami Real Estate & Construction.",
    canonical: `${BUSINESS_CONFIG.domain}/privacy-policy`,
    keywords: "Privacy Policy, Dhami Real Estate Data Policy",
  }
};

/**
 * Builds standard Schema.org JSON-LD for RealEstateAgent / LocalBusiness
 */
export function getLocalBusinessSchema() {
  const c = BUSINESS_CONFIG.contact;
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "@id": `${BUSINESS_CONFIG.domain}/#organization`,
    "name": BUSINESS_CONFIG.name,
    "alternateName": BUSINESS_CONFIG.shortName,
    "url": BUSINESS_CONFIG.domain,
    "description": BUSINESS_CONFIG.description,
    "founder": {
      "@type": "Person",
      "name": BUSINESS_CONFIG.leadership.name,
      "jobTitle": BUSINESS_CONFIG.leadership.role
    },
    "taxID": BUSINESS_CONFIG.compliance.gstin,
    "telephone": [c.primaryPhone, c.secondaryPhone],
    "email": c.email,
    "image": DEFAULT_SEO.ogImage,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": c.address.line1 + ", " + c.address.line2,
      "addressLocality": c.address.city,
      "addressRegion": c.address.state,
      "postalCode": c.address.postalCode,
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "28.5779",
      "longitude": "77.3483"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "10:00",
        "closes": "19:30"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Sunday",
        "opens": "10:30",
        "closes": "17:00"
      }
    ],
    "areaServed": [
      { "@type": "AdministrativeArea", "name": "Sector 32, Noida, Uttar Pradesh" },
      { "@type": "AdministrativeArea", "name": "Sector 43, Noida, Uttar Pradesh" },
      { "@type": "AdministrativeArea", "name": "Noida, Uttar Pradesh" },
      { "@type": "AdministrativeArea", "name": "Greater Noida, Uttar Pradesh" },
      { "@type": "AdministrativeArea", "name": "Delhi NCR" }
    ],
    "priceRange": "₹₹ - ₹₹₹₹",
    "currenciesAccepted": "INR",
    "paymentAccepted": "Cheque, Bank Transfer"
  };
}

/**
 * Builds BreadcrumbList Schema
 */
export function getBreadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url.startsWith('http') ? item.url : `${BUSINESS_CONFIG.domain}${item.url}`
    }))
  };
}

/**
 * Builds RealEstateListing / SingleFamilyResidence Schema for property pages
 */
export function getPropertySchema(property) {
  return {
    "@context": "https://schema.org",
    "@type": "Accommodation",
    "name": property.title,
    "description": property.description,
    "image": property.images,
    "url": `${BUSINESS_CONFIG.domain}/properties/${property.slug}`,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": property.locality,
      "addressRegion": property.city,
      "addressCountry": "IN"
    },
    "numberOfRooms": property.bedrooms || 1,
    "floorSize": {
      "@type": "QuantitativeValue",
      "value": property.areaSqFt,
      "unitCode": "FTK"
    },
    "offers": {
      "@type": "Offer",
      "price": property.price,
      "priceCurrency": "INR",
      "businessFunction": property.purpose === 'rent' ? "http://purl.org/goodrelations/v1#LeaseOut" : "http://purl.org/goodrelations/v1#Dispose",
      "availability": "https://schema.org/InStock",
      "validFrom": "2025-01-01"
    }
  };
}
