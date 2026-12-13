import React from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/common/SeoHead';
import SectionHeader from '../components/common/SectionHeader';
import ContactForm from '../components/common/ContactForm';
import { KeyRound, CheckCircle2, ShieldCheck, Phone, MessageSquare, ArrowRight } from 'lucide-react';
import { BUSINESS_CONFIG, getWhatsAppUrl } from '../config/business';
import { getBreadcrumbSchema } from '../config/seo';

export default function RentalProperties() {
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Services", url: "/services" },
    { name: "Rental Advisory", url: "/services/rental-properties" }
  ];

  return (
    <>
      <SeoHead
        title="Rental & Tenancy Services in Noida | Dhami Real Estate & Construction"
        description="Find verified rental apartments or reliable tenants in Noida and Greater Noida. Complete assistance with tenant verification, rent agreements, and society handovers."
        canonical="https://dhamirealestate.com/services/rental-properties"
        schema={getBreadcrumbSchema(breadcrumbs)}
      />

      {/* Hero Banner */}
      <section className="bg-charcoal-900 text-ivory-100 py-14 sm:py-20 border-b border-charcoal-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 mb-3 text-brass-300 text-xs font-bold tracking-widest uppercase">
              <KeyRound className="w-3.5 h-3.5" />
              <span>Tenancy & Leasing Advisory</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-ivory-50 leading-tight">
              Verified Rental Properties & Dependable Tenancy in Noida
            </h1>
            <p className="mt-4 text-base sm:text-lg text-sandstone-300 leading-relaxed font-sans">
              Connecting responsible families and working professionals with verified landlords across prime residential sectors in Noida and Greater Noida.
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
                  badge="Two-Way Tenancy Solutions"
                  title="Fair, Smooth Tenancy for Both Landlords and Tenants"
                  subtitle="A good tenancy relationship starts with clear expectations, transparent rent agreements, and verified backgrounds."
                />

                <div className="space-y-4 text-sm sm:text-base">
                  <p>
                    With thousands of IT professionals and families moving to Noida each year for opportunities along the Expressway and corporate parks, finding a quality home or trustworthy tenant should not be a stressful struggle.
                  </p>
                  <p>
                    We assist landlords in finding tenants who treat the home like their own, and help tenants find homes where maintenance terms, lock-in periods, and security deposit returns are crystal clear from the start.
                  </p>
                </div>
              </div>

              {/* Two Column Breakdown: For Tenants vs For Landlords */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 bg-white border border-sandstone-300 rounded-md">
                  <h3 className="font-serif font-bold text-base text-charcoal-900 mb-2">
                    For Tenants & Families
                  </h3>
                  <ul className="space-y-2 text-xs text-charcoal-600">
                    <li className="flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-forest-700 shrink-0 mt-0.5" />
                      <span>Verified flats with confirmed owner permissions.</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-forest-700 shrink-0 mt-0.5" />
                      <span>Clear breakdown of monthly maintenance, water, and power charges.</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-forest-700 shrink-0 mt-0.5" />
                      <span>Assistance with society move-in passes and lift bookings.</span>
                    </li>
                  </ul>
                </div>

                <div className="p-5 bg-white border border-sandstone-300 rounded-md">
                  <h3 className="font-serif font-bold text-base text-charcoal-900 mb-2">
                    For Property Landlords
                  </h3>
                  <ul className="space-y-2 text-xs text-charcoal-600">
                    <li className="flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-forest-700 shrink-0 mt-0.5" />
                      <span>Professional employment and identity background verification.</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-forest-700 shrink-0 mt-0.5" />
                      <span>Preparation of standard registered or notarized rent agreements.</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-forest-700 shrink-0 mt-0.5" />
                      <span>Inventory condition documentation prior to handover.</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Action Banner */}
              <div className="p-6 bg-forest-900 text-ivory-100 rounded-md border border-forest-800 space-y-3">
                <h3 className="font-serif text-lg font-bold text-ivory-50">
                  Looking to Rent or List a Rental Property?
                </h3>
                <p className="text-xs text-sandstone-300 leading-relaxed">
                  Tell us whether you have a flat to let out or are looking for a rental home. We will connect you promptly with verified matches.
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <a
                    href={getWhatsAppUrl("Hello Dhami Real Estate, I am looking for rental assistance in Noida. Please let me know available options.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-accent text-xs font-semibold !py-2.5"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>WhatsApp Rental Enquiry</span>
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
              <ContactForm defaultIntent="Rent" defaultLocation="Sector 32 / Sector 43, Noida" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
