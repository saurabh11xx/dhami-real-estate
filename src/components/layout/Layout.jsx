import React from 'react';
import Header from './Header';
import Footer from './Footer';
import { Phone, MessageSquare } from 'lucide-react';
import { BUSINESS_CONFIG, getWhatsAppUrl } from '../../config/business';

export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-ivory-100 text-charcoal-800">
      <Header />
      
      {/* Main Content Area */}
      <main className="flex-1 pb-16 md:pb-0">
        {children}
      </main>

      <Footer />

      {/* Floating Desktop WhatsApp Button */}
      <a
        href={getWhatsAppUrl("Hello Dhami Real Estate & Construction, I am visiting your website and have an enquiry.")}
        target="_blank"
        rel="noopener noreferrer"
        className="hidden md:flex fixed bottom-6 right-6 z-30 items-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-3 rounded-full shadow-lg transition-transform hover:scale-105 group focus:outline-none"
        aria-label="Chat on WhatsApp with Dhami Real Estate"
      >
        <MessageSquare className="w-5 h-5 fill-current" />
        <span className="text-xs font-semibold tracking-wide">WhatsApp Us</span>
      </a>

      {/* Mobile Sticky Quick Action Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-sandstone-200 px-3 py-2.5 shadow-lg flex items-center gap-2">
        <a
          href={BUSINESS_CONFIG.contact.phoneCallable}
          className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-3 bg-charcoal-800 hover:bg-charcoal-700 text-white text-xs font-semibold rounded-md shadow-xs transition-colors"
          aria-label="Call Dhami Real Estate"
        >
          <Phone className="w-4 h-4 text-brass-300" />
          <span>Call Now</span>
        </a>

        <a
          href={getWhatsAppUrl("Hello Dhami Real Estate, I am looking for property assistance in Noida / Delhi NCR.")}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-md shadow-xs transition-colors"
          aria-label="Message Dhami Real Estate on WhatsApp"
        >
          <MessageSquare className="w-4 h-4 fill-current" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
