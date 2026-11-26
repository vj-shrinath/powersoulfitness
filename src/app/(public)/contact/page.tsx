import ContactClient from "./ContactClient";
import { Metadata } from "next";

export const runtime = "edge";

export const metadata: Metadata = {
  title: "Contact Power Soul Fitness | Lonar & Buldhana District",
  description: "Visit the biggest gym in Buldhana district opposite Limbi Lake, Loni Road, Lonar, Maharashtra. Convenient travel from Mehkar & Sultanpur. Call +91 9527958899.",
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: "Contact Power Soul Fitness | Lonar & Buldhana District",
    description: "Visit Power Soul Fitness opposite Limbi Lake, Loni Road, Lonar, Maharashtra. Easily accessible from Mehkar, Sultanpur, and Chikhli. Call +91 9527958899.",
    url: "https://powersoulfitness.com/contact",
    siteName: "Power Soul Fitness",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/images/conquer.jpg", width: 1200, height: 630, alt: "Contact Power Soul Fitness Lonar" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Power Soul Fitness | Lonar & Buldhana District",
    description: "Visit the premier gym in Buldhana district opposite Limbi Lake in Lonar. Get directions, contact info, and book your trial.",
    images: ["/images/conquer.jpg"],
  },
};

export default function ContactPage() {
  return <ContactClient />;
}
