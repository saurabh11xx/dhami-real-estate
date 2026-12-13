import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, MessageSquare, ExternalLink, Navigation } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import ContactForm from '../common/ContactForm';
import { BUSINESS_CONFIG, getWhatsAppUrl } from '../../config/business';

export default function ContactSection() {
  const [showInteractiveMap, setShowInteractiveMap] = useState(false);
  const c = BUSINESS_CONFIG.contact;

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-ivory-100 border-b border-sandstone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Reach Our Team"
          title="Visit Our Noida Office or Connect Online"
          subtitle="Visit our office in Sector 32, Noida, or reach out directly via call or WhatsApp to discuss Wave Amore, Godrej Woods, or your property requirements."
          centered
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Office Details & Directions */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-sandstone-200 rounded-md p-6 sm:p-7 shadow-subtle space-y-6">
              <div>
                <span className="text-[10px] font-bold text-brass-500 uppercase tracking-widest block mb-1">
                  Primary Office Address
                </span>
                <h3 className="font-serif text-lg font-bold text-charcoal-900 mb-2">
                  {BUSINESS_CONFIG.name}
                </h3>
                <p className="text-xs sm:text-sm text-charcoal-700 leading-relaxed">
                  {c.address.line1}, {c.address.line2}<br />
                  {c.address.locality}, {c.address.city}, {c.address.state} – {c.address.postalCode}
                </p>
              </div>

              {/* Direct Calling & Messaging Links */}
              <div className="pt-4 border-t border-sandstone-200 space-y-3 text-xs sm:text-sm">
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
                    href={getWhatsAppUrl("Hello Dhami Real Estate, I would like to enquire about your property advisory services.")}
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
                    <span>Timings:</span>
                  </div>
                  <div className="text-right text-xs text-charcoal-800">
                    <p className="font-medium">Mon – Sat: 10:00 AM – 7:30 PM</p>
                    <p className="text-charcoal-500">Sun: 10:30 AM – 5:00 PM (By Appt.)</p>
                  </div>
                </div>
              </div>

              {/* Map Button & External Directions */}
              <div className="pt-4 border-t border-sandstone-200 flex items-center gap-3">
                <a
                  href={c.maps.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary flex-1 !py-2 text-xs font-semibold inline-flex items-center justify-center gap-1.5"
                >
                  <Navigation className="w-3.5 h-3.5 text-forest-700" />
                  <span>Get Directions</span>
                  <ExternalLink className="w-3 h-3 ml-0.5 text-charcoal-400" />
                </a>

                <button
                  type="button"
                  onClick={() => setShowInteractiveMap(!showInteractiveMap)}
                  className="px-3 py-2 text-xs font-semibold text-charcoal-700 bg-sandstone-100 hover:bg-sandstone-200 rounded transition-colors"
                >
                  {showInteractiveMap ? 'Hide Map' : 'Preview Map'}
                </button>
              </div>
            </div>

            {/* Map Embed (Loaded on demand to protect performance) */}
            {showInteractiveMap && (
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
            )}
          </div>

          {/* Right Column: Direct Consultation Form */}
          <div className="lg:col-span-7">
            <ContactForm defaultIntent="Buy" defaultLocation="Sector 32 / Wave Amore, Noida" />
          </div>
        </div>
      </div>
    </section>
  );
}
