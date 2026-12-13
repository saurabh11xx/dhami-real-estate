import React from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/common/SeoHead';
import { Compass, Home, Search, ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <>
      <SeoHead
        title="Page Not Found (404) | Dhami Real Estate & Construction"
        description="The page you are looking for does not exist or may have been moved."
      />

      <div className="py-20 sm:py-28 bg-ivory-100 min-h-[65vh] flex items-center justify-center">
        <div className="max-w-lg mx-auto text-center px-4 space-y-6">
          <div className="w-16 h-16 rounded-full bg-sandstone-200 text-forest-800 flex items-center justify-center mx-auto">
            <Compass className="w-8 h-8 text-forest-700" />
          </div>

          <div>
            <span className="text-xs font-bold text-brass-500 uppercase tracking-widest block mb-1">
              Error 404
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal-900">
              Page Not Found
            </h1>
            <p className="mt-3 text-xs sm:text-sm text-charcoal-600 leading-relaxed font-sans">
              The address you requested does not correspond to an active page on Dhami Real Estate & Construction. It may have been moved or updated.
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/"
              className="btn-primary w-full sm:w-auto !py-2.5 !px-5 text-xs font-semibold inline-flex items-center justify-center gap-1.5"
            >
              <Home className="w-4 h-4" />
              <span>Return to Homepage</span>
            </Link>

            <Link
              to="/properties"
              className="btn-secondary w-full sm:w-auto !py-2.5 !px-5 text-xs font-semibold inline-flex items-center justify-center gap-1.5"
            >
              <Search className="w-4 h-4" />
              <span>Explore Properties</span>
            </Link>
          </div>

          <div className="pt-6 border-t border-sandstone-200 text-xs text-charcoal-500">
            Need immediate assistance? Call our office at{' '}
            <Link to="/contact" className="text-forest-700 font-semibold hover:underline">
              Contact & Office Info
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
