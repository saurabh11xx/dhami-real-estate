import React, { useState } from 'react';
import { Send, MessageSquare, AlertCircle, CheckCircle, Phone } from 'lucide-react';
import { BUSINESS_CONFIG, getWhatsAppUrl } from '../../config/business';

export default function ContactForm({ defaultIntent = "Buy", defaultLocation = "Noida" }) {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    interest: defaultIntent,
    preferredLocation: defaultLocation,
    message: '',
    botField: '', // Honeypot spam prevention
  });

  const [errors, setErrors] = useState({});
  const [submittedMessage, setSubmittedMessage] = useState(null);

  const validate = () => {
    const errs = {};
    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      errs.fullName = 'Please enter your full name.';
    }

    const cleanPhone = formData.phone.replace(/[\s-]/g, '');
    if (!cleanPhone || cleanPhone.length < 10) {
      errs.phone = 'Please provide a valid 10-digit phone number.';
    }

    if (formData.botField) {
      errs.botField = 'Bot submission detected.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    // Build transparent formatted message for direct WhatsApp dispatch
    const structuredMsg = `*New Website Enquiry - Dhami Real Estate*\n` +
      `• *Name:* ${formData.fullName.trim()}\n` +
      `• *Phone:* ${formData.phone.trim()}\n` +
      `• *Interest:* ${formData.interest}\n` +
      `• *Preferred Location:* ${formData.preferredLocation.trim() || 'Noida / NCR'}\n` +
      (formData.message.trim() ? `• *Message:* ${formData.message.trim()}\n` : '') +
      `• *Source:* Dhami Real Estate Website`;

    const waLink = getWhatsAppUrl(structuredMsg);

    // Save prepared state
    setSubmittedMessage({
      link: waLink,
      name: formData.fullName.trim(),
      phone: formData.phone.trim(),
      interest: formData.interest,
    });

    // Automatically trigger WhatsApp in new tab
    if (typeof window !== 'undefined') {
      window.open(waLink, '_blank', 'noopener,noreferrer');
    }
  };

  const handleReset = () => {
    setSubmittedMessage(null);
    setFormData({
      fullName: '',
      phone: '',
      interest: 'Buy',
      preferredLocation: 'Noida',
      message: '',
      botField: '',
    });
    setErrors({});
  };

  return (
    <div className="bg-white border border-sandstone-200 rounded-md p-6 sm:p-8 shadow-card">
      <div className="mb-6">
        <h3 className="font-serif text-xl sm:text-2xl font-semibold text-charcoal-900">
          Request a Consultation
        </h3>
        <p className="mt-1 text-xs sm:text-sm text-charcoal-600">
          Direct communication with our local consultancy team. No automated marketing robocalls.
        </p>
      </div>

      {submittedMessage ? (
        <div className="p-6 bg-forest-50 border border-forest-200 rounded-md space-y-4">
          <div className="flex items-start gap-3">
            <CheckCircle className="w-6 h-6 text-forest-700 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-serif text-lg font-bold text-forest-900">
                Enquiry Ready for Direct Dispatch
              </h4>
              <p className="text-xs sm:text-sm text-forest-800 mt-1 leading-relaxed">
                Thank you, <strong>{submittedMessage.name}</strong>. Because we do not rely on third-party marketing databases or automated queues, your enquiry has been packaged for immediate review on our official WhatsApp line.
              </p>
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <a
              href={submittedMessage.link}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-accent text-xs font-semibold !py-2.5 inline-flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Open on WhatsApp Now</span>
            </a>
            <a
              href={BUSINESS_CONFIG.contact.phoneCallable}
              className="btn-secondary text-xs font-semibold !py-2.5 inline-flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4" />
              <span>Or Call {BUSINESS_CONFIG.contact.displayPhone}</span>
            </a>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={handleReset}
              className="text-xs text-charcoal-500 hover:text-charcoal-800 underline"
            >
              Submit another enquiry
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {/* Honeypot field (hidden from genuine users) */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="botField">Leave this field blank</label>
            <input
              type="text"
              id="botField"
              name="botField"
              value={formData.botField}
              onChange={(e) => setFormData({ ...formData, botField: e.target.value })}
              tabIndex="-1"
              autoComplete="off"
            />
          </div>

          {/* Full Name */}
          <div>
            <label htmlFor="fullName" className="block text-xs font-semibold text-charcoal-800 uppercase tracking-wider mb-1.5">
              Full Name <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              required
              placeholder="e.g. Rajesh Sharma"
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              className={`w-full px-3.5 py-2.5 bg-ivory-50 border rounded text-sm text-charcoal-900 placeholder-charcoal-400 focus:bg-white transition-colors ${
                errors.fullName ? 'border-red-500 ring-1 ring-red-500' : 'border-sandstone-300'
              }`}
              aria-invalid={errors.fullName ? 'true' : 'false'}
              aria-describedby={errors.fullName ? 'fullName-error' : undefined}
            />
            {errors.fullName && (
              <p id="fullName-error" className="mt-1 text-xs text-red-600 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>{errors.fullName}</span>
              </p>
            )}
          </div>

          {/* Phone Number */}
          <div>
            <label htmlFor="phone" className="block text-xs font-semibold text-charcoal-800 uppercase tracking-wider mb-1.5">
              Phone Number <span className="text-red-600">*</span>
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              required
              placeholder="e.g. +91 98765 43210"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className={`w-full px-3.5 py-2.5 bg-ivory-50 border rounded text-sm text-charcoal-900 placeholder-charcoal-400 focus:bg-white transition-colors ${
                errors.phone ? 'border-red-500 ring-1 ring-red-500' : 'border-sandstone-300'
              }`}
              aria-invalid={errors.phone ? 'true' : 'false'}
              aria-describedby={errors.phone ? 'phone-error' : undefined}
            />
            {errors.phone && (
              <p id="phone-error" className="mt-1 text-xs text-red-600 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>{errors.phone}</span>
              </p>
            )}
          </div>

          {/* Interest & Preferred Location in 2 Columns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="interest" className="block text-xs font-semibold text-charcoal-800 uppercase tracking-wider mb-1.5">
                Interested In
              </label>
              <select
                id="interest"
                name="interest"
                value={formData.interest}
                onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-ivory-50 border border-sandstone-300 rounded text-sm text-charcoal-900 focus:bg-white transition-colors"
              >
                <option value="Buy">Buy Property</option>
                <option value="Sell">Sell Property</option>
                <option value="Rent">Rent Property / Tenancy</option>
                <option value="Commercial">Commercial / Office</option>
                <option value="Plot">Plots & Land</option>
                <option value="Renovation">Renovation Advisory</option>
              </select>
            </div>

            <div>
              <label htmlFor="preferredLocation" className="block text-xs font-semibold text-charcoal-800 uppercase tracking-wider mb-1.5">
                Preferred Locality
              </label>
              <input
                type="text"
                id="preferredLocation"
                name="preferredLocation"
                placeholder="e.g. Wave Amore (Sec 32), Godrej Woods (Sec 43)"
                value={formData.preferredLocation}
                onChange={(e) => setFormData({ ...formData, preferredLocation: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-ivory-50 border border-sandstone-300 rounded text-sm text-charcoal-900 placeholder-charcoal-400 focus:bg-white transition-colors"
              />
            </div>
          </div>

          {/* Message / Requirements */}
          <div>
            <label htmlFor="message" className="block text-xs font-semibold text-charcoal-800 uppercase tracking-wider mb-1.5">
              Brief Requirement Details (Optional)
            </label>
            <textarea
              id="message"
              name="message"
              rows={3}
              placeholder="e.g. Looking for a 3 BHK ready-to-move apartment with park view, budget around ₹1.5 - ₹1.8 Cr."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-ivory-50 border border-sandstone-300 rounded text-sm text-charcoal-900 placeholder-charcoal-400 focus:bg-white transition-colors"
            />
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full btn-primary !py-3 text-sm font-semibold tracking-wide flex items-center justify-center gap-2 shadow-sm"
            >
              <Send className="w-4 h-4" />
              <span>Connect with Our Consultant</span>
            </button>
            <p className="mt-2 text-[11px] text-center text-charcoal-500">
              Your contact details are strictly kept private for property consultation only.
            </p>
          </div>
        </form>
      )}
    </div>
  );
}
