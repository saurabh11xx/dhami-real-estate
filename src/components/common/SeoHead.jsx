import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { DEFAULT_SEO, ROUTE_SEO, getLocalBusinessSchema } from '../../config/seo';
import { BUSINESS_CONFIG } from '../../config/business';

/**
 * SeoHead updates document title, meta description, canonical, and injects Schema.org JSON-LD
 * Works both on initial page render and client-side route transitions.
 */
export default function SeoHead({
  title,
  description,
  canonical,
  schema,
  ogImage,
  keywords,
  breadcrumbs
}) {
  const location = useLocation();
  const path = location.pathname;
  const routeDefaults = ROUTE_SEO[path] || {};

  const finalTitle = title || routeDefaults.title || DEFAULT_SEO.defaultTitle;
  const finalDescription = description || routeDefaults.description || DEFAULT_SEO.defaultDescription;
  const finalCanonical = canonical || routeDefaults.canonical || `${BUSINESS_CONFIG.domain}${path}`;
  const finalOgImage = ogImage || DEFAULT_SEO.ogImage;
  const finalKeywords = keywords || routeDefaults.keywords || "";

  useEffect(() => {
    // 1. Update Document Title
    document.title = finalTitle;

    // 2. Helper to set or update meta tag
    const setMeta = (attr, key, content) => {
      let element = document.querySelector(`meta[${attr}="${key}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attr, key);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    setMeta('name', 'description', finalDescription);
    if (finalKeywords) {
      setMeta('name', 'keywords', finalKeywords);
    }
    setMeta('property', 'og:title', finalTitle);
    setMeta('property', 'og:description', finalDescription);
    setMeta('property', 'og:url', finalCanonical);
    setMeta('property', 'og:image', finalOgImage);
    setMeta('name', 'twitter:title', finalTitle);
    setMeta('name', 'twitter:description', finalDescription);
    setMeta('name', 'twitter:image', finalOgImage);

    // 3. Update Canonical link
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', finalCanonical);

    // 4. Inject JSON-LD Schema
    const schemasToInject = [
      getLocalBusinessSchema(),
      ...(schema ? (Array.isArray(schema) ? schema : [schema]) : [])
    ];

    let scriptElement = document.getElementById('dhami-json-ld');
    if (!scriptElement) {
      scriptElement = document.createElement('script');
      scriptElement.id = 'dhami-json-ld';
      scriptElement.type = 'application/ld+json';
      document.head.appendChild(scriptElement);
    }
    scriptElement.textContent = JSON.stringify(schemasToInject);

    // Scroll to top on route change
    window.scrollTo(0, 0);
  }, [finalTitle, finalDescription, finalCanonical, finalOgImage, finalKeywords, path]);

  return null;
}
