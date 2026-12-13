import React from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/common/SeoHead';
import SectionHeader from '../components/common/SectionHeader';
import { SERVICES } from '../data/services';
import { Home, TrendingUp, KeyRound, Compass, Building2, LandPlot, Hammer, ArrowRight, CheckCircle2 } from 'lucide-react';
import { getBreadcrumbSchema } from '../config/seo';
import { getWhatsAppUrl } from '../config/business';

const ICON_MAP = {
  Home,
  TrendingUp,
  KeyRound,
  Compass,
  Building2,
  LandPlot,
  Hammer,
};

export default function Services() {
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Services", url: "/services" }
  ];

  return (
    <>
      <SeoHead
        title="Real Estate Services | Buying, Selling & Rental Guidance in Noida"
        description="Explore comprehensive property services by Dhami Real Estate & Construction: home buying, property selling, rental advisory, commercial leasing, and residential plots in Noida & NCR."
        canonical="https://dhamirealestate.com/services"
        schema={getBreadcrumbSchema(breadcrumbs)}
      />

      {/* Hero Banner */}
      <section className="bg-charcoal-900 text-ivory-100 py-14 sm:py-20 border-b border-charcoal-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 mb-3 text-brass-300 text-xs font-bold tracking-widest uppercase">
              <span>Our Practice Areas</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-ivory-50 leading-tight">
              Personalized Property Advisory Services
            </h1>
            <p className="mt-4 text-base sm:text-lg text-sandstone-300 leading-relaxed font-sans">
              Tailored guidance across residential buying, selling, tenancy, commercial spaces, and land plots in Noida and Greater Noida.
            </p>
          </div>
        </div>
      </section>

      {/* Services List Section */}
      <section className="py-16 sm:py-20 bg-ivory-100 border-b border-sandstone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {SERVICES.map((s, idx) => {
            const Icon = ICON_MAP[s.icon] || Home;
            const isEven = idx % 2 === 0;

            return (
              <div
                key={s.id}
                id={s.id}
                className="bg-white border border-sandstone-300 rounded-md p-6 sm:p-10 shadow-subtle scroll-mt-24"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Left Column: Overview & Audience */}
                  <div className="lg:col-span-7">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded bg-forest-50 text-forest-700 flex items-center justify-center shrink-0">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h2 className="font-serif text-2xl font-bold text-charcoal-900">
                          {s.title}
                        </h2>
                        <p className="text-xs font-semibold text-forest-700">
                          {s.tagline}
                        </p>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-charcoal-700 leading-relaxed mb-6 font-sans">
                      {s.summary}
                    </p>

                    {/* Who It Is For */}
                    <div className="p-4 bg-sandstone-50 border border-sandstone-200 rounded mb-6 text-xs text-charcoal-700">
                      <strong className="text-charcoal-900 block mb-1 font-serif text-sm">Who It Is For:</strong>
                      <span>{s.audience}</span>
                    </div>

                    {/* What We Provide */}
                    <div>
                      <h3 className="font-serif text-base font-bold text-charcoal-900 mb-3">
                        What We Provide:
                      </h3>
                      <ul className="space-y-2 text-xs sm:text-sm text-charcoal-700">
                        {s.whatWeProvide.map((item, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-forest-700 shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Right Column: Next Steps & Direct CTA */}
                  <div className="lg:col-span-5 bg-ivory-50 p-6 rounded border border-sandstone-200 space-y-4">
                    <h3 className="font-serif text-base font-bold text-charcoal-900">
                      Recommended Next Steps
                    </h3>
                    <p className="text-xs text-charcoal-600 leading-relaxed font-sans">
                      {s.nextSteps}
                    </p>

                    <div className="pt-2 flex flex-col gap-2.5">
                      <a
                        href={getWhatsAppUrl(s.ctaMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary w-full justify-center !py-2.5 text-xs font-semibold"
                      >
                        <span>{s.ctaText}</span>
                      </a>

                      {s.route.startsWith('/services/') && (
                        <Link
                          to={s.route}
                          className="btn-secondary w-full justify-center !py-2.5 text-xs font-semibold"
                        >
                          <span>Dedicated Service Guide →</span>
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
