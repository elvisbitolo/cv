import Link from "next/link";
import Script from "next/script";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import "./globals.css";
import { SITE_URL } from "@/lib/site-url";
import { profile } from "@/lib/profile-data";
import ScrollProgress from "@/components/scroll-progress";

const baseMetadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "Elvis Bitolo Khanyanga",

  authors: [
    {
      name: "Elvis Bitolo Khanyanga",
      url: SITE_URL
    }
  ],

  creator: "Elvis Bitolo Khanyanga",
  publisher: "Elvis Bitolo Khanyanga",
  category: "Portfolio",

  alternates: {
    canonical: "/"
  },

  manifest: "/manifest.webmanifest",


  verification: {
    google: [
      "EO1A_95MmyPuFD2ULeSrZ2xzliMUJEdAWtRmclDUwPo",
      "UKoNzw8c8iMUjQk56NbNTThfaz96V0GMdNM2Fatryz4"
    ]
  },

  appleWebApp: {
    capable: true,
    title: "Elvis Bitolo",
    statusBarStyle: "black-translucent"
  },

  title: {
    default:
      "Elvis Bitolo Khanyanga | Software & Web Developer in Nairobi, Kenya",
    template: "%s | Elvis Bitolo Khanyanga"
  },

  description:
    "Nairobi-based software and web developer building business websites and full-stack web applications with JavaScript, React and Next.js. Explore client projects, technical skills and ways to work together.",

  keywords: [
    "Elvis Bitolo",
    "software developer Nairobi",
    "web developer Kenya",
    "full-stack JavaScript developer",
    "Next.js developer Kenya",
    "React developer Nairobi",
    "freelance web developer Kenya",
    "business website development",
    "M-Pesa integration Kenya",
    "web application development"
  ],

  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Elvis Bitolo Khanyanga",

    title:
      "Elvis Bitolo Khanyanga | Software & Web Developer in Nairobi, Kenya",

    description:
      "Software and web developer in Nairobi, Kenya. I build useful websites and full-stack web applications with JavaScript, React and Next.js.",

    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Elvis Bitolo Khanyanga"
      }
    ]
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Elvis Bitolo Khanyanga | Software & Web Developer in Nairobi, Kenya",

    description:
      "Software and web developer in Nairobi, Kenya building useful websites and full-stack applications with JavaScript, React and Next.js.",

    images: ["/images/og-image.jpg"]
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  },

  other: {
    "fb:app_id": "1469312585162369"
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>

        {/* Google Analytics */}
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-7E37FE03JS"
          strategy="afterInteractive"
        />

        <Script
          id="ga4-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer=window.dataLayer||[];
              function gtag(){dataLayer.push(arguments);}
              gtag('js',new Date());
              gtag('config','G-7E37FE03JS');
            `
          }}
        />

        {/* Microsoft Clarity */}
        <Script
          id="clarity-init"
          type="text/javascript"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){
                  (c[a].q=c[a].q||[]).push(arguments)
                };
                t=l.createElement(r);
                t.async=1;
                t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];
                y.parentNode.insertBefore(t,y);
              })(window,document,"clarity","script","xtit2sypy7");
            `
          }}
        />

        {/* Elvis Bitolo Khanyanga - Person Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              "@id": `${SITE_URL}/#person`,
              name: "Elvis Bitolo Khanyanga",
              alternateName: ["Elvis Bitolo"],
              url: SITE_URL,
              jobTitle: "Software Developer and Freelance Web Developer",
              description: "Software and web developer based in Nairobi, Kenya, building business websites and full-stack web applications with JavaScript, React, Next.js, Firebase and PostgreSQL.",
              email: "mailto:elvisbitolo11@gmail.com",
              telephone: "+254717162026",
              image: `${SITE_URL}/images/elvis.jpg`,
              nationality: { "@type": "Country", name: "Kenya" },
              address: { "@type": "PostalAddress", addressLocality: "Nairobi", addressCountry: "KE" },
              sameAs: ["https://www.wikidata.org/wiki/Q140911671","https://github.com/elvisbitolo","https://www.linkedin.com/in/elvis-bitolo/","https://medium.com/@elvisbitolo11","https://www.youtube.com/@ElvisBitolo-7","https://x.com/bitol80319"],
              subjectOf: { "@type": "CreativeWork", name: "Elvis Bitolo Khanyanga — Portfolio & Resume", url: "https://github.com/elvisbitolo/cv" },
              hasOccupation: { "@type": "Occupation", name: "Web Developer" },
              alumniOf: { "@type": "Organization", name: "Empower Hope" },
              hasCredential: [
                { "@type": "EducationalOccupationalCredential", credentialCategory: "certification", name: "ICT: Software Development with AI - Certificate of Completion", description: "Certificate of Completion for the Information Communication Technology (Software Development with AI) program hosted by Empower Hope.", provider: { "@type": "Organization", name: "Empower Hope" }, dateIssued: "2026" },
                { "@type": "EducationalOccupationalCredential", credentialCategory: "certification", name: "AWS Certified Cloud Practitioner", identifier: "7ae1f1e5a6514b0cb188fc8f07a7d092", provider: { "@type": "Organization", name: "Amazon Web Services" }, validFrom: "2025-07-28", expires: "2028-07-28" }
              ],
              knowsAbout: ["Software Development","Web Development","JavaScript","Next.js","React","Firebase","PostgreSQL","M-Pesa Integration","Web Application Development","UI/UX Design","Cloud Computing"]
            })
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "@id": `${SITE_URL}/#website`,
              url: SITE_URL,
              name: "Elvis Bitolo Khanyanga",
              description: "Portfolio and service website for Elvis Bitolo Khanyanga, a software and web developer in Nairobi, Kenya.",
              publisher: { "@id": `${SITE_URL}/#person` },
              inLanguage: "en-KE"
            })
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              "@id": `${SITE_URL}/#service`,
              name: "Elvis Bitolo Khanyanga - Web Development Services",
              url: SITE_URL,
              image: `${SITE_URL}/images/elvis.jpg`,
              description: "Freelance web development services in Nairobi, Kenya: business websites, Next.js/React web apps, M-Pesa integration, SEO, and ongoing support.",
              provider: { "@id": `${SITE_URL}/#person` },
              areaServed: [{ "@type": "City", name: "Nairobi" }, { "@type": "Country", name: "Kenya" }, "Worldwide (remote)"],
              availableLanguage: ["English", "Swahili"],
              serviceType: ["Web development","Next.js development","React development","M-Pesa integration","Website maintenance"],
              contactPoint: { "@type": "ContactPoint", telephone: "+254717162026", email: "elvisbitolo11@gmail.com", contactType: "sales", availableLanguage: ["English","Swahili"] }
            })
          }}
        />

        {/* Elvis Bitolo Khanyanga - WebSite Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "@id": `${SITE_URL}/#website`,
              "url": SITE_URL,
              "name": "Elvis Bitolo Khanyanga",
              "alternateName": ["Elvis Bitolo", new URL(SITE_URL).hostname],
              "inLanguage": "en",
              "description":
                "Portfolio of Elvis Bitolo Khanyanga, a Nairobi-based software developer building websites and full-stack web applications.",
              "publisher": {
                "@id": `${SITE_URL}/#person`
              }
            })
          }}
        />

        {/* Theme initialization */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var t = localStorage.getItem("theme");

                if (
                  t === "dark" ||
                  (!t &&
                    matchMedia(
                      "(prefers-color-scheme:dark)"
                    ).matches)
                ) {
                  document.documentElement.classList.add("dark");
                }

                if (
                  !matchMedia("(prefers-reduced-motion: reduce)").matches &&
                  "IntersectionObserver" in window
                ) {
                  document.documentElement.classList.add("js-motion");
                }
              } catch(e) {}
            `.replace(/\s+/g, " ")
          }}
        />

      </head>

      <body>
        <ScrollProgress />
        {children}
        <div className="mobile-action-bar no-print fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-paper/95 p-3 backdrop-blur md:hidden">
          <div className="flex items-center gap-2">
            <a
              href={profile.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="focus-ring inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 text-sm font-bold text-white"
            >
              <MessageCircle size={17} />
              WhatsApp
            </a>
            <Link
              href="/#contact"
              className="focus-ring inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-ink px-4 text-sm font-bold text-white dark:bg-copper dark:text-white"
            >
              Get a quote
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
}


function readFirestoreString(fields, key) {
  const value = fields?.[key]?.stringValue;
  return typeof value === "string" ? value.trim() : "";
}

function safeMetadataUrl(value) {
  if (!value) return "";
  try {
    const url = new URL(value, SITE_URL);
    return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : "";
  } catch {
    return "";
  }
}

export async function generateMetadata() {
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  if (!projectId || !apiKey) return baseMetadata;

  try {
    const endpoint = new URL(
      `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/(default)/documents/settings/seo`
    );
    endpoint.searchParams.set("key", apiKey);
    const response = await fetch(endpoint, { next: { revalidate: 300 } });
    if (!response.ok) return baseMetadata;

    const document = await response.json();
    const fields = document.fields || {};
    const title = readFirestoreString(fields, "title");
    const description = readFirestoreString(fields, "description");
    const ogImage = safeMetadataUrl(readFirestoreString(fields, "ogImage"));
    const canonicalUrl = safeMetadataUrl(readFirestoreString(fields, "canonicalUrl"));

    if (!title && !description && !ogImage && !canonicalUrl) return baseMetadata;

    const resolvedTitle = title || baseMetadata.title.default;
    const resolvedDescription = description || baseMetadata.description;
    const images = ogImage ? [{ url: ogImage, width: 1200, height: 630, alt: resolvedTitle }] : baseMetadata.openGraph.images;

    return {
      ...baseMetadata,
      title: { ...baseMetadata.title, default: resolvedTitle },
      description: resolvedDescription,
      alternates: {
        ...baseMetadata.alternates,
        ...(canonicalUrl ? { canonical: canonicalUrl } : {})
      },
      openGraph: {
        ...baseMetadata.openGraph,
        title: resolvedTitle,
        description: resolvedDescription,
        ...(canonicalUrl ? { url: canonicalUrl } : {}),
        images
      },
      twitter: {
        ...baseMetadata.twitter,
        title: resolvedTitle,
        description: resolvedDescription,
        images: ogImage ? [ogImage] : baseMetadata.twitter.images
      }
    };
  } catch (error) {
    console.error("Could not load CMS SEO metadata:", error);
    return baseMetadata;
  }
}
