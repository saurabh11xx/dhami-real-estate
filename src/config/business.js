/**
 * Dhami Real Estate & Construction
 * Central Business Configuration & Single Source of Truth
 */

export const BUSINESS_CONFIG = {
  // Brand Identity
  name: "Dhami Real Estate & Construction",
  shortName: "Dhami Real Estate",
  tagline: "Your Next Property. Our Local Expertise.",
  description:
    "Specialised property consultancy, property dealing, and real estate guidance in Sector 32, Noida and Delhi NCR — with dedicated focus on Wave Amore (Sector 32), Godrej Woods (Sector 43), and prime Noida sectors.",

  // Leadership
  leadership: {
    name: "Birender Singh Dhami",
    role: "Founder & CEO",
  },

  // Foundational Ethos
  natureOfBusiness: "Boutique Real Estate Consultancy & Property Advisory",

  // Contact Information
  contact: {
    primaryPhone: "+91 99904 24286",
    displayPhone: "+91 99904 24286",
    phoneCallable: "tel:+919990424286",

    secondaryPhone: "+91 97168 07042",
    secondaryDisplayPhone: "+91 97168 07042",
    secondaryPhoneCallable: "tel:+919716807042",

    phones: [
      { label: "Primary / WhatsApp", display: "+91 99904 24286", callable: "tel:+919990424286" },
      { label: "Alternate Direct", display: "+91 97168 07042", callable: "tel:+919716807042" },
    ],

    whatsappNumber: "919990424286",
    displayWhatsapp: "+91 99904 24286",

    email: "dhamirealestate48@gmail.com",
    emailCallable: "mailto:dhamirealestate48@gmail.com",

    // Physical Office Location
    address: {
      line1: "Sector 32",
      line2: "Near Wave City Center & Noida City Centre Metro",
      locality: "Sector 32",
      city: "Noida",
      district: "Gautam Buddha Nagar",
      state: "Uttar Pradesh",
      postalCode: "201301",
      country: "India",
      displayFull: "Sector 32, Noida, Gautam Buddha Nagar, Uttar Pradesh 201301, India",
    },

    // Google Maps Embed & Listing URL
    maps: {
      hasVerifiedMap: true,
      googleMapsUrl: "https://maps.google.com/?q=Sector+32+Noida+Uttar+Pradesh+201301",
      embedQuery: "Sector+32+Noida+Uttar+Pradesh+India",
    },

    // Working Hours
    hours: [
      { days: "Monday – Saturday", time: "10:00 AM – 7:30 PM", isOpen: true },
      { days: "Sunday", time: "10:30 AM – 5:00 PM (By Prior Appointment)", isOpen: true }
    ],
  },

  // Primary Service Regions
  serviceAreas: [
    {
      name: "Central Noida (Sectors 32 & 43)",
      state: "Uttar Pradesh",
      primary: true,
      description: "Wave Amore (Wave City Center, Sector 32), Godrej Woods (Sector 43), Sector 50 & City Centre"
    },
    {
      name: "Noida & Expressway Belt",
      state: "Uttar Pradesh",
      primary: true,
      description: "Sectors 62, 74–78, 137, 143, 150 & Golf Course Belt"
    },
    {
      name: "Greater Noida & Delhi NCR",
      state: "Uttar Pradesh / Delhi NCR",
      primary: false,
      description: "Gaur City, Pari Chowk, TechZone & East Delhi"
    }
  ],

  // Registration, GST & Legal Transparency
  compliance: {
    gstin: "09AQNPD2164R1Z8",
    isReraRegistered: false, // Set to true once verified UP RERA agent registration number is provided
    reraAgentRegNo: null,    // e.g. "UPRERAAGT12345"
    disclaimer: "Dhami Real Estate & Construction operates as a professional real estate consultancy and property dealing advisory. We facilitate connections between buyers, sellers, tenants, and property developers. Individual listed projects may be subject to their respective promoter RERA registrations."
  },

  // Social Links (only verified links are shown)
  social: {
    facebook: null,
    instagram: null,
    linkedin: null,
    youtube: null,
  },

  // Website Meta & Domain
  domain: "https://dhamirealestate.com",
};

/**
 * Helper to build an encoded WhatsApp enquiry link with a tailored context message
 */
export function getWhatsAppUrl(message) {
  const number = BUSINESS_CONFIG.contact.whatsappNumber;
  const defaultMsg = `Hello Dhami Real Estate & Construction, I visited your website and would like to enquire about property services in Noida / Delhi NCR.`;
  const text = encodeURIComponent(message || defaultMsg);
  return `https://wa.me/${number}?text=${text}`;
}

export function getPropertyWhatsAppUrl(property) {
  const msg = `Hello Dhami Real Estate, I am interested in exploring property "${property.title}" (Ref: ${property.id}) located in ${property.locality}, ${property.city} (Listed for ${property.purpose === 'rent' ? 'Rent' : 'Sale'} at ${property.priceDisplay}). Please share more details and availability.`;
  return getWhatsAppUrl(msg);
}
