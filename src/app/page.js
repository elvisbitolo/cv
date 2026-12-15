import { PortfolioClient } from "@/components/portfolio-client";

const homeFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    { "@type": "Question", name: "Who is Elvis Bitolo?", acceptedAnswer: { "@type": "Answer", text: "Elvis Bitolo Khanyanga is a software and web developer based in Nairobi, Kenya. He builds business websites and full-stack web applications with JavaScript, React, Next.js, Firebase, and PostgreSQL." } },
    { "@type": "Question", name: "What services does Elvis Bitolo offer?", acceptedAnswer: { "@type": "Answer", text: "Web development, Next.js/React applications, M-Pesa integration, SEO and Google Business Profile setup, and website maintenance for businesses, schools, NGOs, and campaigns." } },
    { "@type": "Question", name: "Where is Elvis Bitolo based?", acceptedAnswer: { "@type": "Answer", text: "He is based in Nairobi, Kenya and works with clients across Kenya and remotely worldwide." } },
    { "@type": "Question", name: "How can I contact Elvis Bitolo?", acceptedAnswer: { "@type": "Answer", text: "Email elvisbitolo11@gmail.com, call/WhatsApp +254717162026, or use the contact form at https://elvisbitolo.com/#contact." } }
  ]
};

export default function Home() {
  return (
    <>
      <PortfolioClient />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaq) }} />
    </>
  );
}
