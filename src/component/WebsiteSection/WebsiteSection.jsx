import { useState } from "react";
import { Link } from "react-router-dom";
import {
  DESIGN,
  moreFrontend,
  FRONTEND,
  earlierSites,
  projects,
  FILTERS,
} from "../../data/projects";
import Button from "../ui/Button";
import classes from "./WebsiteSection.module.css";

const LINK_LABELS = {
  caseStudy: "Read Case Study",
  live: "View Live Site",
  code: "View Code",
};

function DisciplineTag({ label }) {
  const isDesign = label === DESIGN;
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 font-[raleway] text-xs sm:text-sm font-semibold tracking-wide ${isDesign ? "border-[#d4a30f]/60 text-[#f0c23a]" : "border-white/30 text-white"}`}
    >
      {label}
    </span>
  );
}

function ProjectLink({ link, name }) {
  const label = LINK_LABELS[link.type];
  return link.type === "caseStudy" ? (
    <Button as={Link} to={link.href} size="sm" aria-label={`${label}: ${name}`}>
      {label}
    </Button>
  ) : (
    <Button
      as="a"
      href={link.href}
      target="_blank"
      rel="noreferrer"
      size="sm"
      aria-label={`${label}: ${name} (opens in a new tab)`}
    >
      {label}
    </Button>
  );
}

function ProjectCard({ project, index }) {
  const isContain = project.imageFit === "contain";
  const isHighlight = project.highlight;
  return (
    <li
      className={`${classes.card} ${classes.tabCardSlide} group flex h-full overflow-hidden rounded-xl border bg-[#0f0f0f] transition-colors duration-300 ${isHighlight ? "flex-col border-[#d4a30f]/50 hover:border-[#d4a30f] sm:col-span-2 lg:col-span-3 lg:flex-row" : "flex-col border-[#3a3434] hover:border-[#d4a30f70]"}`}
      style={{
        animationDelay: `${index * 0.06}s`,
      }}
    >
      <div
        className={`relative w-full overflow-hidden bg-[#0a0a0a] ${isHighlight ? "aspect-[16/10] lg:aspect-auto lg:min-h-[26rem] lg:w-[56%] lg:flex-shrink-0" : "aspect-[4/3]"}`}
      >
        <img
          className={`h-full w-full ${isContain ? "object-contain p-4" : `object-cover ${project.imagePosition || "object-center"}`} ${isHighlight ? "lg:absolute lg:inset-0" : ""}`}
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
        />
      </div>
      <div
        className={`flex flex-1 flex-col p-5 sm:p-6 text-left ${isHighlight ? "lg:p-8 lg:justify-center" : ""}`}
      >
        {project.label && (
          <p className="mb-3 font-[raleway] text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] text-[#d4a30f]">
            {project.label}
          </p>
        )}
        <div className="flex flex-wrap items-center gap-2">
          {project.disciplines.map((item) => (
            <DisciplineTag key={item} label={item} />
          ))}
        </div>
        <h3
          className={`mt-4 leading-tight ${isHighlight ? "text-4xl sm:text-5xl" : "text-3xl"}`}
        >
          {project.name}
        </h3>
        <p className="mt-2 font-[raleway] text-base text-[#d9d9d9]">
          {project.product}
        </p>
        <p className="mt-4 font-[raleway] text-base leading-relaxed text-[#bdbdbd]">
          <span className="font-semibold text-white">What I did: </span>
          {project.contribution}
        </p>
        <p className="mt-3 font-[raleway] text-sm text-[#A9A9A9]">
          {project.stack.join(" · ")}
        </p>
        <div
          className={`flex flex-wrap gap-3 pt-5 ${isHighlight ? "" : "mt-auto"}`}
        >
          {project.links.map((item) => (
            <ProjectLink key={item.type} link={item} name={project.name} />
          ))}
        </div>
      </div>
    </li>
  );
}

function MoreWork() {
  return (
    <div className="mt-20">
      <h3 id="more-work-title" className="text-4xl sm:text-5xl">
        More work
      </h3>
      <p className="mt-2 max-w-2xl font-[raleway] text-base sm:text-lg text-[#bdbdbd]">
        More frontend projects, plus earlier websites including WordPress
        builds.
      </p>
      <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
        {moreFrontend.map((item) => (
          <li
            key={item.id}
            className="rounded-xl border border-[#3a3434] bg-[#0f0f0f] p-5 sm:p-6"
          >
            <h4 className="text-3xl leading-tight">{item.name}</h4>
            <div className="mt-2 flex flex-wrap gap-2">
              <DisciplineTag label={DESIGN} />
              <DisciplineTag label={FRONTEND} />
            </div>
            <p className="mt-1 font-[raleway] text-sm text-[#A9A9A9]">
              {item.type}
            </p>
            <p className="mt-3 font-[raleway] text-base leading-relaxed text-[#bdbdbd]">
              {item.text}
            </p>
          </li>
        ))}
      </ul>
      <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {earlierSites.map((item) => (
          <li
            key={item.id}
            className="flex items-center gap-4 rounded-xl border border-[#3a3434] bg-[#0f0f0f] p-3"
          >
            <img
              src={item.image}
              alt=""
              loading="lazy"
              className="h-20 w-20 flex-shrink-0 rounded-md object-cover"
            />
            <div className="min-w-0 flex-1">
              <h4 className="text-2xl leading-tight">{item.name}</h4>
              <p className="font-[raleway] text-sm text-[#A9A9A9]">
                {item.note}
              </p>
              {item.href ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="-mb-3 inline-flex min-h-11 items-center md:mb-0 md:mt-1 md:min-h-0 rounded font-[raleway] text-sm font-semibold text-[#f0c23a] underline-offset-4 hover:underline"
                >
                  View Live Site
                  <span className="sr-only">
                    {" "}
                    for {item.name} (opens in a new tab)
                  </span>
                </a>
              ) : (
                <p className="mt-1 font-[raleway] text-sm text-[#8f8f8f]">
                  Currently offline
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function WebsiteSection() {
  const [filter, setFilter] = useState("All");
  const visibleProjects =
    filter === "All"
      ? projects
      : projects.filter((item) => item.disciplines.includes(filter));
  return (
    <section
      id="selected-work"
      aria-labelledby="selected-work-title"
      className="relative mx-auto max-w-7xl px-4 sm:px-8 lg:px-12 py-8"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-[raleway] text-xl text-[#A9A9A9]">Projects</p>
          <h2
            id="selected-work-title"
            className="text-6xl sm:text-7xl lg:text-8xl leading-none"
          >
            Selected Work
          </h2>
          <p className="mt-3 max-w-2xl font-[raleway] text-base sm:text-lg text-[#bdbdbd]">
            Product design and frontend projects, with my role on each one.
          </p>
        </div>
        <div
          role="group"
          aria-label="Filter projects by discipline"
          className="-mx-4 flex w-[calc(100%+2rem)] flex-nowrap overflow-x-auto border-b border-[#3a3434] px-4 sm:mx-0 sm:w-auto sm:px-0 lg:w-auto"
        >
          {FILTERS.map((item) => (
            <Button
              key={item}
              type="button"
              variant={filter === item ? "tab-active" : "tab"}
              className="flex-shrink-0 whitespace-nowrap !px-4 sm:!px-6 !text-[1.1rem] sm:!text-[1.3rem]"
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
            >
              {item}
            </Button>
          ))}
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        {filter === "All"
          ? `Showing all ${visibleProjects.length} projects`
          : `Showing ${visibleProjects.length} ${filter} projects`}
      </p>
      <ul
        key={filter}
        className={`${classes.container} mt-10 grid max-w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7`}
      >
        {visibleProjects.map((item, index) => (
          <ProjectCard key={item.id} project={item} index={index} />
        ))}
      </ul>
      <MoreWork />
    </section>
  );
}
