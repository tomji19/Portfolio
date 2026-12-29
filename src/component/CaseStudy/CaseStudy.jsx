import { useState } from "react";
import {
  CaseStudyHero,
  CaseStudySection,
  NextCaseStudy,
} from "./CaseStudyParts";

export default function CaseStudy({
  path,
  accent,
  title,
  summary,
  role,
  tools,
  disciplines,
  hero,
  heroAlt,
  screens,
  problem,
  contribution,
  decisions,
  delivered,
  image,
  imageAlt,
}) {
  const [showBoard, setShowBoard] = useState(false);
  return (
    <article className="pb-16">
      <CaseStudyHero
        accent={accent}
        eyebrow="UX case study"
        title={title}
        summary={summary}
        meta={[
          {
            label: "My role",
            value: role,
          },
          {
            label: "Discipline",
            value: disciplines,
          },
          {
            label: "Tools",
            value: tools,
          },
        ]}
        image={hero}
        imageAlt={heroAlt}
      />
      <section
        aria-labelledby="screens-title"
        className="mx-auto mt-12 max-w-6xl px-5 sm:px-8"
      >
        <h2 id="screens-title" className="text-4xl sm:text-5xl text-[#d4a30f]">
          Key screens
        </h2>
        <ul className="mt-6 space-y-6">
          {screens.map((item) => (
            <li key={item.src}>
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="block h-auto w-full rounded-2xl"
              />
            </li>
          ))}
        </ul>
      </section>
      <div className="mx-auto mt-14 max-w-4xl space-y-12 px-5 sm:px-8">
        <CaseStudySection title="The problem">
          <p>{problem}</p>
        </CaseStudySection>
        <CaseStudySection title="My contribution">
          <ul className="list-disc space-y-2 ps-6 marker:text-[#d4a30f]">
            {contribution.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </CaseStudySection>
        <CaseStudySection title="Key design decisions">
          <ol className="space-y-6">
            {decisions.map((item, index) => (
              <li key={item.title}>
                <h3 className="text-3xl text-white">
                  {index + 1}. {item.title}
                </h3>
                <p className="mt-1">{item.text}</p>
              </li>
            ))}
          </ol>
        </CaseStudySection>
        <CaseStudySection title="What I delivered">
          <p>{delivered}</p>
        </CaseStudySection>
        <section className="border-t border-[#3a3434] pt-8">
          <button
            type="button"
            aria-expanded={showBoard}
            aria-controls="full-board"
            onClick={() => setShowBoard((d) => !d)}
            className="inline-flex items-center gap-2 rounded-full border border-[#3a3434] px-5 py-2.5 font-[raleway] text-base font-semibold text-[#f0c23a] transition-colors hover:border-[#d4a30f]"
          >
            {showBoard
              ? "Hide the full case study board"
              : "View the full case study board"}
            <span aria-hidden="true">{showBoard ? "↑" : "↓"}</span>
          </button>
        </section>
      </div>
      {showBoard && (
        <figure id="full-board" className="mx-auto mt-8 max-w-5xl px-0 sm:px-8">
          <img
            src={image}
            alt={imageAlt}
            loading="lazy"
            className="block h-auto w-full sm:rounded-xl"
          />
        </figure>
      )}
      <NextCaseStudy current={path} />
    </article>
  );
}
