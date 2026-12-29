import souqhaly from "../assets/images/hero/souqhaly.webp";
import souqhalyPhoneEn from "../assets/images/hero/souqhaly-phone-en.webp";
import souqhalyPhoneAr from "../assets/images/hero/souqhaly-phone-ar.webp";
import drwael from "../assets/images/hero/drwael.webp";
import drwaelPhone from "../assets/images/hero/drwael-phone.webp";
import eacsl from "../assets/images/hero/eacsl.webp";
import eacslPhone from "../assets/images/hero/eacsl-phone.webp";
import nabategypt from "../assets/images/hero/nabategypt.webp";
import nabategyptPhone from "../assets/images/hero/nabategypt-phone.webp";
import techzone from "../assets/images/hero/techzone.webp";
import techzonePhone from "../assets/images/hero/techzone-phone.webp";

// Projects shown on the screens in the hero. "glow" is the light behind them (r, g, b).
export const heroProjects = [
  {
    name: "Souqhaly",
    glow: "212, 130, 15",
    caseStudy: "/souqhaly",
    screen: souqhaly,
    phones: [
      { src: souqhalyPhoneEn, alt: "Souqhaly driver app in English" },
      { src: souqhalyPhoneAr, alt: "Souqhaly driver app in Arabic" },
    ],
  },
  {
    name: "Dr. Wael",
    glow: "40, 120, 140",
    live: "https://drwaeldk.com",
    screen: drwael,
    phones: [{ src: drwaelPhone, alt: "Dr. Wael website on a phone" }],
  },
  {
    name: "EACSL",
    glow: "70, 150, 130",
    live: "https://eacsl.net",
    screen: eacsl,
    phones: [{ src: eacslPhone, alt: "EACSL website on a phone" }],
  },
  {
    name: "Nabat Egypt",
    glow: "50, 140, 80",
    live: "https://nabategypt.vercel.app/",
    screen: nabategypt,
    phones: [{ src: nabategyptPhone, alt: "Nabat Egypt store on a phone" }],
  },
  {
    name: "Tech Zone",
    glow: "80, 80, 230",
    live: "https://techzone-beryl.vercel.app/",
    screen: techzone,
    phones: [{ src: techzonePhone, alt: "Tech Zone store on a phone" }],
  },
];
