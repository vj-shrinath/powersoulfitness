'use client';

import React, { useState } from 'react';

const faqs = [
  {
    question: "Which is the biggest and best gym in Buldhana district?",
    answer: "Power Soul Fitness, located opposite Limbi Lake on Loni Road in Lonar taluka, is widely recognized as the biggest and most advanced gym in Buldhana district. It features full air conditioning, a luxury steam bath, private hot/cold showers, imported strength equipment, dumbbells up to 35+ kg, dedicated women's batches, and certified personal coaching led by Shiv Mapari."
  },
  {
    question: "Do members from nearby cities like Mehkar, Sultanpur, and Chikhli join Power Soul Fitness?",
    answer: "Yes! Fitness enthusiasts commute daily from Mehkar (20 km), Sultanpur (15 km), Sindkhed Raja, and across Buldhana district to train at Power Soul Fitness. Our district-leading amenities, spacious workout floor, and heavy-duty bodybuilding equipment make it the premier choice in the region."
  },
  {
    question: "What top-class amenities are available at Power Soul Fitness Lonar?",
    answer: "Power Soul Fitness offers top-tier amenities unmatched in the district: Full Air Conditioning (AC), Luxury Steam Bath, Hot/Cold Showers, Private Lockers, Separate Changing Rooms, High-Speed Wi-Fi, Premium Sound System, 24/7 CCTV Security, and free on-site parking."
  },
  {
    question: "What are the gym operating hours at Power Soul Fitness?",
    answer: "Power Soul Fitness is open Monday through Saturday with morning sessions from 5:00 AM to 9:00 AM and evening sessions from 5:00 PM to 9:00 PM. The gym is closed on Sundays for scheduled sanitization, maintenance, and muscular recovery."
  },
  {
    question: "Does Power Soul Fitness provide personal training and customized diet plans?",
    answer: "Yes, Power Soul Fitness provides 1-on-1 personal training focused on hypertrophy, fat loss, and strength development. Members receive customized nutrition and diet guidance, progressive overload tracking, and form coaching by head coach Shiv Mapari."
  },
  {
    question: "Is there a trial workout or consultation available for beginners?",
    answer: "Yes! Prospective members from Lonar, Mehkar, Sultanpur, and across Buldhana district can visit our facility opposite Limbi Lake on Loni Road or call +91 9527958899 to book a free gym walkthrough and personal fitness consultation."
  },
  {
    question: "Does Power Soul Fitness offer classes for women and kids?",
    answer: "Yes, we provide dedicated batches for women and practical self-defense training for ladies and kids. Our goal is to provide a safe, disciplined, and motivating environment for everyone in the Lonar and Buldhana community."
  },
  {
    question: "Does Power Soul Fitness offer a Day Pass for Lonar Crater tourists and travelers?",
    answer: "Yes! Tourists and short-term visitors exploring the world-famous Lonar Crater Lake can get daily and weekly workout passes. Located just 2 minutes (1.2 km) from the crater area opposite Limbi Lake, travelers enjoy full access to our AC gym, steam bath, and clean hot/cold shower facilities."
  },
  {
    question: "How far is Power Soul Fitness from Mehkar and Sultanpur?",
    answer: "Power Soul Fitness is located 14 km (12–15 minutes drive) from Sultanpur via Loni-Sultanpur Road, and 21 km (20–25 minutes drive) from Mehkar via the Lonar-Mehkar Highway. Dedicated free on-site parking is available for all commuter members."
  },
  {
    question: "Is Power Soul Fitness close to MTDC Resort Lonar for visiting tourists?",
    answer: "Yes! Power Soul Fitness is located just 3 to 4 minutes (1.8 km) from MTDC Resort Lonar, directly opposite Limbi Lake on Loni Road (Pin Code: 443302). It is the premier fitness destination for Lonar lake tourism, offering daily and weekly workout passes, luxury steam bath, and hot/cold showers for resort guests."
  },
  {
    question: "Can travelers on the Shegaon to Lonar route get a workout pass?",
    answer: "Yes! Pilgrims and travelers journeying on the Shegaon to Lonar circuit (approx 105 km across Buldhana district) frequently visit Power Soul Fitness for temporary workout passes, post-drive stretching, and steam recovery before touring the Lonar Crater."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="faq-section reveal animate-up py-16 md:py-24" style={{ backgroundColor: 'var(--bg-dark-alt)' }}>
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <p className="text-primary font-bold tracking-widest text-sm uppercase mb-3">District-Leading Fitness</p>
          <h2 className="text-3xl sm:text-5xl font-black gradient-text mb-4">Frequently Asked Questions</h2>
          <p className="text-text-grey max-w-xl mx-auto text-base">
            Everything you need to know about memberships, amenities, hours, and training at Buldhana district's biggest gym.
          </p>
          <div style={{ width: '60px', height: '4px', background: 'var(--primary)', margin: '20px auto 0', borderRadius: '2px', boxShadow: '0 0 12px rgba(168,98,237,0.6)' }} />
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="glass rounded-2xl overflow-hidden transition-all duration-300"
                style={{
                  border: isOpen ? '1px solid var(--primary)' : '1px solid rgba(255,255,255,0.08)',
                  backgroundColor: isOpen ? 'rgba(168,98,237,0.04)' : 'rgba(255,255,255,0.02)',
                }}
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  className="w-full text-left p-6 flex justify-between items-center gap-4 focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                    {faq.question}
                  </h3>
                  <span
                    className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-300"
                    style={{
                      background: isOpen ? 'var(--primary)' : 'rgba(255,255,255,0.1)',
                      color: '#fff',
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    }}
                  >
                    <i className="fas fa-chevron-down text-sm"></i>
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-text-grey text-base leading-relaxed border-t border-white/5">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <p className="text-text-grey text-sm mb-4">Have another question not answered here?</p>
          <a
            href="https://api.whatsapp.com/send?phone=919527958899&text=Hi!%20I%20have%20a%20question%20about%20Power%20Soul%20Fitness%20Buldhana%20Lonar"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary inline-flex items-center gap-2 px-8 py-3 rounded-full text-sm font-bold"
          >
            <i className="fab fa-whatsapp text-lg"></i>
            Ask Us on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
