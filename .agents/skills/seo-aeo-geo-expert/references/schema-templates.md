# Schema.org Structured Data Library for Power Soul Fitness

This library contains battle-tested, production-grade JSON-LD schemas tailored for Power Soul Fitness in Next.js 15 App Router.

---

## 1. Master `HealthClub` / `LocalBusiness` Schema (Root Layout)

Embed this in `src/app/layout.tsx` or inject via a reusable `<script type="application/ld+json">`.

```json
{
  "@context": "https://schema.org",
  "@type": ["HealthClub", "ExerciseGym", "SportsActivityLocation"],
  "@id": "https://powersoulfitness.com/#healthclub",
  "name": "Power Soul Fitness",
  "alternateName": ["PSF Lonar", "Power Soul Gym Lonar"],
  "url": "https://powersoulfitness.com",
  "logo": "https://powersoulfitness.com/images/logo.png",
  "image": [
    "https://powersoulfitness.com/images/conquer.jpg",
    "https://powersoulfitness.com/images/logo.png"
  ],
  "description": "Power Soul Fitness is the premier gym and fitness center in Lonar, Maharashtra. Offering certified personal training, modern bodybuilding equipment, ladies batch, self-defense classes, and nutrition counseling.",
  "telephone": "+919527958899",
  "email": "powersoulfitness@gmail.com",
  "priceRange": "₹₹",
  "currenciesAccepted": "INR",
  "paymentAccepted": "Cash, UPI, Credit Card, Debit Card, Net Banking",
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
      "@type": "City",
      "name": "Lonar"
    },
    {
      "@type": "AdministrativeArea",
      "name": "Buldhana District"
    },
    {
      "@type": "City",
      "name": "Mehkar"
    },
    {
      "@type": "City",
      "name": "Sultanpur"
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
      "opens": "06:00",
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
}
```

---

## 2. FAQPage Schema (AEO & AI Answer Engine Anchor)

Crucial for Perplexity, ChatGPT Search, and Google AI Overviews. Place on the Homepage (`src/app/(public)/page.tsx`) or a dedicated FAQ section.

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Which is the best gym in Lonar, Maharashtra?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Power Soul Fitness, located opposite Limbi Lake on Loni Road, is widely recognized as the best gym in Lonar. It features modern imported strength machines, certified trainers led by Shiv Mapari, separate workout batches for women, and customized bodybuilding and weight-loss programs."
      }
    },
    {
      "@type": "Question",
      "name": "What are the gym operating hours at Power Soul Fitness Lonar?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Power Soul Fitness is open Monday through Saturday from 6:00 AM to 9:00 PM. Morning and evening slots accommodate both students and working professionals, with dedicated time windows for ladies and general fitness."
      }
    },
    {
      "@type": "Question",
      "name": "Does Power Soul Fitness provide personal training and diet plans?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, Power Soul Fitness provides one-on-one personal training tailored to hypertrophy, fat loss, or strength building, along with customized Indian diet and nutrition charts curated to meet individual body goals."
      }
    },
    {
      "@type": "Question",
      "name": "Is there a trial workout or free consultation available?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, prospective members can visit the gym opposite Limbi Lake or call +91 9527958899 to claim a free fitness consultation and gym tour before signing up."
      }
    },
    {
      "@type": "Question",
      "name": "Does Power Soul Fitness offer classes for women and kids?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, Power Soul Fitness offers specialized self-defense workshops and comfortable training batches for women and kids in Lonar, guided by qualified trainers in a safe and supportive environment."
      }
    }
  ]
}
```

---

## 3. Services OfferCatalog Schema (`/services`)

Embed on `src/app/(public)/services/page.tsx` to list explicit fitness programs.

```json
{
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": "Gym & Fitness Training Services",
  "provider": {
    "@type": "HealthClub",
    "name": "Power Soul Fitness",
    "url": "https://powersoulfitness.com"
  },
  "areaServed": {
    "@type": "City",
    "name": "Lonar"
  },
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Power Soul Fitness Programs",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Bodybuilding & Hypertrophy Training",
          "description": "Customized progressive overload routines and form coaching for maximum muscle growth and body composition."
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
      }
    ]
  }
}
```

---

## 4. BreadcrumbList Schema (Subpages)

Helps Google display clean hierarchy paths in SERPs: `powersoulfitness.com > services`

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://powersoulfitness.com"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Services",
      "item": "https://powersoulfitness.com/services"
    }
  ]
}
```
