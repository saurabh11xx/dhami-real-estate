import React, { useState } from 'react';
import SeoHead from '../components/common/SeoHead';
import SectionHeader from '../components/common/SectionHeader';
import ContactForm from '../components/common/ContactForm';
import { MapPin, Phone, Mail, Clock, MessageSquare, ExternalLink, Navigation, ShieldCheck } from 'lucide-react';
import { BUSINESS_CONFIG, getWhatsAppUrl } from '../config/business';
import { getBreadcrumbSchema, getLocalBusinessSchema } from '../config/seo';

export default function Contact() {
  const [showInteractiveMap, setShowInteractiveMap] = useState(true);
  const c = BUSINESS_CONFIG.contact;

  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Contact", url: "/contact" }
  ];

  return (
    <>
      <SeoHead
        title="Contact Office & Verified Details | Dhami Real Estate & Construction"
        description="Get in touch with Dhami Real Estate & Construction. Call us, WhatsApp directly, or visit our Noida office for personalized real estate guidance."
        canonical="https://dhamirealestate.com/contact"
        schema={[getLocalBusinessSchema(), getBreadcrumbSchema(breadcrumbs)]}
      />

      {/* Hero Banner */}
      <section className="bg-charcoal-900 text-ivory-100 py-14 sm:py-20 border-b border-charcoal-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 mb-3 text-brass-300 text-xs font-bold tracking-widest uppercase">
              <MapPin className="w-3.5 h-3.5" />
              <span>Office & Direct Communication</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-ivory-50 leading-tight">
              Visit Our Noida Office or Connect Directly
            </h1>
            <p className="mt-4 text-base sm:text-lg text-sandstone-300 leading-relaxed font-sans">
              Have questions regarding buying, selling, renting, or property valuation in Noida? Reach out to our consultants.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="py-16 sm:py-20 bg-ivory-100 border-b border-sandstone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Verified Details & Map */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-sandstone-300 rounded-md p-6 sm:p-8 shadow-card space-y-6">
                <div>
                  <span className="text-[10px] font-bold text-brass-500 uppercase tracking-widest block mb-1">
                    Verified Office Location
                  </span>
                  <h2 className="font-serif text-xl font-bold text-charcoal-900 mb-1">
                    {BUSINESS_CONFIG.name}
                  </h2>
                  <p className="text-xs font-semibold text-forest-700 mb-2">
                    {BUSINESS_CONFIG.leadership.name} • {BUSINESS_CONFIG.leadership.role}
                  </p>
                  <p className="text-xs sm:text-sm text-charcoal-700 leading-relaxed font-sans">
                    {c.address.line1}, {c.address.line2}<br />
                    {c.address.locality}, {c.address.city}<br />
                    {c.address.district}, {c.address.state} – {c.address.postalCode}, India
                  </p>
                  <p className="mt-2 text-xs text-charcoal-600">
                    GSTIN: <strong className="font-mono text-charcoal-900">{BUSINESS_CONFIG.compliance.gstin}</strong>
                  </p>
                </div>

                {/* Direct Calling & Messaging Links */}
                <div className="pt-4 border-t border-sandstone-200 space-y-3.5 text-xs sm:text-sm">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-2.5 text-charcoal-700 mt-0.5">
                      <Phone className="w-4 h-4 text-forest-700 shrink-0" />
                      <span>Phone:</span>
                    </div>
                    <div className="text-right flex flex-col gap-0.5">
                      <a
                        href={c.phoneCallable}
                        className="font-semibold text-charcoal-900 hover:text-forest-700"
                      >
                        {c.displayPhone}
                      </a>
                      <a
                        href={c.secondaryPhoneCallable}
                        className="font-semibold text-charcoal-900 hover:text-forest-700"
                      >
                        {c.secondaryDisplayPhone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5 text-charcoal-700">
                      <MessageSquare className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>WhatsApp:</span>
                    </div>
                    <a
                      href={getWhatsAppUrl("Hello Dhami Real Estate, I would like to enquire about your services.")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-emerald-700 hover:text-emerald-800"
                    >
                      {c.displayWhatsapp}
                    </a>
                  </div>

                  {c.email && (
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5 text-charcoal-700">
                        <Mail className="w-4 h-4 text-forest-700 shrink-0" />
                        <span>Email:</span>
                      </div>
                      <a
                        href={c.emailCallable}
                        className="font-semibold text-charcoal-900 hover:text-forest-700 truncate max-w-[230px]"
                      >
                        {c.email}
                      </a>
                    </div>
                  )}

                  <div className="pt-3 border-t border-sandstone-200 flex items-start justify-between">
                    <div className="flex items-center gap-2.5 text-charcoal-700 mt-0.5">
                      <Clock className="w-4 h-4 text-forest-700 shrink-0" />
                      <span>Office Hours:</span>
                    </div>
                    <div className="text-right text-xs text-charcoal-800">
                      <p className="font-semibold">Mon – Sat: 10:00 AM – 7:30 PM</p>
                      <p className="text-charcoal-500">Sun: 10:30 AM – 5:00 PM (Prior Appt.)</p>
                    </div>
                  </div>
                </div>

                {/* External Maps Action */}
                <div className="pt-4 border-t border-sandstone-200">
                  <a
                    href={c.maps.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary w-full justify-center !py-2.5 text-xs font-semibold inline-flex items-center gap-1.5"
                  >
                    <Navigation className="w-4 h-4 text-forest-700" />
                    <span>Open in Google Maps App</span>
                    <ExternalLink className="w-3.5 h-3.5 ml-1 text-charcoal-400" />
                  </a>
                </div>
              </div>

              {/* Interactive Map Embed */}
              <div className="rounded-md overflow-hidden border border-sandstone-300 shadow-sm aspect-video bg-sandstone-200 relative">
                <iframe
                  title="Dhami Real Estate Office Location"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  src={`https://maps.google.com/maps?q=${c.maps.embedQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                />
              </div>
            </div>

            {/* Right Column: Direct Consultation Form */}
            <div className="lg:col-span-7">
              <ContactForm defaultIntent="Buy" defaultLocation="Sector 32 / Wave Amore, Noida" />

              {/* Privacy Notice Card */}
              <div className="mt-6 p-4 bg-white border border-sandstone-200 rounded-md flex items-start gap-3 text-xs text-charcoal-600">
                <ShieldCheck className="w-5 h-5 text-forest-700 shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  <strong>Zero Spam Guarantee:</strong> Your enquiry is communicated directly to our local consultants in Noida. We do not sell or distribute visitor phone numbers to third-party telemarketers or call aggregators.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
