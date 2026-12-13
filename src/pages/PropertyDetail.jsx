import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import SeoHead from '../components/common/SeoHead';
import { PROPERTIES } from '../data/properties';
import {
  MapPin, Bed, Bath, Maximize2, Shield, CheckCircle2,
  MessageSquare, Phone, ArrowLeft, AlertCircle
} from 'lucide-react';
import { BUSINESS_CONFIG, getPropertyWhatsAppUrl, getWhatsAppUrl } from '../config/business';
import { getPropertySchema, getBreadcrumbSchema } from '../config/seo';

export default function PropertyDetail() {
  const { slug } = useParams();
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const property = PROPERTIES.find((p) => p.slug === slug);

  // Graceful Handling for Unknown/Unavailable Property
  if (!property) {
    return (
      <div className="py-20 bg-ivory-100 min-h-[60vh] flex items-center justify-center">
        <div className="max-w-md mx-auto text-center px-4 space-y-4">
          <div className="w-14 h-14 rounded-full bg-sandstone-200 text-charcoal-700 flex items-center justify-center mx-auto">
            <AlertCircle className="w-7 h-7 text-forest-700" />
          </div>
          <h1 className="font-serif text-2xl font-bold text-charcoal-900">
            Property Not Found or Off-Market
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed font-sans">
            The property reference you are looking for may have been leased, sold, or updated. Please browse our current inventory or connect with our consultants.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/properties" className="btn-primary !py-2.5 !px-4 text-xs font-semibold">
              Browse Available Properties
            </Link>
            <Link to="/contact" className="btn-secondary !py-2.5 !px-4 text-xs font-semibold">
              Contact Team
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const whatsappUrl = getPropertyWhatsAppUrl(property);

  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Properties", url: "/properties" },
    { name: property.title, url: `/properties/${property.slug}` }
  ];

  return (
    <>
      <SeoHead
        title={`${property.title} | Dhami Real Estate Noida`}
        description={property.description.slice(0, 155)}
        canonical={`https://dhamirealestate.com/properties/${property.slug}`}
        schema={[getPropertySchema(property), getBreadcrumbSchema(breadcrumbs)]}
        ogImage={property.images[0]}
      />

      {/* Back Navigation Bar */}
      <div className="bg-sandstone-50 border-b border-sandstone-200 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between text-xs">
          <Link
            to="/properties"
            className="inline-flex items-center gap-1.5 text-forest-700 hover:text-forest-800 font-semibold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Properties</span>
          </Link>

          <span className="text-charcoal-500 font-mono text-[11px]">
            Ref ID: <strong>{property.id}</strong>
          </span>
        </div>
      </div>

      {/* Main Property Detail Content */}
      <article className="py-8 sm:py-12 bg-ivory-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Title & Pricing Summary */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-sandstone-200 mb-8">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                <span
                  className={`px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded ${
                    property.purpose === 'rent'
                      ? 'bg-charcoal-800 text-ivory-50'
                      : 'bg-forest-700 text-ivory-50'
                  }`}
                >
                  {property.purpose === 'rent' ? 'For Rent' : 'For Sale'}
                </span>

                <span className="px-2.5 py-0.5 text-[10px] font-semibold bg-sandstone-200 text-charcoal-800 rounded">
                  {property.categoryLabel}
                </span>

                {property.isDemo && (
                  <span className="px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider bg-amber-100 text-amber-900 border border-amber-300 rounded">
                    Demonstration Listing
                  </span>
                )}
              </div>

              <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-charcoal-900 leading-tight">
                {property.title}
              </h1>

              <div className="flex items-center gap-2 mt-2 text-xs sm:text-sm text-forest-700 font-medium">
                <MapPin className="w-4 h-4 text-brass-500 shrink-0" />
                <span>{property.locality}, {property.city}, Uttar Pradesh</span>
              </div>
            </div>

            {/* Price Box */}
            <div className="bg-white border border-sandstone-300 rounded-md p-4 sm:p-5 shadow-xs lg:text-right shrink-0">
              <span className="text-xs text-charcoal-500 block uppercase tracking-wider">
                {property.purpose === 'rent' ? 'Monthly Rental' : 'Expected Sale Price'}
              </span>
              <div className="font-serif text-2xl sm:text-3xl font-bold text-forest-800">
                {property.priceDisplay}
              </div>
              {property.pricePerSqFt && (
                <div className="text-xs text-charcoal-600 font-sans mt-0.5">
                  {property.pricePerSqFt}
                </div>
              )}
            </div>
          </div>

          {/* Photo Gallery Component */}
          <div className="mb-10 space-y-3">
            {/* Main Stage Image */}
            <div className="relative aspect-[16/9] md:aspect-[21/9] rounded-md overflow-hidden bg-sandstone-200 shadow-sm border border-sandstone-200">
              <img
                src={property.images[activeImageIndex]}
                alt={`${property.title} view ${activeImageIndex + 1}`}
                className="w-full h-full object-cover object-center transition-all duration-300"
              />
              <div className="absolute bottom-3 right-3 px-3 py-1 bg-black/60 text-white text-xs rounded backdrop-blur-xs font-mono">
                {activeImageIndex + 1} / {property.images.length}
              </div>
            </div>

            {/* Gallery Thumbnails */}
            {property.images.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-2">
                {property.images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-20 sm:w-28 aspect-[16/10] rounded overflow-hidden shrink-0 border-2 transition-all ${
                      activeImageIndex === idx
                        ? 'border-forest-700 ring-2 ring-forest-700/20'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Two Column Layout: Specifications vs Enquiry Sidebar */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Specs, Highlights, Amenities, Overview */}
            <div className="lg:col-span-8 space-y-8">
              {/* Key Specs Matrix */}
              <div className="bg-white border border-sandstone-200 rounded-md p-6 shadow-subtle">
                <h2 className="font-serif text-lg font-bold text-charcoal-900 mb-4 pb-2 border-b border-sandstone-200">
                  Key Specifications
                </h2>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-4 gap-x-6 text-xs sm:text-sm">
                  <div>
                    <span className="text-charcoal-500 block text-xs">Super Built-up Area</span>
                    <strong className="text-charcoal-900 font-semibold">{property.areaDisplay}</strong>
                  </div>

                  {property.carpetAreaSqFt && (
                    <div>
                      <span className="text-charcoal-500 block text-xs">Carpet Area</span>
                      <strong className="text-charcoal-900 font-semibold">{property.carpetAreaSqFt} sq.ft</strong>
                    </div>
                  )}

                  {property.bedrooms && (
                    <div>
                      <span className="text-charcoal-500 block text-xs">Bedrooms (BHK)</span>
                      <strong className="text-charcoal-900 font-semibold">{property.bedrooms} Bedrooms</strong>
                    </div>
                  )}

                  {property.bathrooms && (
                    <div>
                      <span className="text-charcoal-500 block text-xs">Bathrooms</span>
                      <strong className="text-charcoal-900 font-semibold">{property.bathrooms} Baths</strong>
                    </div>
                  )}

                  {property.balconies !== null && (
                    <div>
                      <span className="text-charcoal-500 block text-xs">Balconies</span>
                      <strong className="text-charcoal-900 font-semibold">{property.balconies} Balconies</strong>
                    </div>
                  )}

                  <div>
                    <span className="text-charcoal-500 block text-xs">Possession Status</span>
                    <strong className="text-charcoal-900 font-semibold">{property.possessionStatus}</strong>
                  </div>

                  <div>
                    <span className="text-charcoal-500 block text-xs">Floor Location</span>
                    <strong className="text-charcoal-900 font-semibold">{property.floor}</strong>
                  </div>

                  <div>
                    <span className="text-charcoal-500 block text-xs">Facing / Direction</span>
                    <strong className="text-charcoal-900 font-semibold">{property.facing}</strong>
                  </div>

                  <div>
                    <span className="text-charcoal-500 block text-xs">Car Parking</span>
                    <strong className="text-charcoal-900 font-semibold">{property.parking}</strong>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="bg-white border border-sandstone-200 rounded-md p-6 shadow-subtle space-y-3">
                <h2 className="font-serif text-lg font-bold text-charcoal-900">
                  Property Overview
                </h2>
                <p className="text-xs sm:text-sm text-charcoal-700 leading-relaxed font-sans">
                  {property.description}
                </p>
              </div>

              {/* Highlights */}
              {property.highlights && property.highlights.length > 0 && (
                <div className="bg-white border border-sandstone-200 rounded-md p-6 shadow-subtle space-y-3">
                  <h2 className="font-serif text-lg font-bold text-charcoal-900">
                    Location & Infrastructure Highlights
                  </h2>
                  <ul className="space-y-2 text-xs sm:text-sm text-charcoal-700">
                    {property.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-forest-700 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Amenities */}
              {property.amenities && property.amenities.length > 0 && (
                <div className="bg-white border border-sandstone-200 rounded-md p-6 shadow-subtle space-y-3">
                  <h2 className="font-serif text-lg font-bold text-charcoal-900">
                    Society Amenities & Features
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-charcoal-700">
                    {property.amenities.map((a, i) => (
                      <div key={i} className="flex items-center gap-2 p-2 bg-ivory-50 rounded border border-sandstone-200">
                        <Shield className="w-3.5 h-3.5 text-forest-700 shrink-0" />
                        <span>{a}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Dedicated Property Inquiry Sidebar */}
            <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
              <div className="bg-white border border-sandstone-300 rounded-md p-6 shadow-card space-y-5">
                <div>
                  <span className="text-[10px] font-bold text-brass-500 uppercase tracking-widest block mb-1">
                    Enquire Directly
                  </span>
                  <h3 className="font-serif text-lg font-bold text-charcoal-900">
                    Consult on this Property
                  </h3>
                  <p className="text-xs text-charcoal-600 mt-0.5">
                    Connect directly with our local Noida advisor for layout plans, society details, and visit coordination.
                  </p>
                </div>

                <div className="p-3 bg-sandstone-50 border border-sandstone-200 rounded text-xs text-charcoal-700">
                  <p className="font-semibold text-charcoal-900 mb-0.5">{property.title}</p>
                  <p className="text-charcoal-600 font-mono text-[11px]">ID: {property.id} • {property.priceDisplay}</p>
                </div>

                {/* Direct Action Triggers */}
                <div className="space-y-2.5 pt-1">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-accent w-full justify-center !py-3 text-xs font-semibold shadow-xs"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>WhatsApp About This Property</span>
                  </a>

                  <a
                    href={BUSINESS_CONFIG.contact.phoneCallable}
                    className="btn-secondary w-full justify-center !py-3 text-xs font-semibold"
                  >
                    <Phone className="w-4 h-4 text-forest-700" />
                    <span>Call: {BUSINESS_CONFIG.contact.displayPhone}</span>
                  </a>

                  <a
                    href={BUSINESS_CONFIG.contact.secondaryPhoneCallable}
                    className="btn-secondary w-full justify-center !py-2.5 text-xs font-semibold"
                  >
                    <Phone className="w-4 h-4 text-forest-700" />
                    <span>Alternate: {BUSINESS_CONFIG.contact.secondaryDisplayPhone}</span>
                  </a>
                </div>

                <div className="pt-3 border-t border-sandstone-200 text-[11px] text-charcoal-500 leading-normal">
                  <p>
                    <strong>Advisory Notice:</strong> We facilitate accompanied site visits and document checks. Individual properties are subject to owner availability.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
