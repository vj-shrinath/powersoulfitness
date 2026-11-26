export const runtime = "edge";
import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: '#a862ed',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "Power Soul Fitness - Biggest Gym in Buldhana District | Lonar",
    template: "%s | Power Soul Fitness (Buldhana & Lonar)"
  },
  description: "Power Soul Fitness is the biggest and most advanced gym in Buldhana district, located in Lonar taluka. Featuring complete AC, steam bath, private showers, imported strength equipment, personal training, and dedicated ladies batch. Serving Lonar, Mehkar, Sultanpur, and Buldhana.",
  keywords: [
    "Biggest gym in Buldhana district",
    "Best gym in Buldhana",
    "Gym in Lonar",
    "Gym in Lonar taluka",
    "Best gym in Lonar",
    "MTDC Resort Lonar",
    "Lonar lake tourism",
    "Lonar pin code 443302",
    "Shegaon to Lonar distance",
    "Takali Lonar",
    "Gym near Mehkar",
    "Gym near Sultanpur",
    "Gym in Sindkhed Raja",
    "Gym in Chikhli Buldhana",
    "AC gym with steam bath Buldhana",
    "Luxury gym Buldhana district",
    "Personal trainer Buldhana",
    "Power Soul Fitness Lonar"
  ],
  authors: [{ name: "Shiv Mapari" }],
  creator: "Power Soul Fitness",
  publisher: "Power Soul Fitness",
  formatDetection: {
    email: false,
    address: true,
    telephone: true,
  },
  metadataBase: new URL('https://powersoulfitness.com'),
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/images/logo.png',
    apple: '/images/logo.png',
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'PSF Buldhana',
  },
  openGraph: {
    title: 'Power Soul Fitness - Biggest Gym in Buldhana District (Lonar)',
    description: 'The largest and most equipped fitness center in Buldhana district. Full AC, luxury steam bath, modern strength equipment & expert coaching.',
    url: 'https://powersoulfitness.com',
    siteName: 'Power Soul Fitness',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/images/conquer.jpg',
        width: 1200,
        height: 630,
        alt: 'Power Soul Fitness - Biggest Gym in Buldhana District',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Power Soul Fitness - Biggest Gym in Buldhana District | Lonar',
    description: 'The largest fitness center in Buldhana district with full AC, steam bath, imported machines, personal training & ladies batches.',
    images: ['/images/conquer.jpg'],
    creator: '@powersoulfitness',
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["HealthClub", "ExerciseGym", "SportsActivityLocation"],
  "@id": "https://powersoulfitness.com/#healthclub",
  "name": "Power Soul Fitness",
  "alternateName": [
    "PSF Lonar",
    "Power Soul Gym Lonar",
    "Biggest Gym in Buldhana District",
    "Best Gym in Buldhana"
  ],
  "image": "https://powersoulfitness.com/images/conquer.jpg",
  "logo": "https://powersoulfitness.com/images/logo.png",
  "url": "https://powersoulfitness.com",
  "telephone": "+919527958899",
  "email": "powersoulfitness@gmail.com",
  "priceRange": "₹₹",
  "currenciesAccepted": "INR",
  "paymentAccepted": "Cash, UPI, Credit Card, Debit Card, Net Banking",
  "description": "Power Soul Fitness is the biggest and most advanced gym in Buldhana district, situated in Lonar taluka. Equipped with full air conditioning, luxury steam bath, modern imported machines, personal training, and dedicated ladies batch.",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Opposite Limbi Lake, Loni Road",
    "addressLocality": "Lonar",
    "addressRegion": "Maharashtra",
    "postalCode": "443302",
    "addressCountry": "IN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 19.9868,
    "longitude": 76.5186
  },
  "hasMap": "https://maps.google.com/?q=Power+Soul+Fitness+Lonar",
  "areaServed": [
    {
      "@type": "AdministrativeArea",
      "name": "Buldhana District"
    },
    {
      "@type": "City",
      "name": "Lonar"
    },
    {
      "@type": "City",
      "name": "Takali Lonar"
    },
    {
      "@type": "City",
      "name": "Mehkar"
    },
    {
      "@type": "City",
      "name": "Sultanpur"
    },
    {
      "@type": "City",
      "name": "Sindkhed Raja"
    },
    {
      "@type": "City",
      "name": "Chikhli"
    },
    {
      "@type": "City",
      "name": "Khamgaon"
    }
  ],
  "amenityFeature": [
    {
      "@type": "LocationFeatureSpecification",
      "name": "Air Conditioned Gym Floor",
      "value": true
    },
    {
      "@type": "LocationFeatureSpecification",
      "name": "Luxury Steam Bath",
      "value": true
    },
    {
      "@type": "LocationFeatureSpecification",
      "name": "Hot and Cold Showers",
      "value": true
    },
    {
      "@type": "LocationFeatureSpecification",
      "name": "Private Changing Rooms and Lockers",
      "value": true
    },
    {
      "@type": "LocationFeatureSpecification",
      "name": "Advance Heavy-Duty Bodybuilding Equipments",
      "value": true
    },
    {
      "@type": "LocationFeatureSpecification",
      "name": "Dedicated Women's Batches",
      "value": true
    },
    {
      "@type": "LocationFeatureSpecification",
      "name": "High-Speed Wi-Fi and Sound System",
      "value": true
    },
    {
      "@type": "LocationFeatureSpecification",
      "name": "24/7 CCTV Security and Free Parking",
      "value": true
    }
  ],
  "founder": {
    "@type": "Person",
    "@id": "https://powersoulfitness.com/#founder",
    "name": "Shiv Mapari",
    "jobTitle": "Founder & Head Fitness Coach",
    "knowsAbout": ["Bodybuilding", "Hypertrophy Training", "Sports Nutrition", "Self-Defense"]
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      "opens": "05:00",
      "closes": "21:00"
    }
  ],
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": "85",
    "bestRating": "5",
    "worstRating": "1"
  },
  "sameAs": [
    "https://www.facebook.com/powersoulfitness",
    "https://www.instagram.com/powersoulfitness",
    "https://api.whatsapp.com/send?phone=919527958899"
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link 
          rel="stylesheet" 
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" 
          precedence="default"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
