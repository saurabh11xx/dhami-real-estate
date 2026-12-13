import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, User, Building, MapPin } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import { BUSINESS_CONFIG } from '../../config/business';

export default function AboutIntro() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-ivory-100 border-b border-sandstone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Authentic Brand Narrative */}
          <div className="lg:col-span-7">
            <SectionHeader
              badge="About Our Advisory"
              title="A Dedicated Local Consultancy Rooted in Noida & Delhi NCR"
              subtitle="We believe property decisions should be guided by honest local knowledge, realistic valuations, and personal attention rather than aggressive sales tactics."
            />

            <div className="space-y-4 text-sm sm:text-base text-charcoal-700 leading-relaxed font-sans">
              <p>
                <strong>Dhami Real Estate &amp; Construction</strong>, led by <strong>{BUSINESS_CONFIG.leadership.name}</strong> ({BUSINESS_CONFIG.leadership.role}), operates from Sector 32, Noida. We specialise in Central Noida flagship projects—especially <strong>Wave Amore (Sector 32)</strong> and <strong>Godrej Woods (Sector 43)</strong>—while helping families and businesses buy, sell, or rent residential apartments, builder floors, commercial offices, and plots across Noida and Delhi NCR.
              </p>
              <p>
                The real estate market across Noida and Greater Noida is vast and diverse—ranging from expressway high-rises to established sector societies. Navigating authority regulations, verification of title documentation, and understanding actual market prices requires local familiarity. We walk you through every step personally.
              </p>
            </div>

            {/* Core Values Bullets */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-charcoal-800">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-forest-700 shrink-0" />
                <span>Accompanied physical property visits</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-forest-700 shrink-0" />
                <span>Realistic comparative price advice</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-forest-700 shrink-0" />
                <span>Clear guidance on registry and paperwork</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-forest-700 shrink-0" />
                <span>Zero fabricated promises or pressure</span>
              </div>
            </div>

            {/* Link to Full About */}
            <div className="mt-8 flex items-center gap-4">
              <Link
                to="/about"
                className="btn-primary !py-2.5 !px-5 text-xs font-semibold tracking-wide"
              >
                <span>Read Our Full Story</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/contact"
                className="btn-secondary !py-2.5 !px-5 text-xs font-semibold tracking-wide"
              >
                <span>Office Location</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Founder & Office Consultation Card (Authentic Presentation) */}
          <div className="lg:col-span-5">
            <div className="bg-white border border-sandstone-300 rounded-md p-6 sm:p-7 shadow-elevated relative overflow-hidden">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-16 h-16 rounded-md bg-sandstone-200 border border-sandstone-300 flex items-center justify-center text-forest-800 shrink-0">
                  <User className="w-8 h-8 text-charcoal-600" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-brass-500 uppercase tracking-wider block">
                    {BUSINESS_CONFIG.leadership.role}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-charcoal-900 leading-tight">
                    {BUSINESS_CONFIG.leadership.name}
                  </h3>
                  <p className="text-xs text-charcoal-600 mt-0.5">
                    Dhami Real Estate &amp; Construction • Sector 32, Noida
                  </p>
                </div>
              </div>

              <div className="p-4 bg-sandstone-50 border border-sandstone-200 rounded text-xs text-charcoal-700 leading-relaxed italic mb-6">
                “Our approach is straightforward: we treat your property search with the same care and prudence we would demand for our own family. No aggressive follow-ups—just verified options and authentic counsel.”
              </div>

              <div className="space-y-2.5 text-xs text-charcoal-700 pt-2 border-t border-sandstone-200">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-forest-700 shrink-0" />
                  <span>Office: Sector 32, Noida, Uttar Pradesh – 201301</span>
                </div>
                <div className="flex items-center gap-2">
                  <Building className="w-4 h-4 text-forest-700 shrink-0" />
                  <span>Focus: Wave Amore (Sec 32), Godrej Woods (Sec 43) &amp; Noida NCR</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
