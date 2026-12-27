import type { ProjectGroup } from "@/data/projectGroups";

type ProjectData = {
  slug: string;
  title: string;
  category: string;
  image: string;
  /** Needs two files in public/images/projects/gallery: <slug>-desktop.webp (1424×890) and <slug>-mobile.webp (585×1266) */
  gallery?: boolean;
  group: ProjectGroup;
  description: string;
  problem: string;
  solution: string;
  overview: string;
  features: string[];
  tech: string[];
  liveUrl: string;
  /** Only for open-source projects — client work has no public repository */
  githubUrl?: string;
};

export const projects: ProjectData[] = [
  {
    slug: "alright-tech",
    title: "Alright Tech — Software Company Website",
    category: "Company / Tech Services",
    image: "/images/projects/alrighttech.webp",
    gallery: true,
    group: "react",
    description:
      "A modern website for a software company offering Gen AI, Web 3.0, blockchain, serverless cloud, full-stack and SaaS development — plus tech courses with online enrollment.",
    problem:
      "A technology company needed a website that presents a wide range of advanced services and training in a way that feels credible and easy to explore.",
    solution:
      "Built a dark, futuristic site with an animated network-globe hero, clear service and workflow sections, proof points like awards and achievements, and a simple path to enroll or get in touch.",
    overview:
      "Alright Tech helps companies of all sizes with digital transformation by combining engineering, design thinking and modern technology. The website showcases their services, workflow, certifications and courses, and turns visitors into leads and students.",
    features: [
      "Animated network-globe hero section",
      "Services and 'What we offer' sections",
      "Step-by-step work flow",
      "Awards, certifications and achievements",
      "Courses with an enroll call to action",
      "Technology highlights and testimonials",
      "Contact form and WhatsApp chat button",
      "Responsive layout for every screen size",
    ],
    tech: ["Next.js", "React", "JavaScript", "Responsive UI"],
    liveUrl: "https://alrighttech.com",
  },
  {
    slug: "badrgo",
    title: "BadrGo — Ride-Hailing Platform Website",
    category: "Badr Technology LLC · Ride-Hailing",
    image: "/images/projects/badrgo.webp",
    gallery: true,
    group: "cms",
    description:
      "The bilingual (English / Arabic) website for BadrGo, a ride-hailing app in Qatar — built while working at Badr Technology LLC, the company behind BadrGo. Covers rides, hourly and monthly bookings, airport pick-ups, driver sign-up and support.",
    problem:
      "A ride-hailing brand needed one clear website that explains its booking options to riders, recruits driver partners, and serves both English and Arabic speakers.",
    solution:
      "Built a bilingual site with app download calls to action, feature sections for every booking type, a dedicated airport pick-up section, FAQs, and pages for drivers, support and careers.",
    overview:
      "I work at Badr Technology LLC as a Support Engineer, and this is the company's own product. BadrGo is more than a taxi app — it is a transport companion for Qatar. The website introduces the app, explains features like booking per hour, per month, in advance and with extra stops, promotes pick-ups from Hamad International Airport, and helps drivers join as partners.",
    features: [
      "In-house product of Badr Technology LLC, where I work",
      "Bilingual English and Arabic (right-to-left) support",
      "App download calls to action",
      "Book per hour, per month and in advance",
      "Add stops to a trip",
      "Airport pick-ups from Hamad International Airport",
      "Driver partner sign-up",
      "Support, careers and FAQ sections",
      "'Why BadrGo' trust section: licensed, safe, transparent",
    ],
    tech: ["WordPress", "Elementor", "PHP", "Bilingual EN / AR"],
    liveUrl: "https://badrgo.com/qa/",
  },
  {
    slug: "bangash-real-estate",
    title: "Bangash Real Estate — Property Website & Admin Panel",
    category: "Real Estate / Full Stack",
    image: "/images/projects/bangash-real-estate.webp",
    gallery: true,
    group: "app",
    description:
      "The official website of Bangash Real Estate & Builders in Rawalpindi and Islamabad — houses, flats and plots for sale and rent, construction services, and a custom admin panel to manage it all.",
    problem:
      "A property agency needed listings that are easy to find and search, and a way for its own team to update them every day without a developer.",
    solution:
      "Built a fast static site with Astro and a private admin panel backed by Supabase. The team adds properties, photos and videos, and the website rebuilds itself with the new content.",
    overview:
      "Bangash Real Estate & Builders sells and rents houses, flats and plots, and builds homes for clients. Visitors can search by type and area, open detailed property pages, read local buying guides and ask about any listing on WhatsApp in one tap. Behind the site, an admin panel handles properties, leads, construction projects, reviews and settings, with separate roles for the owner and editors.",
    features: [
      "Property search by buy / rent, type and location",
      "Detail pages with photos, videos and WhatsApp enquiry",
      "Admin panel for properties, leads, projects and reviews",
      "User roles: super admin and editor",
      "Automatic rebuild when content changes",
      "Area, city and service landing pages for local SEO",
      "Property guides and a marla calculator",
      "Contact form that saves leads and sends an email",
    ],
    tech: ["Astro", "TypeScript", "Preact", "Supabase", "Vercel"],
    liveUrl: "https://www.bangashrealestate.com",
  },
  {
    slug: "bloom-cypher",
    title: "Bloom Cypher — IT Services & Training Platform",
    category: "IT Services / EdTech",
    image: "/images/projects/bloomcypher.webp",
    gallery: true,
    group: "react",
    description:
      "A website for Bloom Cypher, an IT company that builds apps, websites and AI tools for clients worldwide — and runs practical tech courses and internships in Rawalpindi.",
    problem:
      "The company needed to speak to three audiences at once — businesses looking for a tech partner, students looking for courses, and people looking for jobs.",
    solution:
      "Built a clean, light site with clear service and industry sections, a client work showcase, a courses area, a careers section with CV submission, and a simple explanation of how projects work.",
    overview:
      "Bloom Cypher delivers mobile apps, web platforms, AI tools and dashboards, and teaches what it knows through IT and AI courses. The website brings services, industries, client work, training and careers together in one place.",
    features: [
      "Services: mobile apps, web, UI/UX and AI development",
      "Industry pages: food delivery, healthcare, travel, e-learning and more",
      "Recent client work showcase",
      "Tech courses with a course-interest survey",
      "Careers and internships with CV submission",
      "'How a project works' process section",
      "Company stats and trust signals",
      "Fast, responsive Next.js build",
    ],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    liveUrl: "https://www.bloomcypher.com",
  },
  {
    slug: "yel-landscaping",
    title: "Y.E.L Landscaping — Landscaping & Interlocking Website",
    category: "Business / Home Services",
    image: "/images/projects/yel.webp",
    gallery: true,
    group: "react",
    description:
      "A multi-page website for Y.E.L Landscaping & Interlocking — showcasing patios, driveways, landscape design, lighting, pools and carpentry, with a project gallery, reviews and quote requests.",
    problem:
      "A landscaping company needed a website that shows the quality of its outdoor work and turns homeowners into quote requests.",
    solution:
      "Built a React + Vite site with a bold image hero, service pages for every offering, a gallery of recent projects, a testimonial slider, and clear 'Get a Quote' calls to action.",
    overview:
      "Y.E.L creates beautiful outdoor spaces — interlocking patios and driveways, landscape design and lighting, pool and patio design, and carpentry. The website presents every service on its own page, proves the quality with a project gallery and client reviews, and makes it easy to ask for a quote.",
    features: [
      "Full-screen image hero with quote and services calls to action",
      "Dedicated pages for each service",
      "About, team and service areas pages",
      "Gallery of latest landscape projects",
      "Testimonial slider with client reviews",
      "Blog, contact and privacy policy pages",
      "Mobile menu and fully responsive layout",
    ],
    tech: ["React", "Vite", "Tailwind CSS", "Swiper", "Responsive UI"],
    liveUrl: "https://yel-frontend-main.vercel.app",
  },
  {
    slug: "photo-to-video",
    title: "Photo to Video — AI Video Maker",
    category: "AI / Web App",
    image: "/images/projects/photo-to-video.webp",
    gallery: true,
    group: "app",
    description:
      "An AI web app that turns a photo and a few lines of text into a narrated video — each sentence becomes a scene with voice-over, moving shots and captions.",
    problem:
      "Making a short promo, greeting or story video usually needs editing software and time most people don't have.",
    solution:
      "Built a chat-style app: attach a photo, write your text and press send. Classic mode adds zoom, pan and captions per sentence; AI story mode animates the photo itself.",
    overview:
      "Photo to Video is a simple way to make short videos from a single image. The interface works like a chat: pick a format, choose captions and voice, and send. The app splits the text into scenes, adds an offline voice-over and renders the video. The live site is a showcase copy with example videos — generation runs on a PC with the app's server.",
    features: [
      "Chat-style interface: photo + text + send",
      "Classic mode: zoom, pan and captions for every sentence",
      "AI story mode: the photo itself comes to life",
      "Offline voice-over that reads your text",
      "Formats: 9:16 Reel, 16:9 and 1:1, up to 720p",
      "Caption styles and ready-made story templates",
      "Recent videos history, demo recording, light / dark mode",
    ],
    tech: ["JavaScript", "HTML", "CSS", "AI Video", "Text-to-Speech"],
    liveUrl: "https://text-to-video-pied.vercel.app",
  },
  {
    slug: "nexora",
    title: "Nexora — Premium Portfolio Template",
    category: "Portfolio Template",
    image: "/images/projects/nexora.webp",
    gallery: true,
    group: "react",
    description:
      "A premium animated portfolio template for developers, freelancers, agencies, and creators who want to sell their services through story, trust, and high-end UI.",
    problem:
      "Most portfolios look like a resume and fail to convince clients to reach out.",
    solution:
      "Built a story-driven template with an animated hero, GSAP scroll reveals, dark/light mode, project case-study pages, a blog, and SEO-ready structure.",
    overview:
      "Nexora is not a resume website. It is a story-driven portfolio built for developers, freelancers, and creators who want to look elite and attract serious clients. Every section is designed to build trust and move the visitor toward booking a project.",
    features: [
      "Animated hero section with premium hover effects",
      "Dark / light mode",
      "Smooth scrolling with Lenis and GSAP scroll reveals",
      "Dynamic projects with case study pages",
      "Dynamic blog with article pages",
      "Testimonials and contact section",
      "SEO ready with sitemap and robots",
      "Fully responsive and easy to customize",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "GSAP", "Lenis"],
    liveUrl: "https://nexora-portfolio-template.vercel.app",
    githubUrl: "https://github.com/ZubairAhmad253/nexora-portfolio-template",
  },
  {
    slug: "avatare-marketing",
    title: "AVATARé — Vertical SaaS Fintech & Insurtech Platform",
    category: "Fintech / Insurtech · WordPress",
    image: "/images/projects/avatare-marketing.webp",
    gallery: true,
    group: "cms",
    description:
      "The public marketing site for AVATARé, a vertical SaaS company that provides the banking, compliance and payments infrastructure behind regulated fintech and insurtech products.",
    problem:
      "AVATARé needed to explain a layered, technical platform — banking, compliance, claims and payments infrastructure — to very different buyers (insurance brokers, sports organizations, auto glass shops, legal firms, software vendors) without burying them in jargon.",
    solution:
      "Built a WordPress site structured around AVATARé's own Platform / Product / Program / Powers framework, with dedicated sections for each of the three IQ platforms, named products and go-to-market programs, and the banking / compliance 'Powers' underneath — all funneling toward a 'Request a Meeting' call to action.",
    overview:
      "AVATARé is a vertical SaaS infrastructure company, founded in 2022 and based in North Logan, Utah, that gives regulated industries the banking, compliance and payments layer they can't easily build themselves. The site explains three IQ platforms — FinTec IQ, InsurTec IQ and OpsTec IQ — the purpose-built products on top of them (Benefits Paid, Team Spend, Settled IQ), go-to-market programs spanning voluntary benefits, sports officials' wallets, auto glass advocacy, workers' comp and NIL / college athletics payouts, and the sponsor banking, fiduciary and money-movement 'Powers' that make it all legally possible.",
    features: [
      "Platform / Product / Program / Powers framework laid out section by section",
      "FinTec IQ, InsurTec IQ and OpsTec IQ platform pages",
      "Named products: Benefits Paid, Team Spend, Settled IQ",
      "Program pages for sports, insurance, legal and auto-glass use cases",
      "Founder credibility section (100+ years combined team experience)",
      "'Request a Meeting' calls to action throughout",
      "Resources and About Us sections",
      "SEO-optimized with Rank Math",
    ],
    tech: ["WordPress", "WP Engine", "Rank Math SEO"],
    liveUrl: "https://avatare.com/",
  },
  {
    slug: "companion-animal-health",
    title: "Companion Animal Health — Veterinary Laser Therapy & Regenerative Medicine",
    category: "Healthcare / Veterinary MedTech · HubSpot CMS",
    image: "/images/projects/companion-animal-health.webp",
    gallery: true,
    group: "cms",
    description:
      "The website for Companion Animal Health, a division of Enovis, showcasing its veterinary laser therapy, regenerative medicine and diagnostic systems for clinics and hospitals.",
    problem:
      "Companion Animal Health needed to earn the trust of veterinary professionals, not pet owners, with rigorous clinical evidence for its laser therapy, PRP / stem cell and diagnostic devices, while still making it easy for a practice to request a demo.",
    solution:
      "Built on HubSpot CMS, the site organizes everything around three product lines — laser therapy, regenerative medicine and diagnostics — backed by a dedicated evidence library, an education hub with 150+ webinars, and a clear 'Request a Demonstration' path for practices.",
    overview:
      "Companion Animal Health, founded in 2006 by laser physicist Brian Pryor and now a division of Enovis, builds veterinary medical technology: laser therapy systems (CTX-IQ, CTX-15, CTS-DUO and the equine PTX-IQ), regenerative medicine tools (the CRT System, PurePRP II and PureBMC kits) and diagnostic tools for stance analysis and cytology. The site speaks primarily to veterinarians and practice managers, backing every claim with published research, case studies and partnerships with 25+ veterinary schools.",
    features: [
      "Product pages for laser therapy, regenerative medicine and diagnostic systems",
      "Named devices: CTX-IQ, CTX-15, CTS-DUO, PTX-IQ, CRT System, PurePRP II, PureBMC",
      "Evidence library with 250+ publications and case studies",
      "Education hub with 150+ webinars and continuing-education courses",
      "Video and written testimonials from practicing veterinarians",
      "Partnerships with 25+ veterinary schools",
      "'Request a Demonstration' and product support contact paths",
    ],
    tech: ["HubSpot CMS", "HubSpot Marketing Hub", "jQuery"],
    liveUrl: "https://companionanimalhealth.com/",
  },
  {
    slug: "kitwise-resume",
    title: "Kitwise Resume — Free Online Resume Builder",
    category: "Web App / Productivity",
    image: "/images/projects/kitwise-resume.webp",
    gallery: true,
    group: "app",
    description:
      "A free resume builder with 20 field-specific templates, CV import and print-ready PDF export — no sign-up, no watermark, and everything stays in the browser.",
    problem:
      "Most resume builders push sign-ups, add watermarks or lock the PDF download behind a paywall.",
    solution:
      "Built a private, client-side builder: pick a template for your field, fill in your details with a live page preview, and download an ATS-friendly PDF. Existing CVs can be uploaded to fill the editor automatically.",
    overview:
      "Kitwise Resume helps people create a modern resume in minutes. Templates are designed for how recruiters in each field read a resume — software, healthcare, finance, logistics, design and more. Your resume and any imported file never leave your own browser.",
    features: [
      "20 templates for different professions",
      "Upload a PDF or Word CV to fill the editor",
      "Live preview with clean page breaks",
      "PDF export in A4, US Letter or Legal",
      "Selectable text that works with applicant tracking systems",
      "No sign-up and no watermark",
      "Private by design — data stays in the browser",
      "Example resumes, advice and dark / light mode",
    ],
    tech: ["Astro", "React", "TypeScript", "Tailwind CSS", "pdf.js", "Tesseract.js", "Vercel"],
    liveUrl: "https://kitwise-resume.vercel.app/",
    githubUrl: "https://github.com/ZubairAhmad253/kitwise-resume",
  },
  {
    slug: "kitwise-calc",
    title: "Kitwise Calc — All-in-One Online Calculators",
    category: "Web App / Utilities",
    image: "/images/projects/kitwise-calc.webp",
    gallery: true,
    group: "app",
    description:
      "A free calculator platform with 111+ calculators for finance, math, health, conversions, dates and everyday life — instant answers with a clear explanation of each result.",
    problem:
      "People need quick, trustworthy calculations, but most calculator sites are cluttered, force sign-ups and only show the final number.",
    solution:
      "Built one fast, clean home for 111+ calculators across seven categories, with results that update as you type, step-by-step breakdowns, and instant search with Ctrl K.",
    overview:
      "Kitwise Calc covers finance (loans, mortgages, EMI, investing), math, health and fitness, unit conversion, date and time, education and everyday home calculations. Every calculator shows how the answer is worked out, and an accompanying blog explains the ideas behind them.",
    features: [
      "111+ calculators in 7 categories",
      "Instant results as you type",
      "Step-by-step explanation of every answer",
      "Global search with Ctrl K shortcut",
      "Popular calculators: mortgage, loan, EMI, amortization, compound interest",
      "Blog with educational articles",
      "No sign-up needed",
      "Dark / light mode and responsive layout",
    ],
    tech: ["Astro", "React", "TypeScript", "Tailwind CSS", "MDX", "Vercel"],
    liveUrl: "https://all-in-one-calculator-sandy.vercel.app/",
    githubUrl: "https://github.com/ZubairAhmad253/all-in-one-calculator",
  },
];

export type Project = ProjectData;

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
