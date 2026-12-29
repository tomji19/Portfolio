import { profile } from "../../data/profile";

export default function Footer() {
  return (
    <footer
      dir="ltr"
      className="px-6 pt-7 md:pt-10 pb-36 md:pb-10 border-t border-[#3a3434]"
    >
      <div className="flex flex-col items-center gap-2 md:gap-4 text-center">
        <ul className="flex flex-wrap justify-center gap-x-4 md:gap-x-6 gap-y-2 font-[raleway] text-base">
          <li>
            <a
              className="inline-flex min-h-11 items-center px-1 md:min-h-0 md:px-0 text-[#d9d9d9] underline-offset-4 hover:text-[#d4a30f] hover:underline rounded"
              href={`mailto:${profile.email}`}
            >
              Email
            </a>
          </li>
          <li>
            <a
              className="inline-flex min-h-11 items-center px-1 md:min-h-0 md:px-0 text-[#d9d9d9] underline-offset-4 hover:text-[#d4a30f] hover:underline rounded"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </li>
          <li>
            <a
              className="inline-flex min-h-11 items-center px-1 md:min-h-0 md:px-0 text-[#d9d9d9] underline-offset-4 hover:text-[#d4a30f] hover:underline rounded"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </li>
        </ul>
        <p className="font-[raleway] text-sm sm:text-base text-[#A9A9A9]">
          <bdi>All rights reserved</bdi>{" "}
          <bdi>© {/* @__PURE__ */ new Date().getFullYear()} Youssef Ashour</bdi>
        </p>
      </div>
    </footer>
  );
}
