import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Bed, Bath, Maximize2, MessageSquare, ArrowRight } from 'lucide-react';
import { getPropertyWhatsAppUrl } from '../../config/business';

export default function PropertyCard({ property }) {
  if (!property) return null;

  const whatsappUrl = getPropertyWhatsAppUrl(property);

  return (
    <article className="dhami-card rounded-md overflow-hidden flex flex-col group h-full">
      {/* Property Image Container with Aspect Ratio */}
      <div className="relative aspect-[16/10] overflow-hidden bg-sandstone-200">
        <img
          src={property.images[0]}
          alt={property.title}
          loading="lazy"
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
        />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span
              className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded shadow-xs ${
                property.purpose === 'rent'
                  ? 'bg-charcoal-800 text-ivory-50'
                  : 'bg-forest-700 text-ivory-50'
              }`}
            >
              {property.purpose === 'rent' ? 'For Rent' : 'For Sale'}
            </span>

            <span className="px-2 py-1 text-[10px] font-medium bg-white/90 backdrop-blur-xs text-charcoal-800 rounded">
              {property.categoryLabel}
            </span>
          </div>

          {/* Demonstration Inventory Badge */}
          {property.isDemo && (
            <span
              className="px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider bg-amber-100 text-amber-900 border border-amber-300 rounded shadow-xs"
              title="Demonstration preview listing for testing and design representation"
            >
              Demo Preview
            </span>
          )}
        </div>

        {/* Price Tag Overlay at Bottom of Image */}
        <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-charcoal-900/90 via-charcoal-900/50 to-transparent flex items-baseline justify-between text-white">
          <div>
            <span className="text-xs text-sandstone-200 block font-light">Listing Price</span>
            <span className="font-serif text-lg font-bold tracking-tight text-ivory-100">
              {property.priceDisplay}
            </span>
          </div>
          {property.pricePerSqFt && (
            <span className="text-[11px] text-sandstone-300 font-sans">
              {property.pricePerSqFt}
            </span>
          )}
        </div>
      </div>

      {/* Property Card Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Locality */}
          <div className="flex items-center gap-1.5 text-xs text-forest-700 font-semibold mb-1.5">
            <MapPin className="w-3.5 h-3.5 text-brass-400 shrink-0" />
            <span>{property.locality}, {property.city}</span>
          </div>

          {/* Title */}
          <h3 className="font-serif text-base sm:text-lg font-semibold text-charcoal-900 group-hover:text-forest-700 transition-colors line-clamp-1 mb-2">
            <Link to={`/properties/${property.slug}`}>
              {property.title}
            </Link>
          </h3>

          {/* Tagline / Sub-description */}
          <p className="text-xs text-charcoal-600 line-clamp-2 leading-relaxed mb-4">
            {property.tagline || property.description}
          </p>

          {/* Spec Icons Grid */}
          <div className="grid grid-cols-3 gap-2 py-3 border-y border-sandstone-200 text-charcoal-700 text-xs mb-4">
            {property.bedrooms ? (
              <div className="flex items-center gap-1.5" title={`${property.bedrooms} Bedrooms`}>
                <Bed className="w-4 h-4 text-forest-600 shrink-0" />
                <span className="font-medium">{property.bedrooms} BHK</span>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 text-charcoal-500">
                <span className="font-medium text-[11px]">{property.possessionStatus}</span>
              </div>
            )}

            {property.bathrooms ? (
              <div className="flex items-center gap-1.5" title={`${property.bathrooms} Bathrooms`}>
                <Bath className="w-4 h-4 text-forest-600 shrink-0" />
                <span className="font-medium">{property.bathrooms} Baths</span>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 text-charcoal-500">
                <span className="font-medium text-[11px]">{property.furnishing}</span>
              </div>
            )}

            <div className="flex items-center gap-1.5 justify-end" title="Super Area">
              <Maximize2 className="w-4 h-4 text-forest-600 shrink-0" />
              <span className="font-medium">{property.areaSqFt} sq.ft</span>
            </div>
          </div>
        </div>

        {/* Card Actions */}
        <div className="flex items-center gap-2 pt-1">
          <Link
            to={`/properties/${property.slug}`}
            className="flex-1 btn-secondary !py-2 text-xs font-semibold justify-center"
          >
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white border border-emerald-300 rounded transition-colors"
            title="Enquire on WhatsApp about this property"
            aria-label={`Enquire on WhatsApp about ${property.title}`}
          >
            <MessageSquare className="w-4 h-4" />
          </a>
        </div>
      </div>
    </article>
  );
}
