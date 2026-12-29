import card from "../assets/images/websiteimages/souqhaly/card.webp";
import drwaelCover from "../assets/images/websiteimages/drwael-cover.webp";
import eacslCover from "../assets/images/websiteimages/eacsl-cover.webp";
import nabategyptCover from "../assets/images/websiteimages/nabategypt-cover.webp";
import techzoneCover from "../assets/images/websiteimages/techzone-cover.webp";
import fitcoach from "../assets/images/websiteimages/fitcoach.png";
import wrapgo from "../assets/images/websiteimages/wrapgo.png";
import tourify from "../assets/images/websiteimages/tourify.png";
import atomclothingCard from "../assets/images/websiteimages/atomclothing-card.webp";
import mechanichubCard from "../assets/images/websiteimages/mechanichub-card.webp";
import hotelbookersCard from "../assets/images/websiteimages/hotelbookers-card.webp";
import livinglightly from "../assets/images/websiteimages/livinglightly.png";
import fablousmeno from "../assets/images/websiteimages/fablousmeno.png";
import quantstrats from "../assets/images/websiteimages/quantstrats.png";

export const DESIGN = "Product Design";

export const FRONTEND = "Frontend";

export const projects = [
  {
    id: "souqhaly",
    name: "Souqhaly",
    label: "Featured · Current role",
    product:
      "Egyptian platform that provides professional, insured drivers to individuals and companies, with an admin dashboard, a B2B portal and mobile apps.",
    contribution:
      "I design the full product in Figma (admin dashboard, B2B portal, driver app) and develop the production admin dashboard, shipping ticketing & claims, user management and analytics, in English and Arabic (RTL).",
    disciplines: [DESIGN, FRONTEND],
    stack: ["Figma", "React", "Next.js", "TypeScript", "REST APIs", "RTL"],
    image: card,
    imageAlt:
      "Souqhaly B2B portal Schedule Trips page in a browser, with the driver app check-in screen in English and Arabic on two phones",
    imageFit: "cover",
    highlight: true,
    links: [
      {
        type: "caseStudy",
        href: "/souqhaly",
      },
    ],
  },
  {
    id: "drwael",
    name: "Dr. Wael A. Al-Dakroury",
    label: "Featured · Client project",
    product:
      "Professional website for a speech-language pathologist, presenting his services and expertise, with an admin dashboard behind it.",
    contribution:
      "Designed the site's UI/UX and built it in React and Tailwind CSS with Supabase, plus an admin dashboard for content and services, with attention to performance and SEO.",
    disciplines: [DESIGN, FRONTEND],
    stack: ["Figma", "React", "Tailwind CSS", "Supabase", "Vercel"],
    image: drwaelCover,
    imageAlt: "Dr. Wael Al-Dakroury website home page on a laptop and a phone",
    imageFit: "cover",
    highlight: true,
    links: [
      {
        type: "live",
        href: "https://drwaeldk.com",
      },
    ],
  },
  {
    id: "eacsl",
    name: "EACSL",
    product:
      "Web app for a speech-language pathology association, with events, memberships and a conference schedule.",
    contribution:
      "Designed the UI/UX and built the web app in React and Tailwind CSS with Supabase, including an admin dashboard for content, events, memberships and resources.",
    disciplines: [DESIGN, FRONTEND],
    stack: ["Figma", "React", "Tailwind CSS", "Supabase", "Netlify"],
    image: eacslCover,
    imageAlt:
      "EACSL website home page with a workshop announcement, on a laptop and a phone",
    imageFit: "cover",
    links: [
      {
        type: "live",
        href: "https://eacsl.net",
      },
    ],
  },
  {
    id: "nabat",
    name: "Nabat Egypt",
    product:
      "Online plant shop with categories, product listings and delivery.",
    contribution:
      "Designed the experience in Figma and built it with React and Tailwind CSS on Supabase, plus a full admin dashboard for products, content and site operations.",
    disciplines: [DESIGN, FRONTEND],
    stack: ["Figma", "React", "Tailwind CSS", "Supabase", "Vercel"],
    image: nabategyptCover,
    imageAlt: "Nabat Egypt plant shop home page on a laptop and a phone",
    imageFit: "cover",
    links: [
      {
        type: "live",
        href: "https://nabategypt.vercel.app/",
      },
    ],
  },
  {
    id: "techzone",
    name: "Tech Zone",
    product:
      "Electronics e-commerce store with product categories and featured offers.",
    contribution:
      "Designed the UI/UX and built it full stack: React and Tailwind CSS on the frontend, with a Python (Flask) and MySQL backend.",
    disciplines: [DESIGN, FRONTEND],
    stack: ["Figma", "React", "Tailwind CSS", "Flask", "MySQL"],
    image: techzoneCover,
    imageAlt:
      "Tech Zone store home page with a featured console and categories, on a laptop and a phone",
    imageFit: "cover",
    links: [
      {
        type: "live",
        href: "https://techzone-beryl.vercel.app/",
      },
    ],
  },
  {
    id: "fitcoach",
    name: "Fit Coach",
    product:
      "Mobile fitness app for workout plans, challenges and progress tracking.",
    contribution:
      "Designed the app in Figma as UI/UX designer: onboarding, home dashboard, workout flows, progress analytics and the style guide.",
    disciplines: [DESIGN],
    stack: ["Figma", "Mobile UI", "Style guide"],
    image: fitcoach,
    imageAlt: "Fit Coach mobile app welcome screen shown on a phone",
    imageFit: "contain",
    links: [
      {
        type: "caseStudy",
        href: "/fitcoach",
      },
    ],
  },
  {
    id: "wrapgo",
    name: "Wrap & Go",
    product:
      "Food-ordering mobile app with customizable meals, checkout and order history.",
    contribution:
      "Designed the app in Figma as UI/UX designer: sign-up and login, menu with ingredient customization, cart, payment and reorder flows, plus the style guide.",
    disciplines: [DESIGN],
    stack: ["Figma", "Mobile UI", "Style guide"],
    image: wrapgo,
    imageAlt: "Wrap & Go mobile app welcome screen shown on a phone",
    imageFit: "contain",
    links: [
      {
        type: "caseStudy",
        href: "/wrapandgo",
      },
    ],
  },
  {
    id: "tourify",
    name: "Tourify",
    product:
      "Mobile marketplace where travelers discover and book trips from travel agencies.",
    contribution:
      "Designed the app in Figma as UI/UX designer: trip discovery, trip details with day-by-day schedules, bookings, agency listings and the style guide.",
    disciplines: [DESIGN],
    stack: ["Figma", "Mobile UI", "Style guide"],
    image: tourify,
    imageAlt: "Tourify mobile app welcome screen shown on a phone",
    imageFit: "contain",
    links: [
      {
        type: "caseStudy",
        href: "/tourify",
      },
    ],
  },
];

export const earlierSites = [
  {
    id: "atom",
    name: "Atom Clothing",
    note: "WordPress e-commerce",
    image: atomclothingCard,
    href: "https://atomclothing.dreamhosters.com",
  },
  {
    id: "mechanichub",
    name: "Mechanic Hub",
    note: "WordPress",
    image: mechanichubCard,
    href: "https://mechanichub.dreamhosters.com",
  },
  {
    id: "hotelbookers",
    name: "Hotel Bookers",
    note: "WordPress",
    image: hotelbookersCard,
    href: "https://hotelbookers.dreamhosters.com",
  },
  {
    id: "livinglightly",
    name: "Living Lightly",
    note: "WordPress e-commerce",
    image: livinglightly,
    href: null,
  },
  {
    id: "fablousmeno",
    name: "Fabulous Menopause",
    note: "WordPress",
    image: fablousmeno,
    href: null,
  },
  {
    id: "quantstrats",
    name: "Quant Strats",
    note: "WordPress",
    image: quantstrats,
    href: null,
  },
];

export const moreFrontend = [
  {
    id: "binsaadan",
    name: "Bin Saadan",
    type: "Enterprise management platform (ERP)",
    text: "Bilingual (English/Arabic) ERP: UI/UX and frontend in React, TypeScript and Next.js, covering dashboards, procurement workflows and real-time features over REST APIs.",
  },
  {
    id: "streamore",
    name: "Streamore",
    type: "Live streaming platform",
    text: "Live streaming for media channels: UI/UX and frontend for a real-time broadcast studio, multi-platform RTMP streaming, guest invites, live chat and WebRTC via LiveKit.",
  },
];

export const FILTERS = ["All", DESIGN, FRONTEND];
