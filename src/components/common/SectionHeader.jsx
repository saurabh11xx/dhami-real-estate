import React from 'react';

export default function SectionHeader({
  badge,
  title,
  subtitle,
  centered = false,
  className = ""
}) {
  return (
    <div className={`mb-10 lg:mb-14 ${centered ? 'text-center mx-auto max-w-3xl' : 'max-w-2xl'} ${className}`}>
      {badge && (
        <div className={`inline-flex items-center gap-2 mb-3.5 ${centered ? 'justify-center' : ''}`}>
          <span className="w-1.5 h-1.5 rounded-full bg-brass-400"></span>
          <span className="text-[11px] font-bold tracking-[0.15em] text-forest-700 uppercase">
            {badge}
          </span>
          <span className="w-6 h-px bg-sandstone-300"></span>
        </div>
      )}
      
      {title && (
        <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-charcoal-900 leading-snug">
          {title}
        </h2>
      )}

      {subtitle && (
        <p className="mt-3.5 text-sm sm:text-base text-charcoal-600 leading-relaxed font-sans">
          {subtitle}
        </p>
      )}
    </div>
  );
}
