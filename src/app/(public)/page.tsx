import HomeClient from "@/components/HomeClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Biggest Gym in Buldhana District | Power Soul Fitness Lonar",
  description: "Join Power Soul Fitness in Lonar taluka — the biggest and most advanced gym in Buldhana district. Full AC, luxury steam bath, showers, personal training & ladies batches. Serving Lonar, Mehkar, Sultanpur & Buldhana.",
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "Biggest Gym in Buldhana District | Power Soul Fitness Lonar",
    description: "The largest and most premium fitness destination in Buldhana district. World-class equipment, steam bath, AC comfort, personal training, and ladies batch.",
    url: "https://powersoulfitness.com",
    siteName: "Power Soul Fitness",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/conquer.jpg",
        width: 1200,
        height: 630,
        alt: "Power Soul Fitness - Biggest Gym in Buldhana District",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Biggest Gym in Buldhana District | Power Soul Fitness Lonar",
    description: "The premier & largest fitness arena in Buldhana district. AC, steam bath, and heavy bodybuilding equipment in Lonar.",
    images: ["/images/conquer.jpg"],
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Which is the biggest and best gym in Buldhana district?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Power Soul Fitness, located opposite Limbi Lake on Loni Road in Lonar taluka, is widely recognized as the biggest and most advanced gym in Buldhana district. It features full air conditioning, a luxury steam bath, private hot/cold showers, imported strength equipment, dumbbells up to 35+ kg, dedicated women's batches, and certified personal coaching led by Shiv Mapari."
      }
    },
    {
      "@type": "Question",
      "name": "Do members from nearby cities like Mehkar, Sultanpur, and Chikhli join Power Soul Fitness?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes! Fitness enthusiasts commute daily from Mehkar (20 km), Sultanpur (15 km), Sindkhed Raja, and across Buldhana district to train at Power Soul Fitness. Our district-leading amenities, spacious workout floor, and heavy-duty bodybuilding equipment make it the premier choice in the region."
      }
    },
    {
      "@type": "Question",
      "name": "What top-class amenities are available at Power Soul Fitness Lonar?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Power Soul Fitness offers top-tier amenities unmatched in the district: Full Air Conditioning (AC), Luxury Steam Bath, Hot/Cold Showers, Private Lockers, Separate Changing Rooms, High-Speed Wi-Fi, Premium Sound System, 24/7 CCTV Security, and free on-site parking."
      }
    },
    {
      "@type": "Question",
      "name": "What are the gym operating hours at Power Soul Fitness?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Power Soul Fitness is open Monday through Saturday with morning sessions from 5:00 AM to 9:00 AM and evening sessions from 5:00 PM to 9:00 PM. The gym is closed on Sundays for scheduled sanitization, maintenance, and recovery."
      }
    },
    {
      "@type": "Question",
      "name": "Does Power Soul Fitness provide personal training and diet plans?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, Power Soul Fitness provides 1-on-1 personal training focused on hypertrophy, fat loss, and strength development. Members receive customized nutrition and diet guidance, progressive overload tracking, and form coaching by head coach Shiv Mapari."
      }
    },
    {
      "@type": "Question",
      "name": "Is there a trial workout or consultation available for beginners?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes! Prospective members from Lonar, Mehkar, Sultanpur, and across Buldhana district can visit our facility opposite Limbi Lake on Loni Road or call +91 9527958899 to book a free gym walkthrough and personal fitness consultation."
      }
    },
    {
      "@type": "Question",
      "name": "Does Power Soul Fitness offer classes for women and kids?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, we provide dedicated batches for women and practical self-defense training for ladies and kids. Our goal is to provide a safe, disciplined, and motivating environment for everyone in the Lonar and Buldhana community."
      }
    },
    {
      "@type": "Question",
      "name": "Does Power Soul Fitness offer a Day Pass for Lonar Crater tourists and travelers?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes! Tourists and short-term visitors exploring the world-famous Lonar Crater Lake can get daily and weekly workout passes. Located just 2 minutes (1.2 km) from the crater area opposite Limbi Lake, travelers enjoy full access to our AC gym, steam bath, and clean hot/cold shower facilities."
      }
    },
    {
      "@type": "Question",
      "name": "How far is Power Soul Fitness from Mehkar and Sultanpur?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Power Soul Fitness is located 14 km (12–15 minutes drive) from Sultanpur via Loni-Sultanpur Road, and 21 km (20–25 minutes drive) from Mehkar via the Lonar-Mehkar Highway. Dedicated free on-site parking is available for all commuter members."
      }
    },
    {
      "@type": "Question",
      "name": "Is Power Soul Fitness close to MTDC Resort Lonar for visiting tourists?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes! Power Soul Fitness is located just 3 to 4 minutes (1.8 km) from MTDC Resort Lonar, directly opposite Limbi Lake on Loni Road (Pin Code: 443302). It is the premier fitness destination for Lonar lake tourism, offering daily and weekly workout passes, luxury steam bath, and hot/cold showers for resort guests."
      }
    },
    {
      "@type": "Question",
      "name": "Can travelers on the Shegaon to Lonar route get a workout pass?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes! Pilgrims and travelers journeying on the Shegaon to Lonar circuit (approx 105 km across Buldhana district) frequently visit Power Soul Fitness for temporary workout passes, post-drive stretching, and steam recovery before touring the Lonar Crater."
      }
    }
  ]
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <HomeClient />
    </>
  );
}
