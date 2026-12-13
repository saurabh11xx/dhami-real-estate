import React from 'react';
import { Link } from 'react-router-dom';
import { Home, TrendingUp, KeyRound, Compass, Building2, LandPlot, Hammer, ArrowRight } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import { SERVICES } from '../../data/services';

const ICON_MAP = {
  Home,
  TrendingUp,
  KeyRound,
  Compass,
  Building2,
  LandPlot,
  Hammer,
};

export default function ServicesGrid() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white border-b border-sandstone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="What We Do"
          title="Comprehensive Property Advisory Services"
          subtitle="From your first flat purchase to commercial office leasing and plot advisory, we guide you with local market insight across Noida and NCR."
          centered
        />

        {/* Services Grid with Asymmetric Visual Weight */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {SERVICES.map((s) => {
            const Icon = ICON_MAP[s.icon] || Home;
            const isFeatured = s.featured;

            return (
              <div
                key={s.id}
                className={`dhami-card rounded-md p-6 sm:p-7 flex flex-col justify-between group ${
                  isFeatured ? 'border-sandstone-300' : 'bg-sandstone-50/50'
                }`}
              >
                <div>
                  {/* Top Icon & Badge */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded bg-sandstone-100 group-hover:bg-forest-700 text-forest-700 group-hover:text-ivory-50 flex items-center justify-center transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>

                    {s.isAdvisoryOnly ? (
                      <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 bg-amber-50 text-amber-800 border border-amber-200 rounded">
                        Advisory Support
                      </span>
                    ) : isFeatured ? (
                      <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 bg-forest-50 text-forest-700 border border-forest-200 rounded">
                        Core Service
                      </span>
                    ) : null}
                  </div>

                  {/* Title */}
                  <h3 className="font-serif text-xl font-bold text-charcoal-900 mb-2 group-hover:text-forest-700 transition-colors">
                    {s.title}
                  </h3>

                  {/* Tagline */}
                  <p className="text-xs font-medium text-forest-700 mb-3">
                    {s.tagline}
                  </p>

                  {/* Summary */}
                  <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed mb-4">
                    {s.summary}
                  </p>

                  {/* Key Assistance Points */}
                  <div className="pt-3 border-t border-sandstone-200 mb-5">
                    <span className="text-[11px] font-bold text-charcoal-700 uppercase tracking-wider block mb-2">
                      Key Assistance:
                    </span>
                    <ul className="space-y-1.5 text-xs text-charcoal-600">
                      {s.whatWeProvide.slice(0, 2).map((pt, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="text-brass-500 font-bold mt-0.5">•</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Service Action Link */}
                <div className="pt-2">
                  <Link
                    to={s.route}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest-700 group-hover:text-forest-800 group-hover:translate-x-1 transition-all"
                  >
                    <span>Learn Details & Next Steps</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Consultation Callout Footer */}
        <div className="mt-12 p-6 bg-sandstone-100 rounded-md border border-sandstone-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h4 className="font-serif text-base sm:text-lg font-bold text-charcoal-900">
              Not sure which sector or property type fits your requirement?
            </h4>
            <p className="text-xs sm:text-sm text-charcoal-600 mt-1">
              Connect with our Noida property advisory team for an honest, no-obligation conversation.
            </p>
          </div>
          <Link
            to="/contact"
            className="btn-primary !py-2.5 !px-5 text-xs font-semibold shrink-0"
          >
            Schedule a Conversation
          </Link>
        </div>
      </div>
    </section>
  );
}
