import React from 'react';
import SectionHeader from '../common/SectionHeader';
import ProcessFlow from '../common/ProcessFlow';
import { Compass, Users, FileText, CheckCircle2 } from 'lucide-react';

const TRUST_POINTS = [
  {
    icon: Compass,
    title: "Deep Micro-Market Familiarity",
    desc: "We understand individual sector dynamics in Noida—from authority transfer charges to real transaction values, avoiding builder hype.",
  },
  {
    icon: Users,
    title: "Personal, One-on-One Attention",
    desc: "You deal directly with dedicated property advisors rather than call-center agents or automated lead-generation bots.",
  },
  {
    icon: FileText,
    title: "Transparent Paperwork Guidance",
    desc: "We assist you with checklist verification, authority NOC requirements, and step-by-step registry guidance.",
  },
  {
    icon: CheckCircle2,
    title: "Accompanied Physical Visits",
    desc: "We accompany you on every site inspection, evaluating sunlight, ventilation, construction finish, and neighborhood amenities.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white border-b border-sandstone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Our Consultation Ethos"
          title="Why Clients Choose Dhami Real Estate"
          subtitle="Real estate guidance grounded in authentic local knowledge, personal accountability, and honest communication."
          centered
        />

        {/* 4 Trust Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 lg:mb-20">
          {TRUST_POINTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-6 bg-ivory-50 border border-sandstone-200 rounded-md hover:border-forest-600 transition-colors"
              >
                <div className="w-10 h-10 rounded bg-forest-100 text-forest-800 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-base font-bold text-charcoal-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-xs text-charcoal-600 leading-relaxed font-sans">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* 5-Step Advisory Roadmap */}
        <div className="mt-8 pt-10 border-t border-sandstone-200">
          <div className="max-w-xl mx-auto text-center mb-10">
            <span className="text-[11px] font-bold text-forest-700 uppercase tracking-widest block mb-1">
              Structured Roadmap
            </span>
            <h3 className="font-serif text-2xl font-bold text-charcoal-900">
              How We Work With You
            </h3>
            <p className="text-xs text-charcoal-600 mt-1">
              From your initial inquiry to final property handover, our step-by-step advisory process keeps you informed.
            </p>
          </div>

          <ProcessFlow />
        </div>
      </div>
    </section>
  );
}
