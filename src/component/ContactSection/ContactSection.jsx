import { profile } from "../../data/profile";

const contactLinks = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    external: false,
  },
  {
    label: "LinkedIn",
    value: profile.linkedinLabel,
    href: profile.linkedin,
    external: true,
  },
  {
    label: "GitHub",
    value: profile.githubLabel,
    href: profile.github,
    external: true,
  },
  {
    label: "WhatsApp",
    value: profile.whatsappLabel,
    href: profile.whatsapp,
    external: true,
  },
];

export default function ContactSection() {
  return (
    <section
      id="contact-section"
      aria-labelledby="contact-title"
      className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12 py-16"
    >
      <h2 id="contact-title" className="text-6xl sm:text-7xl lg:text-8xl">
        Contact
      </h2>
      <p className="mt-3 max-w-2xl font-[raleway] text-lg text-[#bdbdbd]">
        Open to product design (UI/UX), frontend and hybrid roles, as well as
        freelance projects. Email is the quickest way to reach me.
      </p>
      <ul className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-2">
        {contactLinks.map((item) => (
          <li key={item.label}>
            <a
              href={item.href}
              {...(item.external
                ? {
                    target: "_blank",
                    rel: "noreferrer",
                  }
                : {})}
              className="group flex h-full flex-col rounded-xl border border-[#3a3434] bg-[#0f0f0f] p-6 transition-colors duration-200 hover:border-[#d4a30f]"
            >
              <span className="font-[raleway] text-base text-[#A9A9A9]">
                {item.label}
              </span>
              <span className="mt-1 break-words font-[raleway] text-[clamp(0.85rem,4.4vw,1.125rem)] sm:text-xl font-semibold text-[#d4a30f] group-hover:underline underline-offset-4 [overflow-wrap:anywhere]">
                {item.value}
              </span>
              {item.external && (
                <span className="sr-only"> (opens in a new tab)</span>
              )}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
