import React, { useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import SeoHead from '../components/common/SeoHead';
import SectionHeader from '../components/common/SectionHeader';
import PropertyCard from '../components/common/PropertyCard';
import { PROPERTIES, PROPERTY_CATEGORIES, PRICE_RANGES, RENT_RANGES } from '../data/properties';
import { Search, RotateCcw, Sparkles, Building } from 'lucide-react';
import { getBreadcrumbSchema } from '../config/seo';

export default function Properties() {
  const [searchParams, setSearchParams] = useSearchParams();

  // Extract query parameters
  const query = searchParams.get('q') || '';
  const purpose = searchParams.get('purpose') || 'all'; // 'all', 'sale', 'rent'
  const category = searchParams.get('category') || 'all';
  const locality = searchParams.get('locality') || 'all';
  const budget = searchParams.get('budget') || 'all';

  // Helper to update a single search param
  const updateParam = (key, val) => {
    const newParams = new URLSearchParams(searchParams);
    if (!val || val === 'all') {
      newParams.delete(key);
    } else {
      newParams.set(key, val);
    }
    setSearchParams(newParams);
  };

  const handleResetFilters = () => {
    setSearchParams(new URLSearchParams());
  };

  // Filter logic
  const filteredProperties = useMemo(() => {
    return PROPERTIES.filter((p) => {
      // 1. Text Query (Title, locality, description)
      if (query) {
        const q = query.toLowerCase();
        const matchesQuery =
          p.title.toLowerCase().includes(q) ||
          (p.project && p.project.toLowerCase().includes(q)) ||
          p.locality.toLowerCase().includes(q) ||
          p.city.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q);
        if (!matchesQuery) return false;
      }

      // 2. Purpose (Sale vs Rent)
      if (purpose !== 'all' && p.purpose !== purpose) {
        return false;
      }

      // 3. Category
      if (category !== 'all' && p.category !== category) {
        return false;
      }

      // 4. Locality
      if (locality !== 'all') {
        const loc = locality.toLowerCase();
        const matchesLoc = p.locality.toLowerCase().includes(loc) ||
          p.city.toLowerCase().includes(loc) ||
          (p.project && p.project.toLowerCase().includes(loc)) ||
          p.title.toLowerCase().includes(loc);
        if (!matchesLoc) return false;
      }

      // 5. Budget filtering
      if (budget !== 'all') {
        if (p.purpose === 'sale') {
          if (budget === 'under-50l' && p.price >= 5000000) return false;
          if (budget === '50l-1cr' && (p.price < 5000000 || p.price > 10000000)) return false;
          if (budget === '1cr-2cr' && (p.price < 10000000 || p.price > 20000000)) return false;
          if (budget === 'above-2cr' && p.price < 20000000) return false;
        } else if (p.purpose === 'rent') {
          if (budget === 'under-25k' && p.price >= 25000) return false;
          if (budget === '25k-50k' && (p.price < 25000 || p.price > 50000)) return false;
          if (budget === '50k-1l' && (p.price < 50000 || p.price > 100000)) return false;
          if (budget === 'above-1l' && p.price < 100000) return false;
        }
      }

      return true;
    });
  }, [query, purpose, category, locality, budget]);

  const activeFilterCount = (purpose !== 'all' ? 1 : 0) +
    (category !== 'all' ? 1 : 0) +
    (locality !== 'all' ? 1 : 0) +
    (budget !== 'all' ? 1 : 0) +
    (query ? 1 : 0);

  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Properties", url: "/properties" }
  ];

  return (
    <>
      <SeoHead
        title="Property Listings in Noida & Greater Noida | Dhami Real Estate"
        description="Browse curated apartments, builder floors, plots, and commercial properties available for sale and rent in Noida, Greater Noida, and Expressway sectors."
        canonical="https://dhamirealestate.com/properties"
        schema={getBreadcrumbSchema(breadcrumbs)}
      />

      {/* Hero Header */}
      <section className="bg-charcoal-900 text-ivory-100 py-12 sm:py-16 border-b border-charcoal-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-[11px] font-bold text-brass-300 uppercase tracking-widest block mb-2">
              Curated Inventory
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-ivory-50">
              Properties in Noida, Greater Noida & Delhi NCR
            </h1>
            <p className="mt-3 text-sm sm:text-base text-sandstone-300 font-sans">
              Discover residential apartments, builder floors, plots, and commercial offices with transparent specifications and verified local pricing.
            </p>
          </div>
        </div>
      </section>

      {/* Demo Notice Banner */}
      <div className="bg-amber-50 border-b border-amber-200 py-3 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 text-xs text-amber-900">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-700 shrink-0" />
            <span>
              <strong>Demonstration Listings Notice:</strong> These properties serve as demonstration representations for layout and functional preview. For actual off-market or live availability, connect directly with our Noida team.
            </span>
          </div>
          <Link to="/contact" className="font-semibold underline shrink-0 hover:text-amber-950">
            Ask for Live Listings
          </Link>
        </div>
      </div>

      {/* Filter & Listing Container */}
      <section className="py-10 sm:py-14 bg-ivory-100 min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter Bar */}
          <div className="bg-white border border-sandstone-200 rounded-md p-4 sm:p-5 mb-8 shadow-subtle space-y-4">
            {/* Top Row: Search Input + Purpose Tabs */}
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
              {/* Search text box */}
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-charcoal-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search by sector, project name or keyword..."
                  value={query}
                  onChange={(e) => updateParam('q', e.target.value)}
                  className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm bg-ivory-50 border border-sandstone-300 rounded focus:bg-white transition-colors"
                />
              </div>

              {/* Purpose Button Group */}
              <div className="flex items-center gap-1.5 bg-sandstone-100 p-1 rounded">
                <button
                  type="button"
                  onClick={() => updateParam('purpose', 'all')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors ${
                    purpose === 'all'
                      ? 'bg-forest-700 text-ivory-50 shadow-xs'
                      : 'text-charcoal-700 hover:text-charcoal-900'
                  }`}
                >
                  All Status
                </button>
                <button
                  type="button"
                  onClick={() => updateParam('purpose', 'sale')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors ${
                    purpose === 'sale'
                      ? 'bg-forest-700 text-ivory-50 shadow-xs'
                      : 'text-charcoal-700 hover:text-charcoal-900'
                  }`}
                >
                  For Sale
                </button>
                <button
                  type="button"
                  onClick={() => updateParam('purpose', 'rent')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors ${
                    purpose === 'rent'
                      ? 'bg-forest-700 text-ivory-50 shadow-xs'
                      : 'text-charcoal-700 hover:text-charcoal-900'
                  }`}
                >
                  For Rent
                </button>
              </div>
            </div>

            {/* Bottom Row: Category, Locality & Budget Dropdowns */}
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-3 pt-3 border-t border-sandstone-200 text-xs">
              {/* Category Select */}
              <div>
                <label className="block text-[10px] font-bold text-charcoal-600 uppercase tracking-wider mb-1">
                  Property Type
                </label>
                <select
                  value={category}
                  onChange={(e) => updateParam('category', e.target.value)}
                  className="w-full px-2.5 py-2 bg-ivory-50 border border-sandstone-300 rounded text-charcoal-800"
                >
                  <option value="all">All Types</option>
                  <option value="apartment">Apartments & Flats</option>
                  <option value="builder-floor">Builder Floors</option>
                  <option value="plot">Plots & Land</option>
                  <option value="commercial">Commercial / Office</option>
                </select>
              </div>

              {/* Locality Select */}
              <div>
                <label className="block text-[10px] font-bold text-charcoal-600 uppercase tracking-wider mb-1">
                  Locality
                </label>
                <select
                  value={locality}
                  onChange={(e) => updateParam('locality', e.target.value)}
                  className="w-full px-2.5 py-2 bg-ivory-50 border border-sandstone-300 rounded text-charcoal-800"
                >
                  <option value="all">All Localities</option>
                  <option value="Sector 32">Sector 32 (Wave Amore)</option>
                  <option value="Sector 43">Sector 43 (Godrej Woods)</option>
                  <option value="Sector 150">Sector 150</option>
                  <option value="Sector 50">Sector 50</option>
                  <option value="Sector 78">Sector 78</option>
                  <option value="Sector 62">Sector 62</option>
                  <option value="Sector 137">Sector 137</option>
                  <option value="Greater Noida">Greater Noida</option>
                </select>
              </div>

              {/* Budget Select */}
              <div>
                <label className="block text-[10px] font-bold text-charcoal-600 uppercase tracking-wider mb-1">
                  Budget Bracket
                </label>
                <select
                  value={budget}
                  onChange={(e) => updateParam('budget', e.target.value)}
                  className="w-full px-2.5 py-2 bg-ivory-50 border border-sandstone-300 rounded text-charcoal-800"
                >
                  {purpose === 'rent' ? (
                    RENT_RANGES.map((r) => (
                      <option key={r.value} value={r.value}>{r.label}</option>
                    ))
                  ) : (
                    PRICE_RANGES.map((r) => (
                      <option key={r.value} value={r.value}>{r.label}</option>
                    ))
                  )}
                </select>
              </div>

              {/* Reset Action */}
              <div className="flex items-end">
                {activeFilterCount > 0 ? (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="w-full py-2 px-3 text-xs font-semibold text-forest-700 bg-sandstone-100 hover:bg-sandstone-200 rounded flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset Filters ({activeFilterCount})</span>
                  </button>
                ) : (
                  <div className="text-[11px] text-charcoal-500 py-2">
                    Showing all available demo listings
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Results Summary Header */}
          <div className="flex items-center justify-between text-xs text-charcoal-600 mb-6">
            <p>
              Showing <strong className="text-charcoal-900 font-semibold">{filteredProperties.length}</strong> {filteredProperties.length === 1 ? 'property' : 'properties'}
            </p>
            {activeFilterCount > 0 && (
              <span className="text-forest-700 font-medium">Filtered Results</span>
            )}
          </div>

          {/* Grid or Empty State */}
          {filteredProperties.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {filteredProperties.map((p) => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
          ) : (
            <div className="bg-white border border-sandstone-200 rounded-md p-10 sm:p-14 text-center max-w-xl mx-auto shadow-subtle space-y-4">
              <div className="w-12 h-12 rounded-full bg-sandstone-100 text-charcoal-500 flex items-center justify-center mx-auto">
                <Building className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-lg font-bold text-charcoal-900">
                No Properties Match Your Active Filters
              </h3>
              <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed">
                We frequently have private inventory and off-market options that are not publicly displayed. Please reach out to our team with your exact criteria.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="btn-secondary !py-2 !px-4 text-xs font-semibold"
                >
                  Clear All Filters
                </button>
                <Link
                  to="/contact"
                  className="btn-primary !py-2 !px-4 text-xs font-semibold"
                >
                  Contact Our Advisory Team
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
