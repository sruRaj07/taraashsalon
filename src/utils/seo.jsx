import { Helmet } from "react-helmet-async";
import salonConfig from "../data/salonConfig.json";

export function buildLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    name: salonConfig.businessName,
    image: [
      "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1200&q=80"
    ],
    telephone: salonConfig.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: "HSR Layout Sector 3",
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      postalCode: "560102",
      addressCountry: "IN"
    },
    areaServed: "Bengaluru",
    openingHours: "Mo-Su 10:00-20:00",
    url: "https://taraash-salon-demo.vercel.app",
    priceRange: "$$",
    sameAs: ["https://wa.me/919845247433"]
  };
}

export function SEO({
  title = salonConfig.seo.title,
  description = salonConfig.seo.description,
  keywords = salonConfig.seo.keywords.join(", "),
  pathname = "/",
}) {
  const canonical = `https://taraash-salon-demo.vercel.app${pathname}`;
  const schema = buildLocalBusinessSchema();

  return (
    <Helmet>
      <html lang="en" />
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={schema.image[0]} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <link rel="canonical" href={canonical} />
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
}
