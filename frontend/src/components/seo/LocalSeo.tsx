import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { businessApi } from '../../api/services';

export interface LocalSeoProps {
  title?: string;
  description?: string;
  path?: string;
}

/**
 * LocalSeo Component
 *
 * Generates SEO meta tags and JSON-LD structured data for local business.
 * Critical for local search visibility and Google Business integration.
 */
const LocalSeo: React.FC<LocalSeoProps> = ({ title, description, path = '' }) => {
  const [structuredData, setStructuredData] = useState<any>(null);

  useEffect(() => {
    loadStructuredData();
  }, []);

  const loadStructuredData = async () => {
    try {
      const data = await businessApi.getStructuredData();
      setStructuredData(data);
    } catch (err) {
      console.error('Failed to load structured data:', err);
    }
  };

  const siteUrl = process.env.REACT_APP_SITE_URL || 'http://localhost:3000';
  const fullUrl = `${siteUrl}${path}`;

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{title || 'Professional Tradesman Services'}</title>
      <meta name="description" content={description || 'Expert tradesman services for your home and business'} />
      <link rel="canonical" href={fullUrl} />

      {/* Open Graph */}
      <meta property="og:title" content={title || 'Professional Tradesman Services'} />
      <meta property="og:description" content={description || 'Expert tradesman services for your home and business'} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:type" content="business.business" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title || 'Professional Tradesman Services'} />
      <meta name="twitter:description" content={description || 'Expert tradesman services for your home and business'} />

      {/* JSON-LD Structured Data */}
      {structuredData && (
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      )}
    </Helmet>
  );
};

export default LocalSeo;
