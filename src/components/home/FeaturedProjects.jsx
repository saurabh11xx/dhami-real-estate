import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, MapPin, CheckCircle2, MessageSquare, ArrowRight } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import { SIGNATURE_PROJECTS } from '../../data/projects';
import { getWhatsAppUrl } from '../../config/business';

export default function FeaturedProjects() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white border-b border-sandstone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeader
            badge="Core Project Specialisation"
            title="Flagship Developments We Primarily Deal In"
            subtitle="Dedicated on-ground advisory, resale, fresh options, and rental assistance for Central Noida's premier residential landmarks."
            className="!mb-0"
          />

          <Link
            to="/properties"
            className="btn-secondary !py-2.5 !px-4 text-xs font-semibold inline-flex items-center gap-1.5 self-start md:self-auto shrink-0"
          >
            <span>Explore All Listings</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {SIGNATURE_PROJECTS.map((proj) => (
            <article
              key={proj.id}
              className="dhami-card rounded-md overflow-hidden flex flex-col justify-between bg-ivory-50/40"
            >
              <div>
                {/* Project Visual Banner */}
                <div className="relative aspect-[16/9] bg-charcoal-900 overflow-hidden">
                  <img
                    src={proj.image}
                    alt={`${proj.name} in ${proj.sector}, Noida`}
                    loading="lazy"
                    className="w-full h-full object-cover object-center opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-charcoal-900/35 to-transparent" />

                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 flex-wrap">
                    <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider bg-forest-700 text-ivory-50 rounded shadow-xs">
                      {proj.badge}
                    </span>
                    <span className="px-2.5 py-1 text-[10px] font-semibold bg-white/95 text-charcoal-900 rounded shadow-xs">
                      {proj.sector}, Noida
                    </span>
                  </div>

                  <div className="absolute bottom-3.5 left-4 right-4 text-white">
                    <p className="text-[11px] font-semibold text-brass-300 uppercase tracking-wider">
                      {proj.developer}
                    </p>
                    <h3 className="font-serif text-2xl font-bold text-ivory-50 leading-tight">
                      {proj.name}
                    </h3>
                  </div>
                </div>

                {/* Body */}
                <div className="p-6 space-y-4">
                  <div className="flex items-start gap-2 text-xs text-forest-800 font-medium">
                    <MapPin className="w-4 h-4 text-brass-500 shrink-0 mt-0.5" />
                    <span>{proj.location}</span>
                  </div>

                  <p className="text-xs sm:text-sm text-charcoal-700 leading-relaxed">
                    {proj.summary}
                  </p>

                  {/* Configs & Status */}
                  <div className="p-3.5 bg-white border border-sandstone-200 rounded text-xs space-y-1.5">
                    <div className="flex items-center gap-2 text-charcoal-900 font-semibold">
                      <Building2 className="w-3.5 h-3.5 text-forest-700 shrink-0" />
                      <span>Configurations: {proj.configurations}</span>
                    </div>
                    <p className="text-[11px] text-charcoal-500 pl-5">
                      {proj.status} • {proj.promoterInfo}
                    </p>
                  </div>

                  {/* Highlights */}
                  <ul className="space-y-2 text-xs text-charcoal-700 pt-1">
                    {proj.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-forest-700 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Actions */}
              <div className="px-6 pb-6 pt-2 flex flex-col sm:flex-row gap-2.5">
                <a
                  href={getWhatsAppUrl(`Hello Birender ji / Dhami Real Estate, I am interested in buying, selling or renting in ${proj.name} (${proj.sector}, Noida). Please share current options.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 btn-accent !py-2.5 text-xs font-semibold justify-center"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Enquire for {proj.name}</span>
                </a>
                <Link
                  to={`/properties?locality=${encodeURIComponent(proj.sector)}`}
                  className="flex-1 btn-secondary !py-2.5 text-xs font-semibold justify-center"
                >
                  <span>View {proj.sector} Options</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
