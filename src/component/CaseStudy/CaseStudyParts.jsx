import { Link } from "react-router-dom";
import card from "../../assets/images/websiteimages/souqhaly/card.webp";
import fitcoach from "../../assets/images/websiteimages/fitcoach.png";
import wrapgo from "../../assets/images/websiteimages/wrapgo.png";
import tourify from "../../assets/images/websiteimages/tourify.png";

export const caseStudies = [
  {
    path: "/souqhaly",
    name: "Souqhaly",
    kind: "Product design + frontend",
    image: card,
    fit: "cover",
  },
  {
    path: "/fitcoach",
    name: "Fit Coach",
    kind: "Product design",
    image: fitcoach,
    fit: "contain",
  },
  {
    path: "/wrapandgo",
    name: "Wrap & Go",
    kind: "Product design",
    image: wrapgo,
    fit: "contain",
  },
  {
    path: "/tourify",
    name: "Tourify",
    kind: "Product design",
    image: tourify,
    fit: "contain",
  },
];

export function BackToProjects() {
  return (
    <Link
      to="/"
      state={{
        scrollTo: "selected-work",
      }}
      className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/30 px-4 py-2 font-[raleway] text-sm font-semibold text-white/90 backdrop-blur transition-colors hover:border-[#d4a30f] hover:text-white"
    >
      <span aria-hidden="true">←</span> All projects
    </Link>
  );
}

export function CaseStudyHero({
  accent,
  eyebrow,
  title,
  summary,
  meta,
  image,
  imageAlt,
  imageNote,
}) {
  return (
    <header
      className="relative overflow-hidden pt-[calc(5.5rem+env(safe-area-inset-top))] md:pt-32"
      style={{
        background: `radial-gradient(70% 60% at 85% 0%, ${accent}55, transparent 65%), radial-gradient(60% 50% at 0% 100%, ${accent}22, transparent 60%), linear-gradient(180deg, #151515 0%, #000 100%)`,
      }}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <BackToProjects />
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-end lg:gap-12">
          <div>
            <p
              className="font-[raleway] text-sm sm:text-base font-semibold uppercase tracking-[0.2em]"
              style={{
                color: accent,
              }}
            >
              {eyebrow}
            </p>
            <h1 className="mt-2 text-6xl sm:text-7xl lg:text-8xl leading-none">
              {title}
            </h1>
            <p className="mt-4 font-[raleway] text-lg sm:text-xl leading-relaxed text-[#e0e0e0]">
              {summary}
            </p>
          </div>
          <dl className="grid grid-cols-2 gap-3 font-[raleway] lg:grid-cols-1">
            {meta.map((item) => (
              <div
                key={item.label}
                className="rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3"
              >
                <dt className="text-xs uppercase tracking-[0.15em] text-[#A9A9A9]">
                  {item.label}
                </dt>
                <dd className="mt-0.5 text-base text-white">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="mt-8 sm:mt-10">
          <img
            src={image}
            alt={imageAlt}
            className="block h-auto w-full rounded-t-2xl sm:rounded-2xl"
          />
          {imageNote && (
            <p className="mt-3 pb-2 font-[raleway] text-sm text-[#8f8f8f]">
              {imageNote}
            </p>
          )}
        </div>
      </div>
    </header>
  );
}

export function NextCaseStudy({ current }) {
  const index = caseStudies.findIndex((study) => study.path === current);
  const next = caseStudies[(index + 1) % caseStudies.length];
  return (
    <nav
      aria-label="More case studies"
      className="mx-auto mt-16 max-w-6xl px-5 sm:px-8"
    >
      <div className="border-t border-[#3a3434] pt-10">
        <Link
          to={next.path}
          className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-[#3a3434] bg-[#0f0f0f] transition-colors hover:border-[#d4a30f] sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
        >
          <div className="relative h-56 bg-[#0a0a0a] sm:h-64">
            <img
              src={next.image}
              alt=""
              loading="lazy"
              className={`absolute inset-0 h-full w-full ${next.fit === "cover" ? "object-cover" : "object-contain p-4"}`}
            />
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-8">
            <p className="font-[raleway] text-sm uppercase tracking-[0.2em] text-[#A9A9A9]">
              Next case study
            </p>
            <p className="mt-2 text-5xl sm:text-6xl leading-none group-hover:text-[#d4a30f]">
              {next.name} <span aria-hidden="true">→</span>
            </p>
            <p className="mt-2 font-[raleway] text-base text-[#bdbdbd]">
              {next.kind}
            </p>
          </div>
        </Link>
        <div className="mt-6">
          <BackToProjects />
        </div>
      </div>
    </nav>
  );
}

export function CaseStudySection({ title, children }) {
  return (
    <section className="border-t border-[#3a3434] pt-8">
      <h2 className="text-4xl sm:text-5xl text-[#d4a30f]">{title}</h2>
      <div className="mt-4 space-y-4 font-[raleway] text-lg leading-relaxed text-[#d0d0d0]">
        {children}
      </div>
    </section>
  );
}
