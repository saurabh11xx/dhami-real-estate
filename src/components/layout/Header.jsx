import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Phone, MessageSquare, Menu, X, ChevronDown, MapPin, Clock } from 'lucide-react';
import { BUSINESS_CONFIG, getWhatsAppUrl } from '../../config/business';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Close mobile drawer on route transition
  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors py-1 relative ${
      isActive
        ? 'text-forest-700 font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-forest-700'
        : 'text-charcoal-700 hover:text-forest-700'
    }`;

  const mobileNavLinkClass = ({ isActive }) =>
    `block py-3 px-4 text-base font-medium rounded-md transition-colors ${
      isActive
        ? 'bg-forest-50 text-forest-800 font-semibold'
        : 'text-charcoal-800 hover:bg-sandstone-100'
    }`;

  return (
    <>
      {/* Top Utility Micro-Bar */}
      <div className="bg-charcoal-800 text-ivory-200 text-xs py-2 px-4 border-b border-charcoal-700 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5 text-sandstone-300">
              <MapPin className="w-3.5 h-3.5 text-brass-400" />
              <span>Office: {BUSINESS_CONFIG.contact.address.locality}, {BUSINESS_CONFIG.contact.address.city}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-sandstone-300">
              <Clock className="w-3.5 h-3.5 text-brass-400" />
              <span>Mon – Sat: 10:00 AM – 7:30 PM</span>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={BUSINESS_CONFIG.contact.phoneCallable}
              className="inline-flex items-center gap-1.5 hover:text-ivory-50 transition-colors"
              title="Call Primary Number"
            >
              <Phone className="w-3.5 h-3.5 text-brass-400" />
              <span>{BUSINESS_CONFIG.contact.displayPhone}</span>
            </a>
            <span className="text-charcoal-600">/</span>
            <a
              href={BUSINESS_CONFIG.contact.secondaryPhoneCallable}
              className="hover:text-ivory-50 transition-colors"
              title="Call Alternate Number"
            >
              {BUSINESS_CONFIG.contact.secondaryDisplayPhone}
            </a>
            <span className="text-charcoal-600">|</span>
            <a
              href={getWhatsAppUrl("Hello Dhami Real Estate, I would like to enquire about your property advisory services.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-medium transition-colors"
              title="WhatsApp Dhami Real Estate"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp Direct</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-200 ${
          scrolled
            ? 'bg-ivory-100/95 backdrop-blur-md shadow-sm border-b border-sandstone-200 py-3.5'
            : 'bg-ivory-100 border-b border-sandstone-200/80 py-4.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo & Wordmark */}
            <Link
              to="/"
              className="flex items-center gap-3 group focus:outline-none"
              aria-label="Dhami Real Estate & Construction - Home"
            >
              {/* Architectural Monogram Emblem */}
              <div className="w-10 h-10 rounded bg-forest-700 flex items-center justify-center text-ivory-100 font-serif font-bold text-xl shadow-xs group-hover:bg-forest-800 transition-colors">
                <span className="tracking-tight text-brass-300">D</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-lg sm:text-xl font-bold tracking-tight text-charcoal-900 leading-tight">
                  DHAMI
                </span>
                <span className="text-[10px] sm:text-xs font-semibold tracking-widest text-forest-700 uppercase">
                  Real Estate & Construction
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-8" aria-label="Main Navigation">
              <NavLink to="/" className={navLinkClass} end>
                Home
              </NavLink>
              <NavLink to="/about" className={navLinkClass}>
                About Us
              </NavLink>
              <NavLink to="/properties" className={navLinkClass}>
                Properties
              </NavLink>

              {/* Services Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setServicesDropdownOpen(true)}
                onMouseLeave={() => setServicesDropdownOpen(false)}
              >
                <NavLink
                  to="/services"
                  className={({ isActive }) =>
                    `inline-flex items-center gap-1 text-sm font-medium transition-colors py-1 ${
                      isActive || location.pathname.startsWith('/services')
                        ? 'text-forest-700 font-semibold'
                        : 'text-charcoal-700 hover:text-forest-700'
                    }`
                  }
                >
                  <span>Services</span>
                  <ChevronDown className="w-3.5 h-3.5 text-charcoal-500" />
                </NavLink>

                {servicesDropdownOpen && (
                  <div className="absolute top-full -left-4 w-64 pt-2 z-50">
                    <div className="bg-white rounded-md shadow-lg border border-sandstone-200 py-2">
                      <Link
                        to="/services/buy-property"
                        className="block px-4 py-2 text-sm text-charcoal-800 hover:bg-forest-50 hover:text-forest-800"
                      >
                        <div className="font-medium">Buy Property</div>
                        <div className="text-xs text-charcoal-500">Apartments, floors & villas</div>
                      </Link>
                      <Link
                        to="/services/sell-property"
                        className="block px-4 py-2 text-sm text-charcoal-800 hover:bg-forest-50 hover:text-forest-800"
                      >
                        <div className="font-medium">Sell Property</div>
                        <div className="text-xs text-charcoal-500">Realistic pricing & genuine buyers</div>
                      </Link>
                      <Link
                        to="/services/rental-properties"
                        className="block px-4 py-2 text-sm text-charcoal-800 hover:bg-forest-50 hover:text-forest-800"
                      >
                        <div className="font-medium">Rental Advisory</div>
                        <div className="text-xs text-charcoal-500">Tenants & landlord services</div>
                      </Link>
                      <div className="border-t border-sandstone-200 my-1"></div>
                      <Link
                        to="/services"
                        className="block px-4 py-2 text-xs font-semibold text-forest-700 hover:underline"
                      >
                        View All Services →
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              <NavLink to="/areas" className={navLinkClass}>
                Areas We Serve
              </NavLink>
              <NavLink to="/contact" className={navLinkClass}>
                Contact
              </NavLink>
            </nav>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href={BUSINESS_CONFIG.contact.phoneCallable}
                className="btn-secondary !py-2 !px-3.5 text-xs inline-flex items-center gap-1.5"
                title={`Call ${BUSINESS_CONFIG.contact.displayPhone}`}
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Us</span>
              </a>
              <Link
                to="/contact"
                className="btn-primary !py-2 !px-4 text-xs font-semibold"
              >
                Get in Touch
              </Link>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex lg:hidden items-center gap-2">
              <a
                href={BUSINESS_CONFIG.contact.phoneCallable}
                className="p-2 text-forest-700 bg-sandstone-100 rounded-md hover:bg-sandstone-200 transition-colors"
                aria-label="Call Dhami Real Estate"
              >
                <Phone className="w-5 h-5" />
              </a>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-md text-charcoal-800 hover:bg-sandstone-200 focus:outline-none"
                aria-expanded={mobileMenuOpen}
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-sandstone-200 bg-ivory-100 px-4 pt-3 pb-6 shadow-xl transition-all">
            <div className="space-y-1">
              <NavLink to="/" className={mobileNavLinkClass} end>
                Home
              </NavLink>
              <NavLink to="/about" className={mobileNavLinkClass}>
                About Us
              </NavLink>
              <NavLink to="/properties" className={mobileNavLinkClass}>
                Properties
              </NavLink>

              <div className="py-2 px-3 border-l-2 border-forest-600 pl-4 my-1 space-y-1 bg-white/60 rounded">
                <span className="text-xs font-bold text-forest-800 uppercase tracking-wider block mb-1">
                  Services
                </span>
                <Link
                  to="/services"
                  className="block py-1.5 text-sm font-medium text-charcoal-800 hover:text-forest-700"
                >
                  All Services Overview
                </Link>
                <Link
                  to="/services/buy-property"
                  className="block py-1.5 text-sm text-charcoal-700 hover:text-forest-700"
                >
                  • Buy Property
                </Link>
                <Link
                  to="/services/sell-property"
                  className="block py-1.5 text-sm text-charcoal-700 hover:text-forest-700"
                >
                  • Sell Property
                </Link>
                <Link
                  to="/services/rental-properties"
                  className="block py-1.5 text-sm text-charcoal-700 hover:text-forest-700"
                >
                  • Rental Assistance
                </Link>
              </div>

              <NavLink to="/areas" className={mobileNavLinkClass}>
                Areas We Serve
              </NavLink>
              <NavLink to="/contact" className={mobileNavLinkClass}>
                Contact & Office Details
              </NavLink>
            </div>

            <div className="mt-5 pt-4 border-t border-sandstone-200 flex flex-col gap-2.5">
              <a
                href={BUSINESS_CONFIG.contact.phoneCallable}
                className="btn-secondary w-full justify-center !py-2.5"
              >
                <Phone className="w-4 h-4" />
                <span>Call {BUSINESS_CONFIG.contact.displayPhone}</span>
              </a>
              <a
                href={BUSINESS_CONFIG.contact.secondaryPhoneCallable}
                className="btn-secondary w-full justify-center !py-2.5"
              >
                <Phone className="w-4 h-4" />
                <span>Call {BUSINESS_CONFIG.contact.secondaryDisplayPhone}</span>
              </a>
              <a
                href={getWhatsAppUrl("Hello Dhami Real Estate, I visited your website and would like to enquire.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent w-full justify-center !py-2.5"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Consultation</span>
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
