import { experience, profile } from "./profile";
import { moreFrontend, projects } from "./projects";
import { pages, SITE_URL } from "./seo";

// Facts about Youssef for Google and AI tools, built from the same data the
// pages show. Only used while building the site.
const PERSON_ID = `${SITE_URL}/#person`;
const SITE_ID = `${SITE_URL}/#website`;

const person = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: profile.name,
  alternateName: "يوسف عاشور",
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/youssef.jpg`,
  jobTitle: ["Frontend Developer", "UI/UX Designer", "Product Designer"],
  description: pages["/"].description,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressCountry: "EG" },
  worksFor: { "@type": "Organization", name: "Souqhaly" },
  knowsAbout: [
    "Frontend development",
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Tailwind CSS",
    "UI/UX design",
    "Product design",
    "Figma",
    "Dashboard design",
    "Arabic and right-to-left (RTL) interfaces",
  ],
  sameAs: [profile.linkedin, profile.github],
};

const website = {
  "@type": "WebSite",
  "@id": SITE_ID,
  url: `${SITE_URL}/`,
  name: profile.name,
  inLanguage: "en",
  publisher: { "@id": PERSON_ID },
};

export function schemaFor(path) {
  const { title, description } = pages[path];
  const url = `${SITE_URL}${path}`;
  const common = {
    url,
    name: title,
    description,
    inLanguage: "en",
    isPartOf: { "@id": SITE_ID },
  };
  const graph =
    path === "/"
      ? [
          {
            "@type": "ProfilePage",
            ...common,
            mainEntity: { "@id": PERSON_ID },
          },
        ]
      : [
          {
            "@type": "Article",
            ...common,
            headline: title.split(" | ")[0],
            image: `${SITE_URL}/og-image.jpg`,
            author: { "@id": PERSON_ID },
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: profile.name,
                item: `${SITE_URL}/`,
              },
              {
                "@type": "ListItem",
                position: 2,
                name: title.split(":")[0].split(" Case Study")[0],
                item: url,
              },
            ],
          },
        ];
  return {
    "@context": "https://schema.org",
    "@graph": [person, website, ...graph],
  };
}

const absolute = (href) => (href.startsWith("/") ? SITE_URL + href : href);

// Plain-text summary for AI tools, served at /llms.txt
export const llmsText = `# ${profile.name}

> ${pages["/"].description}

- Role: Frontend Developer and UI/UX (Product) Designer
- Location: Egypt
- Available for: product design (UI/UX), frontend and hybrid roles, and freelance projects
- Website: ${SITE_URL}/
- CV: ${SITE_URL}${profile.resumeUrl}
- Email: ${profile.email}
- LinkedIn: ${profile.linkedin}
- GitHub: ${profile.github}

## Experience

${experience.map((job) => `- ${job.org}, ${job.role} (${job.period}): ${job.summary}`).join("\n")}

## Projects

${projects.map((item) => `- [${item.name}](${absolute(item.links[0].href)}): ${item.product} ${item.contribution}`).join("\n")}
${moreFrontend.map((item) => `- ${item.name} (${item.type}): ${item.text}`).join("\n")}
`;
