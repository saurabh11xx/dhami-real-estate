import React from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/common/SeoHead';
import SectionHeader from '../components/common/SectionHeader';
import { MapPin, ShieldCheck, Compass, CheckCircle2, User, Phone, MessageSquare } from 'lucide-react';
import { BUSINESS_CONFIG, getWhatsAppUrl } from '../config/business';
import { getBreadcrumbSchema } from '../config/seo';

export default function About() {
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "About Us", url: "/about" }
  ];

  return (
    <>
      <SeoHead
        title="About Our Firm | Dhami Real Estate & Construction Noida"
        description="Learn about Dhami Real Estate & Construction, our family-led boutique consultancy approach, local roots in Noida, and commitment to transparent property guidance."
        canonical="https://dhamirealestate.com/about"
        schema={getBreadcrumbSchema(breadcrumbs)}
      />

      {/* Page Header Banner */}
      <section className="bg-charcoal-900 text-ivory-100 py-14 sm:py-20 border-b border-charcoal-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 mb-3 text-brass-300 text-xs font-bold tracking-widest uppercase">
              <Compass className="w-3.5 h-3.5" />
              <span>Who We Are & What We Believe</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-ivory-50 leading-tight">
              A Personal Approach to Real Estate in Noida & Delhi NCR
            </h1>
            <p className="mt-4 text-base sm:text-lg text-sandstone-300 leading-relaxed font-sans">
              Founded on the belief that property decisions demand patience, honest local counsel, and verified transparency.
            </p>
          </div>
        </div>
      </section>

      {/* Main Story & Philosophy Section */}
      <section className="py-16 sm:py-20 bg-ivory-100 border-b border-sandstone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Story Content */}
            <div className="lg:col-span-7 space-y-6 text-sm sm:text-base text-charcoal-700 leading-relaxed font-sans">
              <SectionHeader
                badge="Our Background"
                title="Rooted in Local Markets, Not Marketing Algorithms"
                subtitle="We operate as a boutique property consultancy where relationships and integrity matter more than aggressive deal targets."
              />

              <p>
                The real estate market in Noida and Greater Noida is fast-moving and often overwhelming. With hundreds of residential towers, changing authority guidelines, and fluctuating pricing across sectors, buyers and tenants frequently face confusing promises, inaccurate listings, and persistent sales calls.
              </p>

              <p>
                <strong>Dhami Real Estate &amp; Construction</strong>, founded and led by <strong>{BUSINESS_CONFIG.leadership.name}</strong> ({BUSINESS_CONFIG.leadership.role}), was established to provide an authentic alternative. Headquartered in Sector 32, Noida, our core focus includes Central Noida's premier residential developments—especially <strong>Wave Amore (Sector 32)</strong> and <strong>Godrej Woods (Sector 43)</strong>—alongside verified residential and commercial opportunities across Noida and Delhi NCR.
              </p>

              <div className="p-5 bg-white border border-sandstone-300 rounded-md my-6">
                <h3 className="font-serif text-base font-bold text-charcoal-900 mb-2">
                  What Sets Our Consultancy Apart
                </h3>
                <ul className="space-y-2.5 text-xs sm:text-sm text-charcoal-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-forest-700 shrink-0 mt-0.5" />
                    <span><strong>No Pressure Walkthroughs:</strong> We accompany you on property visits to inspect natural light, construction finishing, and actual society upkeep.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-forest-700 shrink-0 mt-0.5" />
                    <span><strong>Realistic Valuations:</strong> We advise based on verified recent registry transactions, not inflated builder marketing claims.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-forest-700 shrink-0 mt-0.5" />
                    <span><strong>Documentation Guidance:</strong> Clear checklists for authority transfer procedures, stamp duty calculations, and bank loan documentation.</span>
                  </li>
                </ul>
              </div>

              <h3 className="font-serif text-xl font-bold text-charcoal-900 pt-2">
                Real Estate Dealing & Construction Services
              </h3>
              <p>
                While our primary day-to-day operations involve property buying, selling, and rental facilitation, our background in construction advisory allows us to provide practical guidance on renovation feasibility, interior finishes, and structural assessments for bare-shell or resale properties.
              </p>
            </div>

            {/* Sidebar / Founder & Office Box */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-sandstone-300 rounded-md p-6 sm:p-8 shadow-card space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-md bg-sandstone-200 flex items-center justify-center text-forest-800">
                    <User className="w-8 h-8 text-charcoal-600" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-brass-500 uppercase tracking-widest block">
                      {BUSINESS_CONFIG.leadership.role}
                    </span>
                    <h3 className="font-serif text-lg font-bold text-charcoal-900">
                      {BUSINESS_CONFIG.leadership.name}
                    </h3>
                    <p className="text-xs text-charcoal-600">
                      {BUSINESS_CONFIG.name} • Sector 32, Noida
                    </p>
                  </div>
                </div>

                <div className="p-4 bg-sandstone-50 border border-sandstone-200 rounded text-xs text-charcoal-700 leading-relaxed italic">
                  “We take pride in being a dependable local advisor for families putting their hard-earned life savings into a home. Our word and reputation in Noida are our greatest assets.”
                </div>

                <div className="pt-2 border-t border-sandstone-200 space-y-3 text-xs text-charcoal-700">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-forest-700 shrink-0" />
                    <span>Sector 32, Noida, Uttar Pradesh – 201301</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-forest-700 shrink-0" />
                    <span>GSTIN: <strong className="font-mono text-charcoal-900">{BUSINESS_CONFIG.compliance.gstin}</strong></span>
                  </div>
                </div>

                <div className="pt-2 flex flex-col gap-2.5">
                  <a
                    href={BUSINESS_CONFIG.contact.phoneCallable}
                    className="btn-primary w-full justify-center !py-2.5 text-xs"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call {BUSINESS_CONFIG.contact.displayPhone}</span>
                  </a>
                  <a
                    href={BUSINESS_CONFIG.contact.secondaryPhoneCallable}
                    className="btn-secondary w-full justify-center !py-2.5 text-xs"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call {BUSINESS_CONFIG.contact.secondaryDisplayPhone}</span>
                  </a>
                  <a
                    href={getWhatsAppUrl("Hello Dhami Real Estate, I would like to schedule an introductory consultation.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-accent w-full justify-center !py-2.5 text-xs"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Verified Commitment Box */}
              <div className="p-5 bg-forest-900 text-ivory-100 rounded-md border border-forest-800">
                <h4 className="font-serif text-base font-bold text-ivory-50 mb-2">
                  Our Transparency Commitment
                </h4>
                <p className="text-xs text-sandstone-300 leading-relaxed">
                  We never list properties without owner consent, never publish fake discount claims, and never charge surprise hidden commissions. All fee arrangements are discussed and documented in advance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Areas & Sectors Summary Banner */}
      <section className="py-12 bg-white border-b border-sandstone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-2xl font-bold text-charcoal-900 mb-2">
            Ready to Explore Properties with Local Guidance?
          </h2>
          <p className="text-xs sm:text-sm text-charcoal-600 max-w-xl mx-auto mb-6">
            View our curated demonstration property inventory or visit our office in Sector 32, Noida.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link to="/properties" className="btn-primary !py-2.5 !px-5 text-xs font-semibold">
              Browse Properties
            </Link>
            <Link to="/contact" className="btn-secondary !py-2.5 !px-5 text-xs font-semibold">
              Office Directions
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
