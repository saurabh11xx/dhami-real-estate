import React from 'react';
import SeoHead from '../components/common/SeoHead';
import { BUSINESS_CONFIG } from '../config/business';
import { getBreadcrumbSchema } from '../config/seo';

export default function PrivacyPolicy() {
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Privacy Policy", url: "/privacy-policy" }
  ];

  return (
    <>
      <SeoHead
        title="Privacy Policy | Dhami Real Estate & Construction"
        description="Privacy policy and client data handling commitments for Dhami Real Estate & Construction."
        canonical="https://dhamirealestate.com/privacy-policy"
        schema={getBreadcrumbSchema(breadcrumbs)}
      />

      <section className="bg-charcoal-900 text-ivory-100 py-12 sm:py-16 border-b border-charcoal-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-ivory-50">
            Privacy Policy
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-sandstone-300 font-sans">
            Last Updated: October 2026 • {BUSINESS_CONFIG.name}
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-ivory-100 border-b border-sandstone-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-sandstone-300 rounded-md p-6 sm:p-10 shadow-subtle space-y-6 text-xs sm:text-sm text-charcoal-700 leading-relaxed font-sans">
            <div>
              <h2 className="font-serif text-lg font-bold text-charcoal-900 mb-2">
                1. Our Commitment to Your Privacy
              </h2>
              <p>
                {BUSINESS_CONFIG.name} (“we”, “our”, or “us”) respects the personal information and privacy of our website visitors and clients. This Privacy Policy outlines the simple, transparent manner in which we gather, use, and safeguard the information you provide when using our website and contacting our property advisory team.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-lg font-bold text-charcoal-900 mb-2">
                2. Information We Collect
              </h2>
              <p className="mb-2">
                We only collect personal information that you intentionally provide to us through our contact forms, direct phone calls, or WhatsApp conversations. This may include:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-charcoal-600">
                <li>Your full name</li>
                <li>Your contact phone number / WhatsApp number</li>
                <li>Your email address (if provided)</li>
                <li>Your property interest (buying, selling, renting) and preferred localities in Noida / NCR</li>
              </ul>
            </div>

            <div>
              <h2 className="font-serif text-lg font-bold text-charcoal-900 mb-2">
                3. How Your Information Is Used
              </h2>
              <p>
                Your contact details are used strictly by our internal Noida property consultancy team for the following legitimate business purposes:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-charcoal-600 mt-2">
                <li>Responding to your specific property inquiries and scheduling site visits.</li>
                <li>Sharing verified listings and sector valuation information matching your criteria.</li>
                <li>Facilitating transaction documentation and owner/tenant communications.</li>
              </ul>
            </div>

            <div>
              <h2 className="font-serif text-lg font-bold text-charcoal-900 mb-2">
                4. Zero Third-Party Selling or Telemarketing
              </h2>
              <p>
                We do not sell, rent, lease, or distribute your personal contact information to third-party telemarketers, commercial data brokers, or external advertising networks. You will never receive automated marketing robocalls originating from our firm.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-lg font-bold text-charcoal-900 mb-2">
                5. Website Analytics & Cookies
              </h2>
              <p>
                Our website may utilize lightweight, privacy-focused traffic analytics to monitor aggregate visitor statistics (such as page views and browser types). These analytics do not capture personally identifiable data.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-lg font-bold text-charcoal-900 mb-2">
                6. Contact for Privacy Inquiries
              </h2>
              <p>
                If you have questions regarding this Privacy Policy or wish to have your contact details updated or removed from our private client register, please reach out to our office:
              </p>
              <div className="mt-3 p-4 bg-sandstone-50 rounded border border-sandstone-200">
                <p className="font-bold text-charcoal-900">{BUSINESS_CONFIG.name}</p>
                <p className="text-charcoal-700 text-xs font-medium">{BUSINESS_CONFIG.leadership.name} ({BUSINESS_CONFIG.leadership.role}) • GSTIN: {BUSINESS_CONFIG.compliance.gstin}</p>
                <p className="text-charcoal-600">{BUSINESS_CONFIG.contact.address.displayFull}</p>
                <p className="text-charcoal-600">Email: {BUSINESS_CONFIG.contact.email}</p>
                <p className="text-charcoal-600">Phone: {BUSINESS_CONFIG.contact.displayPhone} / {BUSINESS_CONFIG.contact.secondaryDisplayPhone}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
