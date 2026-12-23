import { absoluteUrl, OWNER, SITE_URL } from "@/lib/site";

export const PERSON_ID = `${SITE_URL}/#person`;

/** Person + WebSite nodes — injected once from the root layout. */
export const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": PERSON_ID,
  name: OWNER.name,
  alternateName: ["Ayush", "user-synax", "UserSynax", "Usersynax", "synax"],
  jobTitle: OWNER.role,
  description:
    "Ayush Choudhary (user-synax) is a self-taught full-stack web and Android developer based in New Delhi, India, building and securing realtime web applications.",
  url: SITE_URL,
  image: absoluteUrl("/avatar.jpg"),
  email: OWNER.email,
  telephone: "+91-88263-43179",
  address: {
    "@type": "PostalAddress",
    addressLocality: "New Delhi",
    addressRegion: "Delhi",
    addressCountry: "IN",
  },
  homeLocation: { "@type": "Place", name: "New Delhi, India" },
  knowsAbout: [
    "Full-stack web development",
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
    "Realtime systems",
    "Socket.IO",
    "Application security",
    "System design",
    "Android development",
    "PostgreSQL",
    "MongoDB",
  ],
  hasCredential: [
    {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "Diploma",
      name: "Diploma in Information Technology",
    },
    {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "Internship",
      name: "Full-stack teacher internship at FCIT",
      recognizedBy: { "@type": "Organization", name: "FCIT" },
      dateCreated: "2026",
    },
  ],
  sameAs: [
    "https://github.com/user-synax",
    "https://linkedin.com/in/user-synax",
    "https://x.com/user_synax",
    "https://instagram.com/user_synax",
    "https://peerlist.io/usersynax",
  ],
};

export const WEBSITE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: "synax.me",
  description:
    "Portfolio, writing and freelance services of Ayush Choudhary — full-stack web and Android developer in New Delhi.",
  inLanguage: "en",
  publisher: { "@id": PERSON_ID },
};

export function breadcrumbJsonLd(items: Array<{ name: string; url: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
