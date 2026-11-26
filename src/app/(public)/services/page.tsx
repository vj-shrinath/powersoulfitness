import ServicesClient from "./ServicesClient";
import { Metadata } from "next";

export const runtime = "edge";

export const metadata: Metadata = {
  title: "Fitness Services in Buldhana District & Lonar | Power Soul Fitness",
  description: "Explore elite fitness services at Power Soul Fitness, the biggest gym in Buldhana district (Lonar). Bodybuilding, personal coaching, steam bath, and self-defense for Lonar, Mehkar, and Sultanpur.",
  alternates: {
    canonical: '/services',
  },
  openGraph: {
    title: "Fitness Services in Buldhana District & Lonar | Power Soul Fitness",
    description: "Explore premium fitness services at the biggest gym in Buldhana district. Hypertrophy, 1-on-1 coaching, steam bath, and ladies batches.",
    url: "https://powersoulfitness.com/services",
    siteName: "Power Soul Fitness",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/images/conquer.jpg", width: 1200, height: 630, alt: "Power Soul Fitness Services Buldhana Lonar" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fitness Services in Buldhana District & Lonar | Power Soul Fitness",
    description: "Explore bodybuilding, personal coaching, steam bath, and self-defense in Lonar, serving all Buldhana district.",
    images: ["/images/conquer.jpg"],
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": "Gym & Fitness Training Services",
  "provider": {
    "@type": "HealthClub",
    "name": "Power Soul Fitness",
    "url": "https://powersoulfitness.com"
  },
  "areaServed": [
    { "@type": "AdministrativeArea", "name": "Buldhana District" },
    { "@type": "City", "name": "Lonar" },
    { "@type": "City", "name": "Takali Lonar" },
    { "@type": "City", "name": "Mehkar" },
    { "@type": "City", "name": "Sultanpur" },
    { "@type": "City", "name": "Sindkhed Raja" },
    { "@type": "City", "name": "Chikhli" }
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Power Soul Fitness Programs",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Bodybuilding & Hypertrophy Training",
          "description": "Customized progressive overload routines and form coaching for maximum muscle growth on district-leading equipment."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Personal Training (1-on-1 Coaching)",
          "description": "Individualized guidance with form correction, progressive training logs, and weekly accountability checks by Shiv Mapari."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Weight Loss & Transformation",
          "description": "High-intensity metabolic conditioning combined with calorie deficit dietary plans for sustainable fat loss."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Self Defense for Women & Kids",
          "description": "Practical martial arts, situational awareness, and physical conditioning classes for ladies and young athletes."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Lonar Crater Tourist & Traveler Day Pass",
          "description": "Flexible single-day and weekly workout passes for tourists visiting Lonar Crater Lake, with full access to AC gym floor, steam bath, and shower facilities."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Student & Commuter Memberships (Mehkar & Sultanpur)",
          "description": "Discounted packages with flexible morning and evening timings designed for college students and professionals commuting across Buldhana district."
        }
      }
    ]
  }
};

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <ServicesClient />
    </>
  );
}
