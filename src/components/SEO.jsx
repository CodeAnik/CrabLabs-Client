import React, { useEffect } from 'react';

/**
 * SEO Component - Updates meta tags for each page
 * Usage: <SEO title="Page Title" description="Page Description" />
 */
const SEO = ({ 
  title, 
  description, 
  image = '/assets/logo.svg',
  url = 'https://crablabs.online',
  type = 'website'
}) => {
  useEffect(() => {
    // Update title
    document.title = `${title} | Crabs Labs`;
    
    // Update meta description
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) {
      descMeta.setAttribute('content', description);
    }
    
    // Update Open Graph tags
    updateMetaTag('property', 'og:title', `${title} | Crabs Labs`);
    updateMetaTag('property', 'og:description', description);
    updateMetaTag('property', 'og:image', image);
    updateMetaTag('property', 'og:url', url);
    updateMetaTag('property', 'og:type', type);
    
    // Update Twitter tags
    updateMetaTag('property', 'twitter:title', `${title} | Crabs Labs`);
    updateMetaTag('property', 'twitter:description', description);
    updateMetaTag('property', 'twitter:image', image);
    
    // Update canonical URL
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.href = url;
    } else {
      const newCanonical = document.createElement('link');
      newCanonical.rel = 'canonical';
      newCanonical.href = url;
      document.head.appendChild(newCanonical);
    }
    
    // Scroll to top on page change
    window.scrollTo(0, 0);
  }, [title, description, image, url, type]);

  return null;
};

/**
 * Helper function to update or create meta tags
 */
const updateMetaTag = (attr, attrValue, content) => {
  let element = document.querySelector(`meta[${attr}="${attrValue}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attr, attrValue);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
};

export default SEO;
