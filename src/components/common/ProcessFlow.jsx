import React from 'react';
import { MessageSquare, ClipboardCheck, Compass, Eye, CheckCircle2 } from 'lucide-react';

const STEPS = [
  {
    step: "01",
    title: "Enquire",
    desc: "Reach out via WhatsApp, phone, or website with your property goals.",
    icon: MessageSquare,
  },
  {
    step: "02",
    title: "Discuss Requirements",
    desc: "We understand your exact sector preference, budget bracket, and timeline.",
    icon: ClipboardCheck,
  },
  {
    step: "03",
    title: "Explore Properties",
    desc: "Receive curated, realistic options matching your family or commercial criteria.",
    icon: Compass,
  },
  {
    step: "04",
    title: "Arrange a Visit",
    desc: "Accompanied physical walkthrough of shortlisted properties and neighborhoods.",
    icon: Eye,
  },
  {
    step: "05",
    title: "Next Steps",
    desc: "Transparent price negotiation, documentation guidance, and smooth closing.",
    icon: CheckCircle2,
  },
];

export default function ProcessFlow() {
  return (
    <div className="relative">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 relative z-10">
        {STEPS.map((s, idx) => {
          const Icon = s.icon;
          return (
            <div
              key={s.step}
              className="dhami-card rounded-md p-5 flex flex-col justify-between relative group hover:border-forest-600 transition-all"
            >
              <div>
                {/* Step Number & Icon */}
                <div className="flex items-center justify-between mb-4">
                  <span className="font-serif text-2xl font-bold text-sandstone-400 group-hover:text-forest-700 transition-colors">
                    {s.step}
                  </span>
                  <div className="w-10 h-10 rounded-full bg-sandstone-100 group-hover:bg-forest-50 text-forest-700 flex items-center justify-center transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                <h3 className="font-serif text-base font-semibold text-charcoal-900 mb-2">
                  {s.title}
                </h3>

                <p className="text-xs text-charcoal-600 leading-relaxed font-sans">
                  {s.desc}
                </p>
              </div>

              {/* Step indicator arrow for desktop */}
              {idx < STEPS.length - 1 && (
                <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-20 pointer-events-none text-sandstone-300">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4 2L8 6L4 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
