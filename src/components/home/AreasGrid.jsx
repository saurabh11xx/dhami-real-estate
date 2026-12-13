import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight, Check } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import { SERVICE_AREAS } from '../../data/areas';

export default function AreasGrid() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-ivory-100 border-b border-sandstone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeader
            badge="Geographic Reach"
            title="Areas We Serve Across Noida & Delhi NCR"
            subtitle="Local micro-market expertise across premier residential corridors, expressway developments, and commercial institutional sectors."
            className="!mb-0"
          />

          <Link
            to="/areas"
            className="btn-secondary !py-2.5 !px-4 text-xs font-semibold inline-flex items-center gap-1.5 self-start md:self-auto shrink-0"
          >
            <span>Read Detailed Area Guides</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* 4 Area Cards with Distinct Local Insights */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {SERVICE_AREAS.map((area) => (
            <div
              key={area.id}
              className="dhami-card rounded-md p-6 sm:p-7 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 text-forest-700">
                    <MapPin className="w-5 h-5 text-brass-500" />
                    <h3 className="font-serif text-xl font-bold text-charcoal-900 group-hover:text-forest-700 transition-colors">
                      {area.shortName}
                    </h3>
                  </div>

                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 bg-sandstone-100 text-charcoal-700 rounded border border-sandstone-200">
                    {area.badge}
                  </span>
                </div>

                <p className="text-xs font-semibold text-forest-700 mb-2">
                  {area.headline}
                </p>

                <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed mb-5">
                  {area.description}
                </p>

                {/* Micro-Sectors Highlight */}
                <div className="pt-4 border-t border-sandstone-200 mb-4">
                  <span className="text-[11px] font-bold text-charcoal-700 uppercase tracking-wider block mb-2.5">
                    Prominent Sectors & Pockets:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-charcoal-700">
                    {area.keySectors.slice(0, 3).map((sec, i) => (
                      <div key={i} className="flex items-start gap-1.5">
                        <Check className="w-3.5 h-3.5 text-forest-600 shrink-0 mt-0.5" />
                        <span className="font-medium">{sec.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer Link */}
              <div className="pt-3 border-t border-sandstone-200 flex items-center justify-between text-xs">
                <span className="text-charcoal-500">
                  Property search: <strong className="text-charcoal-800 font-medium">{area.propertyTypes[0]}</strong>
                </span>
                <Link
                  to={`/properties?locality=${encodeURIComponent(area.shortName)}`}
                  className="font-semibold text-forest-700 hover:text-forest-800 flex items-center gap-1"
                >
                  <span>Explore Listings</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
