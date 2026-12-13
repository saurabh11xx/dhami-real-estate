import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, MessageSquare, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { BUSINESS_CONFIG, getWhatsAppUrl } from '../../config/business';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal-900 text-ivory-200 border-t border-charcoal-700">
      {/* Upper Advisory Banner */}
      <div className="bg-forest-900 border-b border-forest-800 py-6 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center md:text-left">
            <div className="w-9 h-9 rounded bg-forest-700 text-brass-300 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-ivory-100">
                Local Real Estate Advisory in Noida & Delhi NCR
              </p>
              <p className="text-xs text-sandstone-300">
                Personalized consultations, verified documentation assistance, and zero hidden commitments.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={BUSINESS_CONFIG.contact.phoneCallable}
              className="px-4 py-2 bg-charcoal-800 hover:bg-charcoal-700 text-xs font-semibold rounded text-ivory-100 border border-charcoal-600 transition-colors inline-flex items-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5 text-brass-400" />
              <span>{BUSINESS_CONFIG.contact.displayPhone}</span>
            </a>
            <a
              href={getWhatsAppUrl("Hello Dhami Real Estate, I would like to schedule a property consultation.")}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold rounded text-white transition-colors inline-flex items-center gap-1.5"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp Direct</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Identity & Mission */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded bg-forest-700 flex items-center justify-center text-ivory-100 font-serif font-bold text-lg">
                <span className="text-brass-300">D</span>
              </div>
              <div>
                <span className="font-serif text-lg font-bold tracking-tight text-ivory-50 block leading-tight">
                  DHAMI
                </span>
                <span className="text-[10px] font-semibold tracking-widest text-brass-300 uppercase block">
                  Real Estate & Construction
                </span>
              </div>
            </div>

            <p className="text-sm text-sandstone-300 leading-relaxed pr-4">
              Led by <strong className="text-ivory-100">{BUSINESS_CONFIG.leadership.name}</strong> ({BUSINESS_CONFIG.leadership.role}) in Sector 32, Noida. We specialise in Wave Amore (Sector 32), Godrej Woods (Sector 43), and transparent residential &amp; commercial guidance across Noida and Delhi NCR.
            </p>

            <div className="pt-2 text-xs text-sandstone-400 space-y-1.5">
              <p className="font-medium text-sandstone-200">
                GSTIN: <span className="font-mono text-brass-300">{BUSINESS_CONFIG.compliance.gstin}</span>
              </p>
              <p className="font-medium text-sandstone-300">Authenticity &amp; Disclosure:</p>
              <p className="leading-normal">
                {BUSINESS_CONFIG.compliance.disclaimer}
              </p>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-brass-300 uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm text-sandstone-300">
              <li>
                <Link to="/" className="hover:text-ivory-50 transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-ivory-50 transition-colors">About Us</Link>
              </li>
              <li>
                <Link to="/properties" className="hover:text-ivory-50 transition-colors">Browse Properties</Link>
              </li>
              <li>
                <Link to="/areas" className="hover:text-ivory-50 transition-colors">Areas We Serve</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-ivory-50 transition-colors">Contact & Directions</Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-ivory-50 transition-colors">Privacy Policy</Link>
              </li>
            </ul>
          </div>

          {/* Core Services */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-brass-300 uppercase tracking-wider">
              Property Services
            </h3>
            <ul className="space-y-2 text-sm text-sandstone-300">
              <li>
                <Link to="/services/buy-property" className="hover:text-ivory-50 transition-colors flex items-center justify-between">
                  <span>Buy Property</span>
                  <ArrowUpRight className="w-3 h-3 text-sandstone-400" />
                </Link>
              </li>
              <li>
                <Link to="/services/sell-property" className="hover:text-ivory-50 transition-colors flex items-center justify-between">
                  <span>Sell Property</span>
                  <ArrowUpRight className="w-3 h-3 text-sandstone-400" />
                </Link>
              </li>
              <li>
                <Link to="/services/rental-properties" className="hover:text-ivory-50 transition-colors flex items-center justify-between">
                  <span>Rental Assistance</span>
                  <ArrowUpRight className="w-3 h-3 text-sandstone-400" />
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-ivory-50 transition-colors">
                  Commercial Leasing
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-ivory-50 transition-colors">
                  Plots & Land Advisory
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-ivory-50 transition-colors">
                  Renovation Guidance
                </Link>
              </li>
            </ul>
          </div>

          {/* Office Contact Info */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-brass-300 uppercase tracking-wider">
              Office Details
            </h3>
            <div className="space-y-2.5 text-xs text-sandstone-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-brass-400 shrink-0 mt-0.5" />
                <span>{BUSINESS_CONFIG.contact.address.displayFull}</span>
              </div>
              <div className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-brass-400 shrink-0 mt-0.5" />
                <div className="flex flex-col gap-0.5">
                  <a href={BUSINESS_CONFIG.contact.phoneCallable} className="hover:text-ivory-50">
                    {BUSINESS_CONFIG.contact.displayPhone}
                  </a>
                  <a href={BUSINESS_CONFIG.contact.secondaryPhoneCallable} className="hover:text-ivory-50">
                    {BUSINESS_CONFIG.contact.secondaryDisplayPhone}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-emerald-400 shrink-0" />
                <a
                  href={getWhatsAppUrl("Hello Dhami Real Estate, I would like to enquire about your services.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-300"
                >
                  WhatsApp: {BUSINESS_CONFIG.contact.displayWhatsapp}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-brass-400 shrink-0" />
                <a href={BUSINESS_CONFIG.contact.emailCallable} className="hover:text-ivory-50">
                  {BUSINESS_CONFIG.contact.email}
                </a>
              </div>
              <div className="flex items-start gap-2 pt-1 border-t border-charcoal-700">
                <Clock className="w-4 h-4 text-brass-400 shrink-0 mt-0.5" />
                <div>
                  <p>Mon – Sat: 10:00 AM – 7:30 PM</p>
                  <p className="text-sandstone-400">Sun: 10:30 AM – 5:00 PM (By Appt.)</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Rule & Copyright */}
        <div className="mt-12 pt-6 border-t border-charcoal-800 flex flex-col sm:flex-row items-center justify-between text-xs text-sandstone-400 gap-3">
          <p>© {currentYear} {BUSINESS_CONFIG.name}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link to="/privacy-policy" className="hover:text-ivory-200">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link to="/contact" className="hover:text-ivory-200">
              Office Directions
            </Link>
            <span>•</span>
            <span className="text-sandstone-400">Sector 32, Noida • GSTIN {BUSINESS_CONFIG.compliance.gstin}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
