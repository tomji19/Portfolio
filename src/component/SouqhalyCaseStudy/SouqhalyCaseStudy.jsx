import {
  CaseStudyHero,
  CaseStudySection,
  NextCaseStudy,
} from "../CaseStudy/CaseStudyParts";
import cover from "../../assets/images/websiteimages/souqhaly/cover.webp";
import scheduling from "../../assets/images/websiteimages/souqhaly/scheduling.webp";
import arabic from "../../assets/images/websiteimages/souqhaly/arabic.webp";
import driverApp from "../../assets/images/websiteimages/souqhaly/driver-app.webp";
import driversCompany from "../../assets/images/websiteimages/souqhaly/drivers-company.webp";

function Figure({ src, alt, caption }) {
  return (
    <figure>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="block h-auto w-full rounded-2xl"
      />
      <figcaption className="mt-3 font-[raleway] text-sm sm:text-base text-[#A9A9A9]">
        {caption}
      </figcaption>
    </figure>
  );
}

function RoleCard({ label, title, items }) {
  return (
    <div className="flex flex-col rounded-xl border border-[#3a3434] bg-[#0f0f0f] p-6 sm:p-7">
      <p className="font-[raleway] text-sm uppercase tracking-[0.15em] text-[#A9A9A9]">
        {label}
      </p>
      <h3 className="mt-1 text-3xl sm:text-4xl text-white">{title}</h3>
      <ul className="mt-4 list-disc space-y-2 ps-5 font-[raleway] text-base sm:text-lg leading-relaxed text-[#d0d0d0] marker:text-[#d4a30f]">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function FlowStep({ title, children }) {
  return (
    <li>
      <h3 className="text-3xl text-white">{title}</h3>
      <p className="mt-1">{children}</p>
    </li>
  );
}

export default function SouqhalyCaseStudy() {
  return (
    <article className="pb-16">
      <CaseStudyHero
        accent="#f7871c"
        eyebrow="Product design + frontend case study"
        title="Souqhaly"
        summary="An Egyptian platform that provides trained, professional drivers, with insurance on every trip, for individuals and companies. I design the full product in Figma, across the admin dashboard, the B2B portal and the mobile apps, and I develop the production admin dashboard in React, Next.js and TypeScript."
        meta={[
          {
            label: "My role",
            value: "UI/UX Designer & Frontend Developer",
          },
          {
            label: "Since",
            value: "October 2026",
          },
          {
            label: "Products",
            value: "Admin dashboard, B2B portal, mobile apps",
          },
          {
            label: "Stack",
            value: "Figma · React · Next.js · TypeScript",
          },
        ]}
        image={cover}
        imageAlt="Souqhaly product overview: the B2B portal Schedule Trips page in a browser window, with the driver app check-in screen in English and Arabic on two phones"
        imageNote="All screens show sample data."
      />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mt-14 space-y-14">
          <CaseStudySection title="Problem and users">
            <p>
              Companies that use Souqhaly drivers need one place to plan trips
              and manage the drivers and cars assigned to them, with each branch
              kept separate. Company admins, Souqhaly's operations team and the
              drivers each see the same work from a different side, so the
              product has to keep them in sync without showing anyone more than
              they need.
            </p>
            <ul className="list-disc space-y-2 ps-6 marker:text-[#d4a30f]">
              <li>
                <span className="text-white">Company admins</span> schedule
                trips, book drivers and manage their fleet and sub-accounts in
                the B2B portal.
              </li>
              <li>
                <span className="text-white">Souqhaly operations</span> manage
                every company, assign drivers and handle tickets and claims in
                the admin dashboard.
              </li>
              <li>
                <span className="text-white">Drivers</span> check in at the
                company site, hand over the car and run trips from the app.
              </li>
            </ul>
          </CaseStudySection>
          <section className="border-t border-[#3a3434] pt-8">
            <h2 className="text-4xl sm:text-5xl text-[#d4a30f]">
              My role: design and build
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
              <RoleCard
                label="Product design"
                title="In Figma"
                items={[
                  "The full product experience for the admin dashboard, the B2B portal and the mobile apps.",
                  "From wireframes and user flows to developer handoff, aligned with Jira acceptance criteria.",
                  "B2B portal: Company, Schedule Trips, Drivers, Fleet Management and a 4-step company onboarding.",
                  "Driver app flows: check-in, car handover, overtime, replacement and vehicle defects, in English and Arabic.",
                ]}
              />
              <RoleCard
                label="Frontend development"
                title="In production"
                items={[
                  "I develop the production admin dashboard with React, Next.js and TypeScript.",
                  "Shipped features include ticketing and claims, user management and analytics.",
                  "REST API integration and Arabic/English RTL support.",
                  "Code reviews and CI/CD, working in an Agile/Scrum team.",
                ]}
              />
            </div>
          </section>
          <CaseStudySection title="Key flow: scheduling a trip">
            <p>
              Scheduling is the screen company admins live in, so I designed it
              around one question: what still needs my attention today?
            </p>
            <ol className="space-y-6">
              <FlowStep title="Fix problems from the table">
                Trips without a driver show a “Choose driver” action right in
                the row. It lists only drivers who are free at that time, with
                their rating, so the admin assigns a driver without opening the
                trip.
              </FlowStep>
              <FlowStep title="Status at a glance">
                Each trip carries one clear status, from Needs a driver to Done
                or Cancelled, and rescheduled trips show their old time, so
                nothing is missed when plans change.
              </FlowStep>
              <FlowStep title="Only the right cars and drivers">
                Every driver and car belongs to one company account. A new trip
                only offers that account's cars and drivers, and when several
                accounts are selected, lists split into one table per account.
              </FlowStep>
            </ol>
          </CaseStudySection>
          <Figure
            src={scheduling}
            alt="Two B2B portal screens: choosing a free driver from a trip row, and the New trip form with pickup, destination, car and driver"
            caption="Assigning a driver from the trip row, and creating a new trip with the account's own cars and drivers."
          />
          <CaseStudySection title="Built for Arabic, not mirrored">
            <p>
              Every screen works in Arabic as well as English, switched from the
              top bar. Layout, navigation, tables and tags all run right to
              left, and Egyptian number plates show their Arabic letters
              correctly in both languages.
            </p>
          </CaseStudySection>
          <Figure
            src={arabic}
            alt="Fleet Management page in Arabic laid out right to left, next to the Arabic driver app message explaining why check-in is blocked"
            caption="Arabic (RTL): Fleet Management with plates, papers and insurance class per car, and the driver app's blocked check-in message."
          />
          <CaseStudySection title="The driver app">
            <p>
              On the driver side, I designed the flows that connect drivers to
              company work: checking in at the company site, photographing the
              car at handover, and clear screens that explain why a driver can't
              check in (for example outside the site area or without active
              Souqhaly cover) and what to do next.
            </p>
          </CaseStudySection>
          <Figure
            src={driverApp}
            alt="Four driver app screens on phones: check-in at the site and car handover photos in English, then check-in and a cannot check in message in Arabic"
            caption="Driver check-in in English and Arabic: at the site, car handover photos, and a clear blocked state."
          />
          <Figure
            src={driversCompany}
            alt="Drivers page with dedicated and pool drivers and their status, and the Company details page with billing, contract and sub-accounts"
            caption="Drivers and Company details: who is available right now, plus billing, contract dates and sub-accounts."
          />
        </div>
      </div>
      <NextCaseStudy current="/souqhaly" />
    </article>
  );
}
