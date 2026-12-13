/**
 * Dhami Real Estate & Construction
 * Technical SEO & Metadata Configuration
 */

import { BUSINESS_CONFIG } from './business.js';

export const DEFAULT_SEO = {
  siteName: "Dhami Real Estate & Construction",
  titleTemplate: "%s | Dhami Real Estate & Construction Noida",
  defaultTitle: "Dhami Real Estate & Construction | Trusted Property Consultants in Noida & Delhi NCR",
  defaultDescription: "Dhami Real Estate & Construction is a dedicated local property consultancy in Noida. We assist with buying, selling, and renting apartments, builder floors, plots, and commercial spaces across Noida, Greater Noida, and Delhi NCR.",
  canonicalBase: BUSINESS_CONFIG.domain,
  locale: "en_IN",
  ogImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
  twitterHandle: "@DhamiRealEstate",
};

export const ROUTE_SEO = {
  "/": {
    title: "Dhami Real Estate & Construction | Trusted Property Consultants in Noida & Delhi NCR",
    description: "Looking to buy, sell, or rent property in Noida or Greater Noida? Dhami Real Estate & Construction offers personal guidance, verified listings, and genuine local expertise.",
    canonical: `${BUSINESS_CONFIG.domain}/`,
    keywords: "Dhami Real Estate, Dhami Real Estate Noida, Property Dealer in Noida, Real Estate Consultant in Noida, Buy Property in Noida, Property for Rent in Noida, Real Estate Services in Delhi NCR",
  },
  "/about": {
    title: "About Our Firm | Dhami Real Estate & Construction",
    description: "Learn about Dhami Real Estate & Construction, our family-led boutique consultancy approach, local roots in Noida, and commitment to transparent property guidance.",
    canonical: `${BUSINESS_CONFIG.domain}/about`,
    keywords: "About Dhami Real Estate, Real Estate Agency Noida, Trusted Property Dealer Noida, Property Consultant Noida Sector 62",
  },
  "/services": {
    title: "Real Estate Services | Buying, Selling & Rental Guidance in Noida",
    description: "Explore comprehensive property services by Dhami Real Estate & Construction: home buying, property selling, rental advisory, commercial leasing, and residential plots in Noida & NCR.",
    canonical: `${BUSINESS_CONFIG.domain}/services`,
    keywords: "Real Estate Services Noida, Buy Property Noida, Sell Property Noida, Property Rental Services Noida, Property Consultation Delhi NCR",
  },
  "/services/buy-property": {
    title: "Property Buying Assistance in Noida & Greater Noida | Dhami Real Estate",
    description: "Personalized assistance for buying your dream flat, independent floor, or villa in Noida. Unbiased sector analysis, guided site visits, and clear registry advice.",
    canonical: `${BUSINESS_CONFIG.domain}/services/buy-property`,
    keywords: "Buy Flat in Noida, Buy Property in Noida, Buy Apartment Sector 150 Noida, Noida Expressway Apartments, Home Buying Assistance Noida",
  },
  "/services/sell-property": {
    title: "Sell Your Property in Noida & NCR | Dhami Real Estate & Construction",
    description: "Sell your residential flat, builder floor, or commercial unit with confidence. Realistic market valuations, screened genuine buyers, and hassle-free closing assistance.",
    canonical: `${BUSINESS_CONFIG.domain}/services/sell-property`,
    keywords: "Sell Property in Noida, Sell Flat in Noida, List Property Noida, Property Valuation Noida, Sell Commercial Space Noida",
  },
  "/services/rental-properties": {
    title: "Rental & Tenancy Services in Noida | Dhami Real Estate & Construction",
    description: "Find verified rental apartments or reliable tenants in Noida and Greater Noida. Complete assistance with tenant verification, rent agreements, and society handovers.",
    canonical: `${BUSINESS_CONFIG.domain}/services/rental-properties`,
    keywords: "Property for Rent in Noida, Flat for Rent in Noida Sector 78, Rent Apartment Noida Expressway, Tenant Verification Noida",
  },
  "/properties": {
    title: "Property Listings in Noida & Greater Noida | Dhami Real Estate",
    description: "Browse curated apartments, builder floors, plots, and commercial properties available for sale and rent in Noida, Greater Noida, and Expressway sectors.",
    canonical: `${BUSINESS_CONFIG.domain}/properties`,
    keywords: "Properties in Noida, Flats for Sale in Noida, Noida Expressway Properties, Commercial Office Noida Sector 62, Greater Noida Plots",
  },
  "/areas": {
    title: "Areas We Serve | Noida, Greater Noida & Delhi NCR Real Estate",
    description: "Explore the micro-markets we serve across Noida, Greater Noida West (Noida Extension), Expressway sectors, Pari Chowk, and East Delhi links.",
    canonical: `${BUSINESS_CONFIG.domain}/areas`,
    keywords: "Areas We Serve, Property Dealer in Greater Noida, Noida Extension Property, Sector 150 Noida, Sector 62 Noida Real Estate",
  },
  "/contact": {
    title: "Contact Office & Verified Details | Dhami Real Estate & Construction",
    description: "Get in touch with Dhami Real Estate & Construction. Call us, WhatsApp directly, or visit our Noida office for personalized real estate guidance.",
    canonical: `${BUSINESS_CONFIG.domain}/contact`,
    keywords: "Contact Dhami Real Estate, Dhami Real Estate Phone Number, Dhami Real Estate Noida Address, Property Dealer Office Noida",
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
    "telephone": c.primaryPhone,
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
      "latitude": "28.6280", // Sector 62 Noida coordinates
      "longitude": "77.3649"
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
      { "@type": "AdministrativeArea", "name": "Noida, Uttar Pradesh" },
      { "@type": "AdministrativeArea", "name": "Greater Noida, Uttar Pradesh" },
      { "@type": "AdministrativeArea", "name": "Greater Noida West (Noida Extension)" },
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
