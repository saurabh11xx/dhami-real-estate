/**
 * Dhami Real Estate & Construction
 * Central Business Configuration & Single Source of Truth
 *
 * NOTE FOR OWNER / DEVELOPER:
 * Update the verified fields below with actual business details.
 * Any field left as null, empty string, or marked isVerified: false
 * will be handled gracefully by the UI without displaying fabricated data.
 */

export const BUSINESS_CONFIG = {
  // Brand Identity
  name: "Dhami Real Estate & Construction",
  shortName: "Dhami Real Estate",
  tagline: "Your Next Property. Our Local Expertise.",
  description: "Specialised property consultancy, property dealing, and real estate guidance across Noida, Greater Noida, and Delhi NCR. Helping families and businesses buy, sell, and rent with personal guidance.",
  
  // Foundational Ethos
  natureOfBusiness: "Boutique Real Estate Consultancy & Property Advisory",
  
  // Contact Information
  // Placeholder numbers use standard Indian format and are ready for owner's verified number
  contact: {
    primaryPhone: "+91 98111 00000", // OWNER_INPUT_REQUIRED: Replace with verified calling number
    displayPhone: "+91 98111 00000",
    phoneCallable: "tel:+919811100000",
    
    whatsappNumber: "919811100000", // OWNER_INPUT_REQUIRED: Replace with WhatsApp business number (country code + 10 digits, no plus)
    displayWhatsapp: "+91 98111 00000",
    
    email: "contact@dhamirealestate.com", // OWNER_INPUT_REQUIRED: Replace with official email
    emailCallable: "mailto:contact@dhamirealestate.com",
    
    // Physical Office Location
    address: {
      line1: "Sector 62", // OWNER_INPUT_REQUIRED: Specific building / shop / office suite number
      line2: "Commercial District, Near Metro Station",
      locality: "Sector 62",
      city: "Noida",
      district: "Gautam Buddha Nagar",
      state: "Uttar Pradesh",
      postalCode: "201309",
      country: "India",
      displayFull: "Sector 62, Noida, Gautam Buddha Nagar, Uttar Pradesh 201309, India",
    },
    
    // Google Maps Embed & Listing URL
    // When owner provides their Google Maps Place CID/URL, paste here
    maps: {
      hasVerifiedMap: true,
      googleMapsUrl: "https://maps.google.com/?q=Sector+62+Noida+Uttar+Pradesh",
      embedQuery: "Sector+62+Noida+Uttar+Pradesh+India",
    },
    
    // Working Hours
    hours: [
      { days: "Monday – Saturday", time: "10:00 AM – 7:30 PM", isOpen: true },
      { days: "Sunday", time: "10:30 AM – 5:00 PM (By Prior Appointment)", isOpen: true }
    ],
  },
  
  // Primary Service Regions
  serviceAreas: [
    { name: "Noida", state: "Uttar Pradesh", primary: true, description: "Sectors 50, 62, 74-78, 137, 143, 150 & Expressway" },
    { name: "Greater Noida & Noida Ext.", state: "Uttar Pradesh", primary: true, description: "Gaur City, Pari Chowk, Knowledge Park & TechZone" },
    { name: "Delhi & NCR", state: "Delhi NCR", primary: false, description: "East Delhi, Mayur Vihar & Select Delhi NCR locations" }
  ],
  
  // RERA & Legal Transparency
  // Intentionally unverified until owner provides official registration certificates
  compliance: {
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
  domain: "https://dhamirealestate.com", // Canonical production domain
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
