import certificate2 from "../../assets/images/certificate2.png";
import certificate3 from "../../assets/images/certificate3.png";
import youssefPortrait from "../../assets/images/youssef-portrait.webp";
import { experience, internships } from "../../data/profile";

const certifications = [
  {
    title: "Create High-Fidelity Designs and Prototypes in Figma",
    issuer: "Google · Coursera",
    date: "Jul 2023",
    tag: "Product Design",
    image: certificate2,
    verify: "https://coursera.org/verify/6WQZXWHUHCC8",
  },
  {
    title: "Frontend Development Diploma",
    issuer: "Route IT Training Center",
    date: "Sep 2024",
    tag: "Frontend",
    image: certificate3,
    verify: null,
  },
];

function ExperienceList({ items }) {
  return (
    <ul className="grid gap-5 md:grid-cols-2">
      {items.map((item) => (
        <li
          key={item.org}
          className="rounded-xl border border-[#3a3434] bg-[#0f0f0f] p-6 sm:p-7 text-left"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h4 className="text-3xl leading-tight">{item.org}</h4>
            {item.period && (
              <span className="font-[raleway] text-sm uppercase tracking-[0.15em] text-[#d4a30f]">
                {item.period}
              </span>
            )}
          </div>
          <p className="mt-1 font-[raleway] text-base text-white">
            {item.role}
          </p>
          <p className="mt-4 font-[raleway] text-base sm:text-lg leading-relaxed text-[#bdbdbd]">
            {item.summary}
          </p>
        </li>
      ))}
    </ul>
  );
}

export default function AboutSection() {
  return (
    <section
      id="about-section"
      aria-labelledby="about-title"
      className="px-4 sm:px-8 md:px-16 py-16 sm:py-20 w-full overflow-x-hidden"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-14">
          <div className="mx-auto w-full max-w-[18rem] sm:max-w-[20rem] lg:max-w-none">
            <img
              src={youssefPortrait}
              alt="Portrait of Youssef Ashour"
              width="720"
              height="720"
              loading="lazy"
              className="block aspect-square w-full rounded-2xl border border-[#3a3434] object-cover object-top lg:aspect-auto lg:h-full"
            />
          </div>
          <div className="flex flex-col items-center justify-center gap-4 text-center lg:items-start lg:text-left">
            <p className="text-xl sm:text-2xl font-[raleway] text-[#A9A9A9]">
              About me
            </p>
            <h2 id="about-title" className="text-5xl sm:text-6xl lg:text-7xl">
              Youssef Ashour
            </h2>
            <div className="mt-2 max-w-3xl space-y-5 font-[raleway] text-lg sm:text-xl leading-relaxed text-[#bdbdbd]">
              <p>
                I'm a{" "}
                <span className="text-[#d4a30f]">product designer (UI/UX)</span>{" "}
                and <span className="text-[#d4a30f]">frontend developer</span>{" "}
                based in Egypt. I take features from requirements and user flows to Figma
                designs to shipped, reviewed code: admin dashboards, ERP
                systems, ticketing workflows and B2B portals.
              </p>
              <p>
                I work closely with business analysts and backend teams, and I
                aim for clean, simple interfaces people understand at first
                glance.
              </p>
              <p>
                Much of my work is bilingual. I design and build for English
                (LTR) and Arabic (<span className="text-[#d4a30f]">RTL</span>)
                from the start, rather than mirroring a finished layout at the
                end.
              </p>
            </div>
          </div>
        </div>
        <div className="mt-14">
          <h3 className="mb-6 text-center lg:text-left text-4xl sm:text-5xl">
            Experience
          </h3>
          <ExperienceList items={experience} />
        </div>
        <div className="mt-12">
          <h3 className="mb-6 text-center lg:text-left text-4xl sm:text-5xl">
            Certifications
          </h3>
          <ul className="grid items-stretch gap-5 md:grid-cols-2">
            {certifications.map((item) => (
              <li
                key={item.title}
                className="flex h-full flex-col overflow-hidden rounded-xl border border-[#3a3434] bg-[#0f0f0f] text-left lg:flex-row lg:items-center"
              >
                <a
                  href={item.image}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-44 w-full flex-shrink-0 items-center justify-center bg-[#1a1a1a] p-4 sm:h-52 lg:h-full lg:min-h-[11rem] lg:w-48 lg:self-stretch"
                >
                  <img
                    src={item.image}
                    alt={`${item.title} certificate`}
                    loading="lazy"
                    className="max-h-full max-w-full rounded-md object-contain shadow-lg"
                  />
                  <span className="sr-only">
                    {" "}
                    (open full certificate in a new tab)
                  </span>
                </a>
                <div className="flex min-w-0 flex-1 flex-col p-5 sm:p-6">
                  <p className="font-[raleway] text-xs font-semibold uppercase tracking-[0.15em] text-[#d4a30f]">
                    {item.tag}
                  </p>
                  <h4 className="mt-1 font-[raleway] text-base sm:text-lg font-semibold leading-snug text-white">
                    {item.title}
                  </h4>
                  <p className="mt-1 font-[raleway] text-sm text-[#A9A9A9]">
                    <span className="whitespace-nowrap">{item.issuer}</span> ·{" "}
                    <span className="whitespace-nowrap">{item.date}</span>
                  </p>
                  <div className="-mb-3 mt-1 md:mb-0 md:mt-3 flex flex-wrap gap-x-5 gap-y-1 font-[raleway] text-sm font-semibold">
                    <a
                      href={item.image}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-11 items-center md:min-h-0 rounded text-[#f0c23a] underline-offset-4 hover:underline"
                    >
                      View certificate
                    </a>
                    {item.verify && (
                      <a
                        href={item.verify}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-11 items-center md:min-h-0 rounded text-[#f0c23a] underline-offset-4 hover:underline"
                      >
                        Verify on Coursera
                      </a>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
        {internships.length > 0 && (
          <div className="mt-12">
            <h3 className="mb-6 text-center lg:text-left text-4xl sm:text-5xl">
              Internships
            </h3>
            <ExperienceList items={internships} />
          </div>
        )}
      </div>
    </section>
  );
}
