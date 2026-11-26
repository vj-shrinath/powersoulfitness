import AboutUsClient from "./AboutUsClient";
import { Metadata } from "next";

export const runtime = "edge";

export const metadata: Metadata = {
  title: "About Power Soul Fitness | Biggest Gym in Buldhana District",
  description: "Learn about Power Soul Fitness in Lonar taluka — the largest and most equipped gym in Buldhana district. Led by Shiv Mapari with AC comfort, steam bath, and elite training.",
  alternates: {
    canonical: '/about-us',
  },
  openGraph: {
    title: "About Power Soul Fitness | Biggest Gym in Buldhana District",
    description: "Learn about Power Soul Fitness Lonar. Led by Shiv Mapari, offering premier bodybuilding, wellness, steam bath, and personal training across Buldhana district.",
    url: "https://powersoulfitness.com/about-us",
    siteName: "Power Soul Fitness",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/images/conquer.jpg", width: 1200, height: 630, alt: "About Power Soul Fitness Buldhana Lonar" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Power Soul Fitness | Biggest Gym in Buldhana District",
    description: "Empowering Lonar, Mehkar, and Buldhana district through top-tier strength training, steam bath recovery, and nutrition coaching.",
    images: ["/images/conquer.jpg"],
  },
};

export default function AboutUsPage() {
  return <AboutUsClient />;
}
