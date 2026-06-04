import Head from 'next/head';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://skipthegame.live';
const SITE_NAME = 'Skip The Games';
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;

export default function SeoHead({
  title,
  description,
  keywords,
  canonical,
  ogImage,
  ogType = 'website',
  noindex = false,
  jsonLd,
}) {
  const fullUrl = canonical?.startsWith('http')
    ? canonical
    : `${SITE_URL}${canonical || '/'}`;

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description || ''} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta name="robots" content={noindex ? 'noindex,nofollow' : 'index,follow'} />
      <link rel="canonical" href={fullUrl} />

      <link rel="alternate" hreflang="en" href={fullUrl} />
      <link rel="alternate" hreflang="x-default" href={fullUrl} />

      <meta property="og:title" content={title} />
      <meta property="og:description" content={description || ''} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:type" content={ogType} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:image" content={ogImage || DEFAULT_OG_IMAGE} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description || ''} />
      <meta name="twitter:image" content={ogImage || DEFAULT_OG_IMAGE} />

      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
    </Head>
  );
}
