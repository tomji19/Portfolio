import { useState } from "react";
import figma from "../../assets/images/figma.svg";
import reactIcon from "../../assets/images/react.svg";
import nextjs from "../../assets/images/nextjs.png";
import javascript from "../../assets/images/javascript.svg";
import htmlIcon from "../../assets/images/html.svg";
import cssIcon from "../../assets/images/css.png";
import supabase from "../../assets/images/supabase.png";
import firebase from "../../assets/images/firebase.svg";
import tailwindcss from "../../assets/images/tailwindcss.svg";
import bootstrap from "../../assets/images/bootstrap.svg";
import git from "../../assets/images/git.svg";
import github from "../../assets/images/github.svg";
import vercel from "../../assets/images/vercel.svg";
import netlify from "../../assets/images/netlify.svg";
import wordpress from "../../assets/images/wordpress.svg";
import cursor from "../../assets/images/cursor.png";
import claude from "../../assets/images/claude.svg";

const skillGroups = [
  {
    id: "design",
    title: "Product Design",
    intro:
      "From requirements and user flows to high-fidelity screens and handoff.",
    categories: [
      {
        name: "Core",
        skills: [
          {
            name: "Figma",
            icon: figma,
          },
          {
            name: "Adobe XD",
          },
          {
            name: "Wireframing",
          },
          {
            name: "Low & hi-fi prototyping",
          },
          {
            name: "Visual / UI design",
          },
          {
            name: "Interaction design",
          },
        ],
      },
      {
        name: "Products",
        skills: [
          {
            name: "Dashboard & data-table design",
          },
          {
            name: "Mobile app design (iOS & Android)",
          },
          {
            name: "Responsive design",
          },
          {
            name: "Typography & color",
          },
          {
            name: "Bilingual English/Arabic (RTL) layouts",
            accent: true,
          },
        ],
      },
      {
        name: "Structure",
        skills: [
          {
            name: "User flows & task flows",
          },
          {
            name: "Sitemaps",
          },
          {
            name: "User stories & acceptance criteria",
          },
        ],
      },
      {
        name: "Collaboration",
        skills: [
          {
            name: "Developer handoff (Dev Mode)",
          },
          {
            name: "Design reviews & presentations",
          },
          {
            name: "Jira",
          },
        ],
      },
    ],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    intro:
      "Production interfaces with typed data, APIs and reviewed, deployed code.",
    categories: [
      {
        name: "Core",
        skills: [
          {
            name: "React",
            icon: reactIcon,
          },
          {
            name: "Next.js",
            icon: nextjs,
            invert: true,
          },
          {
            name: "TypeScript",
          },
          {
            name: "JavaScript",
            icon: javascript,
          },
          {
            name: "HTML",
            icon: htmlIcon,
          },
          {
            name: "CSS",
            icon: cssIcon,
          },
        ],
      },
      {
        name: "Data & forms",
        skills: [
          {
            name: "TanStack Query & Table",
          },
          {
            name: "REST APIs & OpenAPI",
          },
          {
            name: "react-hook-form & Zod",
          },
          {
            name: "Supabase",
            icon: supabase,
          },
          {
            name: "Firebase",
            icon: firebase,
          },
          {
            name: "LiveKit / WebRTC",
          },
        ],
      },
      {
        name: "UI & styling",
        skills: [
          {
            name: "Tailwind CSS",
            icon: tailwindcss,
          },
          {
            name: "shadcn/ui & Radix UI",
          },
          {
            name: "Bootstrap",
            icon: bootstrap,
          },
          {
            name: "Bilingual English/Arabic (RTL) interfaces",
            accent: true,
          },
        ],
      },
      {
        name: "Tooling & delivery",
        skills: [
          {
            name: "Git",
            icon: git,
          },
          {
            name: "GitHub",
            icon: github,
          },
          {
            name: "Vitest",
          },
          {
            name: "Jenkins CI",
          },
          {
            name: "Vercel",
            icon: vercel,
          },
          {
            name: "Netlify",
            icon: netlify,
          },
          {
            name: "WordPress",
            icon: wordpress,
          },
          {
            name: "Cursor",
            icon: cursor,
          },
          {
            name: "Claude",
            icon: claude,
          },
        ],
      },
    ],
  },
];

function SkillPill({ skill }) {
  return (
    <li
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-[raleway] text-sm sm:text-[0.95rem] ${skill.accent ? "border-[#d4a30f]/70 text-[#f0c23a] font-semibold" : "border-[#3a3434] bg-[#0a0a0a] text-[#e6e6e6]"}`}
    >
      {skill.icon && (
        <img
          src={skill.icon}
          alt=""
          className={`h-4 w-4 flex-shrink-0 object-contain ${skill.invert ? "invert" : ""}`}
        />
      )}
      {skill.name}
    </li>
  );
}

function SkillGroup({ group, open, onToggle }) {
  const [core, ...more] = group.categories;
  const moreCount = more.reduce(
    (total, category) => total + category.skills.length,
    0,
  );
  const moreId = `skills-more-${group.id}`;
  return (
    <div
      role="region"
      aria-labelledby={`skills-${group.id}`}
      className="flex h-full flex-col rounded-xl border border-[#3a3434] bg-[#0f0f0f] p-6 sm:p-8"
    >
      <h3
        id={`skills-${group.id}`}
        className="text-4xl sm:text-5xl text-[#d4a30f]"
      >
        {group.title}
      </h3>
      <p className="mt-2 font-[raleway] text-base sm:text-lg text-[#bdbdbd]">
        {group.intro}
      </p>
      <div className="mt-6">
        <p className="font-[raleway] text-xs uppercase tracking-[0.15em] text-[#8f8f8f]">
          {core.name}
        </p>
        <ul className="mt-2 flex flex-wrap gap-2">
          {core.skills.map((item) => (
            <SkillPill key={item.name} skill={item} />
          ))}
        </ul>
      </div>
      {open && (
        <div id={moreId} className="mt-5 space-y-5">
          {more.map((item) => (
            <div key={item.name}>
              <p className="font-[raleway] text-xs uppercase tracking-[0.15em] text-[#8f8f8f]">
                {item.name}
              </p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {item.skills.map((entry) => (
                  <SkillPill key={entry.name} skill={entry} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
      <button
        type="button"
        aria-expanded={open}
        aria-controls={moreId}
        onClick={onToggle}
        className="mt-auto pt-6 self-start rounded-full font-[raleway] text-sm sm:text-base font-semibold text-[#f0c23a] underline-offset-4 hover:underline"
      >
        {open ? "Show less" : `Show all skills (+${moreCount})`}
      </button>
    </div>
  );
}

export default function LanguageSection() {
  const [open, setOpen] = useState(false);
  return (
    <section
      id="skills-section"
      aria-labelledby="skills-title"
      className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12 py-16"
    >
      <h2 id="skills-title" className="text-6xl sm:text-7xl lg:text-8xl">
        Skills
      </h2>
      <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
        {skillGroups.map((item) => (
          <SkillGroup
            key={item.id}
            group={item}
            open={open}
            onToggle={() => setOpen((isOpen) => !isOpen)}
          />
        ))}
      </div>
    </section>
  );
}
