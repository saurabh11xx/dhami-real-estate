import React from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/common/SeoHead';
import SectionHeader from '../components/common/SectionHeader';
import { SERVICE_AREAS } from '../data/areas';
import { MapPin, Navigation, ArrowRight, CheckCircle2, Phone, MessageSquare } from 'lucide-react';
import { BUSINESS_CONFIG, getWhatsAppUrl } from '../config/business';
import { getBreadcrumbSchema } from '../config/seo';

export default function Areas() {
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Areas We Serve", url: "/areas" }
  ];

  return (
    <>
      <SeoHead
        title="Areas We Serve | Noida, Greater Noida & Delhi NCR Real Estate"
        description="Explore the micro-markets we serve across Noida, Greater Noida West (Noida Extension), Expressway sectors, Pari Chowk, and East Delhi links."
        canonical="https://dhamirealestate.com/areas"
        schema={getBreadcrumbSchema(breadcrumbs)}
      />

      {/* Hero Banner */}
      <section className="bg-charcoal-900 text-ivory-100 py-14 sm:py-20 border-b border-charcoal-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 mb-3 text-brass-300 text-xs font-bold tracking-widest uppercase">
              <MapPin className="w-3.5 h-3.5" />
              <span>Micro-Market Coverage</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-ivory-50 leading-tight">
              Regions & Sectors We Actively Serve
            </h1>
            <p className="mt-4 text-base sm:text-lg text-sandstone-300 leading-relaxed font-sans">
              Authentic local knowledge across Noida's planned sectors, expressway corridors, Greater Noida townships, and Delhi NCR borders.
            </p>
          </div>
        </div>
      </section>

      {/* Main Area Breakdown Section */}
      <section className="py-16 sm:py-20 bg-ivory-100 border-b border-sandstone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {SERVICE_AREAS.map((area, idx) => (
            <div
              key={area.id}
              id={area.id}
              className="bg-white border border-sandstone-300 rounded-md p-6 sm:p-10 shadow-subtle scroll-mt-24"
            >
              {/* Header Info */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-sandstone-200 mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 bg-forest-50 text-forest-800 border border-forest-200 rounded">
                      {area.badge}
                    </span>
                  </div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-900">
                    {area.name}
                  </h2>
                  <p className="text-xs sm:text-sm font-semibold text-forest-700 mt-1">
                    {area.headline}
                  </p>
                </div>

                <Link
                  to={`/properties?locality=${encodeURIComponent(area.shortName)}`}
                  className="btn-secondary !py-2 !px-4 text-xs font-semibold shrink-0 self-start md:self-auto"
                >
                  <span>Properties in {area.shortName}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-charcoal-700 leading-relaxed font-sans mb-8">
                {area.description}
              </p>

              {/* Key Sectors Detailed Grid */}
              <div className="mb-8">
                <h3 className="font-serif text-base font-bold text-charcoal-900 mb-4">
                  Key Sectors & Micro-Market Characteristics
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {area.keySectors.map((sec, i) => (
                    <div
                      key={i}
                      className="p-4 bg-ivory-50 border border-sandstone-200 rounded-md flex flex-col justify-between"
                    >
                      <div>
                        <h4 className="font-serif font-bold text-sm text-charcoal-900 mb-0.5">
                          {sec.name}
                        </h4>
                        <span className="text-[11px] font-medium text-forest-700 block mb-2">
                          {sec.type}
                        </span>
                        <p className="text-xs text-charcoal-600 leading-relaxed font-sans">
                          {sec.highlights}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Transit & Property Profile Summary */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-sandstone-50 rounded border border-sandstone-200 text-xs text-charcoal-700">
                <div>
                  <strong className="text-charcoal-900 block mb-1">Common Property Formats:</strong>
                  <p>{area.propertyTypes.join(" • ")}</p>
                </div>
                <div>
                  <strong className="text-charcoal-900 block mb-1">Key Connectivity Corridors:</strong>
                  <p>{area.connectivity}</p>
                </div>
              </div>
            </div>
          ))}

          {/* Consultation Prompt */}
          <div className="p-8 bg-forest-900 text-ivory-100 rounded-md border border-forest-800 text-center max-w-3xl mx-auto space-y-4">
            <h3 className="font-serif text-2xl font-bold text-ivory-50">
              Need Unbiased Sector Advice for Your Family?
            </h3>
            <p className="text-xs sm:text-sm text-sandstone-300 leading-relaxed font-sans max-w-xl mx-auto">
              Different sectors in Noida have distinct floor-area ratios, circle rates, and authority maintenance bylaws. Talk to our local team before finalizing your sector choice.
            </p>
            <div className="pt-2 flex flex-wrap gap-3 justify-center">
              <a
                href={getWhatsAppUrl("Hello Dhami Real Estate, I would like to discuss sector choices in Noida.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent text-xs font-semibold !py-2.5 !px-5"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Advisory</span>
              </a>
              <Link
                to="/contact"
                className="btn-secondary !py-2.5 !px-5 text-xs font-semibold !text-ivory-50 !border-ivory-200 hover:!bg-forest-800"
              >
                <span>Visit Sector 62 Office</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
