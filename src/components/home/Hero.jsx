import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Search, MapPin, Building, ArrowRight, Phone, Shield } from 'lucide-react';
import { BUSINESS_CONFIG } from '../../config/business';

export default function Hero() {
  const navigate = useNavigate();
  const [purpose, setPurpose] = useState('sale'); // 'sale' or 'rent'
  const [locality, setLocality] = useState('');
  const [category, setCategory] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (purpose) params.set('purpose', purpose);
    if (locality) params.set('locality', locality);
    if (category) params.set('category', category);
    navigate(`/properties?${params.toString()}`);
  };

  return (
    <section className="relative bg-charcoal-900 text-ivory-100 overflow-hidden">
      {/* Background Architectural Image with Editorial Tint */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=80"
          alt="Modern Architectural Residential Property in Noida NCR"
          className="w-full h-full object-cover object-center opacity-30 scale-105"
        />
        {/* Editorial Vignette and Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal-900 via-charcoal-900/85 to-charcoal-900/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-transparent to-charcoal-900/30" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-28">
        <div className="max-w-3xl">
          {/* Subtle Tagline Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-forest-800/80 border border-forest-600/60 backdrop-blur-xs text-brass-300 text-xs font-semibold tracking-wider uppercase mb-6">
            <Shield className="w-3.5 h-3.5" />
            <span>Local Real Estate Consultancy • Sector 32, Noida &amp; Delhi NCR</span>
          </div>

          {/* Main Headline */}
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-ivory-50 leading-tight">
            Your Next Property. <br className="hidden sm:inline" />
            <span className="text-brass-300 font-editorial italic font-normal">
              Our Local Expertise.
            </span>
          </h1>

          {/* Supporting Text */}
          <p className="mt-5 text-base sm:text-lg text-sandstone-200 leading-relaxed font-sans max-w-2xl">
            Buying, selling or renting in Wave Amore (Sector 32), Godrej Woods (Sector 43), or across Noida &amp; Delhi NCR? Dhami Real Estate &amp; Construction helps you explore verified properties with personal, transparent guidance.
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/properties"
              className="btn-accent !py-3.5 !px-6 text-sm font-semibold tracking-wide flex items-center gap-2 shadow-md"
            >
              <span>Explore Properties</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/contact"
              className="px-5 py-3.5 bg-ivory-100/10 hover:bg-ivory-100/20 text-ivory-100 border border-sandstone-300/30 rounded-md text-sm font-semibold tracking-wide transition-all flex items-center gap-2 backdrop-blur-xs"
            >
              <Phone className="w-4 h-4 text-brass-400" />
              <span>Talk to Our Team</span>
            </Link>
          </div>
        </div>

        {/* Real Property Discovery Control Bar */}
        <div className="mt-12 lg:mt-16 bg-white/95 backdrop-blur-md rounded-md p-4 sm:p-5 shadow-2xl border border-sandstone-200 text-charcoal-800">
          <form onSubmit={handleSearch} className="space-y-4">
            {/* Purpose Toggle: Buy vs Rent */}
            <div className="flex items-center gap-2 border-b border-sandstone-200 pb-3">
              <span className="text-xs font-bold text-charcoal-500 uppercase tracking-wider mr-2 hidden sm:inline">
                I want to:
              </span>
              <button
                type="button"
                onClick={() => setPurpose('sale')}
                className={`px-4 py-1.5 text-xs font-semibold rounded transition-colors ${
                  purpose === 'sale'
                    ? 'bg-forest-700 text-ivory-50'
                    : 'text-charcoal-700 hover:bg-sandstone-100'
                }`}
              >
                Buy Property
              </button>
              <button
                type="button"
                onClick={() => setPurpose('rent')}
                className={`px-4 py-1.5 text-xs font-semibold rounded transition-colors ${
                  purpose === 'rent'
                    ? 'bg-forest-700 text-ivory-50'
                    : 'text-charcoal-700 hover:bg-sandstone-100'
                }`}
              >
                Rent Property
              </button>
            </div>

            {/* Form Fields Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-12 gap-3 items-center">
              {/* Location Select */}
              <div className="sm:col-span-1 lg:col-span-4">
                <label htmlFor="hero-locality" className="block text-[11px] font-bold text-charcoal-600 uppercase tracking-wider mb-1">
                  Location / Sector
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-forest-700 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    id="hero-locality"
                    value={locality}
                    onChange={(e) => setLocality(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 bg-ivory-50 border border-sandstone-300 rounded text-xs sm:text-sm font-medium text-charcoal-900 focus:bg-white transition-colors"
                  >
                    <option value="">All Sectors & Regions</option>
                    <option value="Sector 32">Sector 32 (Wave Amore / City Center)</option>
                    <option value="Sector 43">Sector 43 (Godrej Woods)</option>
                    <option value="Sector 150">Sector 150 (Expressway)</option>
                    <option value="Sector 50">Sector 50 (Central Noida)</option>
                    <option value="Sector 78">Sector 78 (7x Sector Belt)</option>
                    <option value="Sector 62">Sector 62 (IT / Commercial)</option>
                    <option value="Sector 137">Sector 137 (Expressway)</option>
                    <option value="Greater Noida">Greater Noida West / Pari Chowk</option>
                  </select>
                </div>
              </div>

              {/* Property Type Select */}
              <div className="sm:col-span-1 lg:col-span-4">
                <label htmlFor="hero-category" className="block text-[11px] font-bold text-charcoal-600 uppercase tracking-wider mb-1">
                  Property Type
                </label>
                <div className="relative">
                  <Building className="w-4 h-4 text-forest-700 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    id="hero-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 bg-ivory-50 border border-sandstone-300 rounded text-xs sm:text-sm font-medium text-charcoal-900 focus:bg-white transition-colors"
                  >
                    <option value="">All Property Types</option>
                    <option value="apartment">Apartments & Flats</option>
                    <option value="builder-floor">Independent Builder Floors</option>
                    <option value="plot">Residential Plots</option>
                    <option value="commercial">Commercial & Office</option>
                  </select>
                </div>
              </div>

              {/* Search Submit Button */}
              <div className="sm:col-span-1 lg:col-span-4 pt-1 sm:pt-4 sm:mt-1">
                <button
                  type="submit"
                  className="w-full btn-primary !py-2.5 text-xs sm:text-sm font-semibold tracking-wide flex items-center justify-center gap-2"
                >
                  <Search className="w-4 h-4" />
                  <span>Search Properties</span>
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
