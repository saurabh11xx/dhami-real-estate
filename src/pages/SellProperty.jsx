import React from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/common/SeoHead';
import SectionHeader from '../components/common/SectionHeader';
import ContactForm from '../components/common/ContactForm';
import { TrendingUp, CheckCircle2, ShieldCheck, Phone, MessageSquare, ArrowRight } from 'lucide-react';
import { BUSINESS_CONFIG, getWhatsAppUrl } from '../config/business';
import { getBreadcrumbSchema } from '../config/seo';

export default function SellProperty() {
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Services", url: "/services" },
    { name: "Sell Property", url: "/services/sell-property" }
  ];

  return (
    <>
      <SeoHead
        title="Sell Your Property in Noida & NCR | Dhami Real Estate & Construction"
        description="Sell your residential flat, builder floor, or commercial unit with confidence. Realistic market valuations, screened genuine buyers, and hassle-free closing assistance."
        canonical="https://dhamirealestate.com/services/sell-property"
        schema={getBreadcrumbSchema(breadcrumbs)}
      />

      {/* Hero Banner */}
      <section className="bg-charcoal-900 text-ivory-100 py-14 sm:py-20 border-b border-charcoal-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 mb-3 text-brass-300 text-xs font-bold tracking-widest uppercase">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Owner Advisory & Listing</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-ivory-50 leading-tight">
              Sell Your Property with Accurate Valuation & Genuine Buyers
            </h1>
            <p className="mt-4 text-base sm:text-lg text-sandstone-300 leading-relaxed font-sans">
              Protect your time and asset value. We connect property owners with verified buyers, eliminating unqualified calls and price guesswork.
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
                  badge="The Selling Process"
                  title="A Structured, Respectful Approach for Property Owners"
                  subtitle="Listing your property publicly often leads to hundreds of random broker calls. We manage the discovery process discreetly and professionally."
                />

                <div className="space-y-4 text-sm sm:text-base">
                  <p>
                    Whether you own a residence in Wave Amore (Sector 32) or Godrej Woods (Sector 43), an apartment in Sector 137, a commercial unit in Sector 62, or an independent builder floor in Sector 50, achieving true market value requires realistic pricing from day one.
                  </p>
                  <p>
                    Overpricing a property leads to stagnation on marketplace portals, while underpricing leaves money on the table. We analyze registered sale deed values in your immediate society to position your property accurately.
                  </p>
                </div>
              </div>

              {/* 4 Pillars of Our Selling Service */}
              <div className="space-y-3">
                <div className="p-4 bg-white border border-sandstone-300 rounded-md">
                  <h4 className="font-serif font-bold text-sm text-charcoal-900 mb-1">
                    1. Factual Sector Valuation
                  </h4>
                  <p className="text-xs text-charcoal-600">
                    We review recent actual transactions in your tower or sector, accounting for floor rise, direction, modular woodwork, and current market liquidity.
                  </p>
                </div>

                <div className="p-4 bg-white border border-sandstone-300 rounded-md">
                  <h4 className="font-serif font-bold text-sm text-charcoal-900 mb-1">
                    2. Buyer Qualification & Pre-Screening
                  </h4>
                  <p className="text-xs text-charcoal-600">
                    We only bring prospective buyers who have verified purchase timelines and ready budget allocations, respecting your privacy and tenant schedules.
                  </p>
                </div>

                <div className="p-4 bg-white border border-sandstone-300 rounded-md">
                  <h4 className="font-serif font-bold text-sm text-charcoal-900 mb-1">
                    3. Managed Viewings & Direct Negotiation
                  </h4>
                  <p className="text-xs text-charcoal-600">
                    Our team coordinates and attends all property walkthroughs, presenting your home’s key features and managing earnest token discussions transparently.
                  </p>
                </div>

                <div className="p-4 bg-white border border-sandstone-300 rounded-md">
                  <h4 className="font-serif font-bold text-sm text-charcoal-900 mb-1">
                    4. Registry Paperwork & NOC Formalities
                  </h4>
                  <p className="text-xs text-charcoal-600">
                    Full checklist support for obtaining society NOCs, authority dues clearance receipts, bank lien releases, and final Sub-Registrar deed execution.
                  </p>
                </div>
              </div>

              {/* Action Prompt */}
              <div className="p-6 bg-forest-900 text-ivory-100 rounded-md border border-forest-800 space-y-3">
                <h3 className="font-serif text-lg font-bold text-ivory-50">
                  Discuss Your Property’s Current Market Price
                </h3>
                <p className="text-xs text-sandstone-300 leading-relaxed">
                  Share your property location and configuration. We will provide an honest valuation assessment without pushing you to sell prematurely.
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <a
                    href={getWhatsAppUrl("Hello Dhami Real Estate, I own a property in Noida that I am considering selling. Please contact me.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-accent text-xs font-semibold !py-2.5"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>WhatsApp Valuation Inquiry</span>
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
              <ContactForm defaultIntent="Sell" defaultLocation="Sector 32 / Sector 43, Noida" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
