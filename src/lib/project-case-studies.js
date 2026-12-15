export const projectCaseStudies = [
  {
    slug: "better-tomorrow-school",
    title: "Better Tomorrow School Website",
    category: "Education · Client website",
    metaTitle: "Better Tomorrow School Website | Project by Elvis Bitolo",
    metaDescription: "A responsive school website presenting programmes, admissions information, gallery content, volunteering and donation enquiries for a community school in Donholm, Nairobi.",
    summary: "A clear, mobile-friendly digital home for a community school in Vumilia, Donholm, Nairobi. The site helps parents, volunteers and supporters understand the school and take the next step.",
    challenge: "A community school needs to communicate essential information quickly. Parents should be able to understand the programmes and admissions process, while supporters need straightforward ways to enquire, volunteer or donate.",
    approach: "I organised the experience around the questions a first-time visitor is likely to have: what the school offers, how to enquire about admission, what the school looks like, and how someone can support its work. The layout prioritises readable content and simple contact paths on mobile.",
    deliverables: [
      "Multi-page school website with programme and school information",
      "Admissions steps and frequently asked questions",
      "Photo gallery and clear volunteer and donation pathways",
      "WhatsApp contact and an enquiry form"
    ],
    stack: ["Next.js", "React", "Tailwind CSS", "Netlify", "SEO"],
    live: "https://better-tomorrow-school.netlify.app",
    image: "/images/projects/better-tomorrow-school.webp",
    imageAlt: "Better Tomorrow School website homepage"
  },
  {
    slug: "brilliant-angels-academy",
    title: "Brilliant Angels Academy Website",
    category: "Education · CBO website",
    metaTitle: "Brilliant Angels Academy Website | Project by Elvis Bitolo",
    metaDescription: "A multi-page website for Brilliant Angels Academy, a community-based school and CBO in Githogoro, Nairobi, with programme information, M-Pesa donations and contact pathways.",
    summary: "A website for a community-based school and CBO in Githogoro, Nairobi, designed to explain its work and make it easier for families, volunteers and donors to connect.",
    challenge: "The organisation needed one accessible place to explain its programmes, share updates and photos, and make it clear how people could contact, volunteer or contribute.",
    approach: "I structured the website around the organisation's key audiences and actions. Programme information, news, gallery content and support pathways are presented as distinct sections, with WhatsApp and donation options easy to find.",
    deliverables: [
      "Multi-page organisation website",
      "Programme, news and gallery sections",
      "M-Pesa donation integration",
      "WhatsApp contact and volunteer/donate pathways"
    ],
    stack: ["Next.js", "React", "Firebase", "Vercel", "M-Pesa"],
    live: "https://brilliant-angel-cbo.vercel.app",
    image: "/images/projects/brilliant-angel-cbo.webp",
    imageAlt: "Brilliant Angels Academy website homepage"
  },
  {
    slug: "austine-omondi-campaign",
    title: "Austine Omondi Campaign Website",
    category: "Civic · Campaign website",
    metaTitle: "Austine Omondi Campaign Website | Project by Elvis Bitolo",
    metaDescription: "A campaign website project featuring candidate information, manifesto, events, gallery, FAQs and M-Pesa donation support for a Karura Ward MCA aspirant.",
    summary: "A campaign website for a Karura Ward MCA aspirant, bringing candidate information, public priorities, events and supporter information into one responsive site.",
    challenge: "Campaign information can become scattered across social channels and messages. The website provides a single destination where visitors can find the candidate profile, manifesto, events, FAQs and ways to get in touch.",
    approach: "I built a structured content experience with dedicated sections for the candidate background, manifesto, events, countdown, gallery and FAQs. The site also includes M-Pesa donation support and clear contact paths.",
    deliverables: [
      "Candidate profile and manifesto sections",
      "Events, gallery and frequently asked questions",
      "Election countdown component",
      "M-Pesa donation support and contact pathways"
    ],
    stack: ["Next.js", "React", "Tailwind CSS", "M-Pesa", "SEO"],
    live: "https://austine-omondi.vercel.app",
    image: "/images/projects/austine-omondi.webp",
    imageAlt: "Austine Omondi campaign website homepage"
  },
  {
    slug: "githogoro-connect",
    title: "Githogoro Community App",
    category: "Community · Full-stack web app",
    metaTitle: "Githogoro Community App | Project by Elvis Bitolo",
    metaDescription: "A community web application concept for Githogoro, bringing neighbourhood chat, local jobs, a business directory, service map, video feed and emergency alerts together.",
    summary: "A community-focused web application concept for Githogoro, designed to make local information, services and conversations easier to find in one place.",
    challenge: "Useful neighbourhood information is often fragmented across separate groups, posts and word of mouth. Residents need a more organised way to discover local opportunities, businesses and community updates.",
    approach: "I designed the application around practical local use cases: neighbourhood conversations, a local job board, a business directory, a map of services, a video feed and emergency alerts. The project explores how a single mobile-friendly product can bring those workflows together.",
    deliverables: [
      "Neighbourhood chat experience",
      "Local jobs and business directory",
      "Map-based discovery of local services",
      "Video feed and emergency alert features"
    ],
    stack: ["Next.js", "React", "JavaScript", "Firebase", "Tailwind CSS", "Vercel"],
    live: "https://githogoro.vercel.app",
    image: "/images/projects/githogoro-connect.webp",
    imageAlt: "Githogoro Connect community dashboard showing its navigation, community statistics and quick services"
  },

  {
    slug: "sudimakaveli-official-artist-website",
    title: "SuDiMaKaVeLi Official Artist Website",
    category: "Music & entertainment · Client website",
    metaTitle: "SuDiMaKaVeLi Official Artist Website | Project by Elvis Bitolo",
    metaDescription: "An official artist website for Nairobi-based Gospel and Hip-Hop artist SuDiMaKaVeLi, featuring the artist profile, music catalogue, latest release, embedded YouTube video and social channels.",
    summary: "A responsive artist hub that brings SuDiMaKaVeLi's music, story and social presence together in one central destination for listeners and fans.",
    challenge: "The artist needed a dedicated online destination where listeners could discover his music, understand his artistic identity and move easily between releases, videos and social channels.",
    approach: "I developed a dark, music-led interface with a warm gold visual identity. The landing page introduces the artist, highlights the latest single and provides clear paths to the music and about sections. The layout is designed mobile-first so the catalogue and listening links remain accessible across screen sizes.",
    deliverables: [
      "Artist introduction and biography section",
      "Music catalogue presenting eight releases",
      "Featured latest release with embedded YouTube video",
      "Direct social channel access and listening calls to action",
      "Responsive, mobile-first layout and SEO-oriented page structure"
    ],
    stack: ["Next.js", "React", "JavaScript", "SEO", "Vercel"],
    live: "https://sudi-makaveli.vercel.app/",
    image: "/images/projects/sudimakaveli-artist-website.webp",
    imageAlt: "SuDiMaKaVeLi official artist website homepage screenshot"
  },
];

export function getProjectCaseStudy(slug) {
  return projectCaseStudies.find((project) => project.slug === slug);
}
