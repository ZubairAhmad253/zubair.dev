import { Building2, CarFront, FileText } from "lucide-react";

// Real projects only. Results describe what the finished product does, never invented numbers.
export const caseStudies = [
  {
    slug: "bangash-real-estate",
    icon: Building2,
    title: "Bangash Real Estate",
    challenge:
      "A property agency in Rawalpindi and Islamabad needed listings that are easy to search, and a way to update them without a developer.",
    solution:
      "Built a fast static website with Astro, plus a private admin panel on Supabase for properties, leads, projects and reviews.",
    result: "The team can publish its own listings, and the website rebuilds itself with the new content.",
    approach: [
      {
        title: "Two products, one system",
        text: "Visitors need speed and the team needs control. The public site is static, and the admin panel is a separate, private area connected to the same data.",
      },
      {
        title: "Make properties easy to find",
        text: "Search works by buy or rent, type and location. Every property has its own page with photos, videos and details.",
      },
      {
        title: "Shorten the path to a conversation",
        text: "Any listing can be asked about on WhatsApp in one tap. The contact form saves the lead in the admin panel and sends an email.",
      },
      {
        title: "Give the team safe access",
        text: "Separate roles for the owner and for editors. When content changes, the site rebuilds automatically.",
      },
      {
        title: "Build for local search",
        text: "Area, city and service pages, property guides and a marla calculator answer what local buyers look for.",
      },
    ],
    deliverables: [
      "Property website with search",
      "Admin panel with user roles",
      "Lead capture by form and WhatsApp",
      "Local SEO landing pages and guides",
    ],
    tech: ["Astro", "TypeScript", "Preact", "Supabase", "Vercel"],
    relatedProject: "bangash-real-estate",
  },
  {
    slug: "badrgo",
    icon: CarFront,
    title: "BadrGo",
    challenge:
      "A ride-hailing brand in Qatar needed one website that explains its booking options to riders, recruits drivers and works in English and Arabic.",
    solution:
      "Built a bilingual WordPress site with a section for every booking type, app download buttons, and pages for drivers, support and careers.",
    result: "Riders and drivers each have a clear path on one live website, in their own language.",
    approach: [
      {
        title: "Separate the audiences",
        text: "Riders want to book and drivers want to join. Each group has its own path instead of one long page for everyone.",
      },
      {
        title: "Explain every way to book",
        text: "Hourly, monthly and advance bookings, extra stops and pick-ups from Hamad International Airport are each shown as a simple feature.",
      },
      {
        title: "Treat Arabic as a full version",
        text: "The Arabic site reads right to left, so the layout follows the language and not only the text.",
      },
      {
        title: "Answer doubts early",
        text: "A “Why BadrGo” section, FAQs and support pages cover safety, licensing and common questions.",
      },
    ],
    deliverables: [
      "English and Arabic website",
      "Feature sections for each booking type",
      "Driver partner sign-up",
      "Support, careers and FAQ pages",
    ],
    tech: ["WordPress", "Elementor", "PHP", "Bilingual EN / AR"],
    relatedProject: "badrgo",
  },
  {
    slug: "kitwise-resume",
    icon: FileText,
    title: "Kitwise Resume",
    challenge: "Most resume builders push sign-ups, add watermarks or lock the PDF download behind a paywall.",
    solution:
      "Built a free resume builder that runs in the browser: 20 templates, CV import, a live preview and print-ready PDF export.",
    result: "Anyone can make and download a resume without an account, and their data never leaves the browser.",
    approach: [
      {
        title: "Private by design",
        text: "Everything happens on the visitor's own device. There is no account to create and no resume stored on a server.",
      },
      {
        title: "Templates for real professions",
        text: "20 templates follow how recruiters read a resume in fields such as software, healthcare, finance and logistics.",
      },
      {
        title: "Start from what people already have",
        text: "An existing PDF or Word CV can be uploaded to fill the editor, using pdf.js and text recognition with Tesseract.js.",
      },
      {
        title: "Get the PDF right",
        text: "Clean page breaks, selectable text that applicant tracking systems can read, and A4, US Letter or Legal paper.",
      },
    ],
    deliverables: [
      "Resume editor with live preview",
      "20 field-specific templates",
      "PDF and Word CV import",
      "ATS-friendly PDF export",
    ],
    tech: ["Astro", "React", "TypeScript", "Tailwind CSS", "pdf.js", "Tesseract.js"],
    relatedProject: "kitwise-resume",
  },
];

export type CaseStudy = (typeof caseStudies)[number];

export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}
