import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import PropertyCard from '../common/PropertyCard';
import { PROPERTIES } from '../../data/properties';

export default function FeaturedProperties() {
  const [filter, setFilter] = useState('all'); // 'all', 'sale', 'rent'

  const filteredProperties = PROPERTIES.filter((p) => {
    if (filter === 'all') return true;
    return p.purpose === filter;
  });

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white border-b border-sandstone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeader
            badge="Selected Inventory"
            title="Featured Properties in Noida & NCR"
            subtitle="Explore preview selections of apartments, builder floors, plots, and commercial units. Connect directly with our team to verify current availability."
            className="!mb-0"
          />

          {/* Filter Pills */}
          <div className="flex items-center gap-2 bg-sandstone-100 p-1 rounded-md self-start md:self-auto">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded transition-colors ${
                filter === 'all'
                  ? 'bg-forest-700 text-ivory-50 shadow-xs'
                  : 'text-charcoal-700 hover:text-charcoal-900'
              }`}
            >
              All Listings ({PROPERTIES.length})
            </button>
            <button
              type="button"
              onClick={() => setFilter('sale')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded transition-colors ${
                filter === 'sale'
                  ? 'bg-forest-700 text-ivory-50 shadow-xs'
                  : 'text-charcoal-700 hover:text-charcoal-900'
              }`}
            >
              For Sale
            </button>
            <button
              type="button"
              onClick={() => setFilter('rent')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded transition-colors ${
                filter === 'rent'
                  ? 'bg-forest-700 text-ivory-50 shadow-xs'
                  : 'text-charcoal-700 hover:text-charcoal-900'
              }`}
            >
              For Rent
            </button>
          </div>
        </div>

        {/* Demo Notification Notice */}
        <div className="mb-8 p-3.5 bg-amber-50/80 border border-amber-200 rounded-md flex items-center justify-between gap-3 text-xs text-amber-900">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-700 shrink-0" />
            <span>
              <strong>Demonstration Listings:</strong> The listings below represent preview property profiles for structural testing. Contact our consultants for live on-ground sector inventory.
            </span>
          </div>
          <Link
            to="/properties"
            className="text-amber-800 font-bold hover:underline shrink-0 hidden sm:inline"
          >
            All Inventory →
          </Link>
        </div>

        {/* Property Grid */}
        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredProperties.slice(0, 6).map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="p-12 text-center bg-sandstone-50 border border-sandstone-200 rounded-md">
            <h4 className="font-serif text-lg font-bold text-charcoal-800">
              No matching properties currently shown
            </h4>
            <p className="text-xs text-charcoal-600 mt-1 max-w-md mx-auto">
              We have private off-market listings available across Noida sectors. Contact us with your specific criteria.
            </p>
            <Link to="/contact" className="mt-4 btn-primary !py-2 !px-4 text-xs">
              Enquire Directly
            </Link>
          </div>
        )}

        {/* Bottom CTA to view all properties */}
        <div className="mt-12 text-center">
          <Link
            to="/properties"
            className="btn-secondary !py-3 !px-6 text-xs sm:text-sm font-semibold inline-flex items-center gap-2"
          >
            <span>View All Properties & Filters</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
