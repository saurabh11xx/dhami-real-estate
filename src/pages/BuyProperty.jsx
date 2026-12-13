import React from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/common/SeoHead';
import SectionHeader from '../components/common/SectionHeader';
import ContactForm from '../components/common/ContactForm';
import { CheckCircle2, Home, Compass, Phone, MessageSquare, ArrowRight, ShieldCheck } from 'lucide-react';
import { BUSINESS_CONFIG, getWhatsAppUrl } from '../config/business';
import { getBreadcrumbSchema } from '../config/seo';

export default function BuyProperty() {
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Services", url: "/services" },
    { name: "Buy Property", url: "/services/buy-property" }
  ];

  return (
    <>
      <SeoHead
        title="Property Buying Assistance in Noida & Greater Noida | Dhami Real Estate"
        description="Personalized assistance for buying your dream flat, independent floor, or villa in Noida. Unbiased sector analysis, guided site visits, and clear registry advice."
        canonical="https://dhamirealestate.com/services/buy-property"
        schema={getBreadcrumbSchema(breadcrumbs)}
      />

      {/* Hero Banner */}
      <section className="bg-charcoal-900 text-ivory-100 py-14 sm:py-20 border-b border-charcoal-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 mb-3 text-brass-300 text-xs font-bold tracking-widest uppercase">
              <Home className="w-3.5 h-3.5" />
              <span>Dedicated Buying Advisory</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-ivory-50 leading-tight">
              Buying a Home or Investment Property in Noida & NCR
            </h1>
            <p className="mt-4 text-base sm:text-lg text-sandstone-300 leading-relaxed font-sans">
              Navigate Noida's diverse micro-markets with verified data, objective sector comparisons, and personal site accompaniment.
            </p>
          </div>
        </div>
      </section>

      {/* Main Advisory Content */}
      <section className="py-16 sm:py-20 bg-ivory-100 border-b border-sandstone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-8 text-charcoal-700 font-sans leading-relaxed">
              <div>
                <SectionHeader
                  badge="The Buying Experience"
                  title="How We Help You Find the Right Property"
                  subtitle="Buying real estate is one of life's largest financial and emotional decisions. Our role is to protect your interests, eliminate noise, and ensure complete transparency."
                />

                <div className="space-y-4 text-sm sm:text-base">
                  <p>
                    From luxury developments like Wave Amore (Sector 32) and Godrej Woods (Sector 43) to expressway high-rises in Sector 150 and independent builder floors in Sectors 50 and 51, property choices in Noida differ drastically in density, registry costs, builder maintenance quality, and transit connectivity.
                  </p>
                  <p>
                    Rather than showing you every available flat on the market, we take time to evaluate your family size, daily commute, school preferences, and budget. We then narrow down a shortlist of vetted developments with proven delivery track records.
                  </p>
                </div>
              </div>

              {/* 4 Step Buyer Framework */}
              <div className="space-y-4">
                <h3 className="font-serif text-xl font-bold text-charcoal-900">
                  Our Step-by-Step Buying Advisory
                </h3>

                <div className="space-y-3">
                  <div className="p-4 bg-white border border-sandstone-300 rounded-md">
                    <h4 className="font-serif font-bold text-sm text-charcoal-900 mb-1">
                      1. Requirement & Micro-Market Profiling
                    </h4>
                    <p className="text-xs text-charcoal-600">
                      We clarify your ideal property configuration (2/3/4 BHK or independent), possession timeline (ready-to-move vs under-construction), and total out-of-pocket acquisition budget including stamp duty and registry costs.
                    </p>
                  </div>

                  <div className="p-4 bg-white border border-sandstone-300 rounded-md">
                    <h4 className="font-serif font-bold text-sm text-charcoal-900 mb-1">
                      2. Curated Shortlisting & Due Diligence Check
                    </h4>
                    <p className="text-xs text-charcoal-600">
                      We filter inventory for clear authority title documentation, society maintenance conditions, and authentic recent transaction comps in that specific sector.
                    </p>
                  </div>

                  <div className="p-4 bg-white border border-sandstone-300 rounded-md">
                    <h4 className="font-serif font-bold text-sm text-charcoal-900 mb-1">
                      3. Accompanied On-Site Walkthroughs
                    </h4>
                    <p className="text-xs text-charcoal-600">
                      We physically visit shortlisted properties with you to evaluate natural ventilation, balcony exposure, construction quality, parking allotment, and society amenities.
                    </p>
                  </div>

                  <div className="p-4 bg-white border border-sandstone-300 rounded-md">
                    <h4 className="font-serif font-bold text-sm text-charcoal-900 mb-1">
                      4. Negotiation & Registry Execution
                    </h4>
                    <p className="text-xs text-charcoal-600">
                      We facilitate fair, respectful price negotiations directly with property sellers, assist with bank home loan documentation, and guide you through the registrar office process.
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Action Buttons */}
              <div className="p-6 bg-forest-900 text-ivory-100 rounded-md border border-forest-800 space-y-3">
                <h3 className="font-serif text-lg font-bold text-ivory-50">
                  Ready to Discuss Your Home Buying Requirement?
                </h3>
                <p className="text-xs text-sandstone-300 leading-relaxed">
                  Call our Sector 32 office directly or send your budget and preferred sectors via WhatsApp for an immediate curated response.
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <a
                    href={getWhatsAppUrl("Hello Dhami Real Estate, I am looking to buy a property in Noida / NCR. Please share available options.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-accent text-xs font-semibold !py-2.5"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>WhatsApp Buying Enquiry</span>
                  </a>
                  <a
                    href={BUSINESS_CONFIG.contact.phoneCallable}
                    className="px-4 py-2.5 bg-forest-800 hover:bg-forest-700 text-ivory-100 text-xs font-semibold rounded border border-forest-600 transition-colors inline-flex items-center gap-1.5"
                  >
                    <Phone className="w-4 h-4 text-brass-400" />
                    <span>Call {BUSINESS_CONFIG.contact.displayPhone}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Consultation Form */}
            <div className="lg:col-span-5">
              <ContactForm defaultIntent="Buy" defaultLocation="Wave Amore (Sec 32) / Godrej Woods (Sec 43)" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
