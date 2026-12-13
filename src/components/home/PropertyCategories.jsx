import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';

const CATEGORIES = [
  {
    title: "Apartments & Flats",
    subtitle: "Wave Amore (Sec 32), Godrej Woods (Sec 43), Sectors 150, 78 & 137",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80",
    link: "/properties?category=apartment",
    tag: "High Rises"
  },
  {
    title: "Independent Builder Floors",
    subtitle: "Private, low-rise living in Central Noida Sectors 50, 51, 40 & 41",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    link: "/properties?category=builder-floor",
    tag: "Low Density"
  },
  {
    title: "Independent Houses & Villas",
    subtitle: "Expansive private residences and gated villa townships in Greater Noida",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
    link: "/properties?category=independent-house",
    tag: "Exclusive"
  },
  {
    title: "Residential Plots & Land",
    subtitle: "Authority demarcated freehold sector plots ready for custom construction",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80",
    link: "/properties?category=plot",
    tag: "Freehold"
  },
  {
    title: "Commercial & Office Spaces",
    subtitle: "Grade-A IT parks, furnished corporate offices & retail shops in Sector 62 & 142",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
    link: "/properties?category=commercial",
    tag: "Business"
  },
  {
    title: "Rental Properties",
    subtitle: "Verified family apartments and corporate homes ready for immediate occupancy",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
    link: "/properties?purpose=rent",
    tag: "Immediate"
  }
];

export default function PropertyCategories() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-ivory-100 border-b border-sandstone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Property Discovery"
          title="Explore by Property Category"
          subtitle="Explore available categories across Noida, Greater Noida and Delhi NCR tailored to your lifestyle or investment goals."
          centered
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.map((cat, idx) => (
            <Link
              key={idx}
              to={cat.link}
              className="group relative rounded-md overflow-hidden aspect-[4/3] bg-charcoal-900 border border-sandstone-200 shadow-sm focus:outline-none"
            >
              {/* Background Photographic Image with Zoom */}
              <img
                src={cat.image}
                alt={cat.title}
                loading="lazy"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out opacity-85"
              />

              {/* Gradient Scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-charcoal-900/40 to-transparent" />

              {/* Tag Badge */}
              <div className="absolute top-3.5 left-3.5">
                <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider bg-white/90 backdrop-blur-xs text-charcoal-900 rounded shadow-xs">
                  {cat.tag}
                </span>
              </div>

              {/* Category Info Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-5 text-white flex items-end justify-between">
                <div>
                  <h3 className="font-serif text-lg sm:text-xl font-bold tracking-tight text-ivory-100 group-hover:text-brass-300 transition-colors">
                    {cat.title}
                  </h3>
                  <p className="mt-1 text-xs text-sandstone-300 font-sans line-clamp-1 max-w-xs">
                    {cat.subtitle}
                  </p>
                </div>

                <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-xs flex items-center justify-center text-ivory-100 group-hover:bg-forest-700 transition-colors shrink-0 ml-2">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
