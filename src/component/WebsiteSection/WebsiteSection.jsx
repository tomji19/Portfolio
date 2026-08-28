import { useState } from "react";
import classes from "./WebsiteSection.module.css";
import Button from "../ui/Button";
import atomclothing from "../../assets/images/websiteimages/atomclothing.png";
import cozyinside from "../../assets/images/websiteimages/cozyinside.png";
import eacsl from "../../assets/images/websiteimages/eacsl.png";
import nabategypt from "../../assets/images/websiteimages/nabategypt.png";
import livinglightly from "../../assets/images/websiteimages/livinglightly.png";
import fablousmeno from "../../assets/images/websiteimages/fablousmeno.png";
import quantstrats from "../../assets/images/websiteimages/quantstrats.png";
import mechanichub from "../../assets/images/websiteimages/mechanichub.png";
import hotelbookers from "../../assets/images/websiteimages/hotelbookers.png";
import drwael from "../../assets/images/websiteimages/drwael.png";
import fitcoach from "../../assets/images/websiteimages/fitcoach.png";
import tourify from "../../assets/images/websiteimages/tourify.png";
import wrapgo from "../../assets/images/websiteimages/wrapgo.png";
import techzone from "../../assets/images/websiteimages/techzone.png";

const driveEmbed = (fileId) =>
  `https://drive.google.com/file/d/${fileId}/preview?hl=en`;

const aiVideoIds = [
  "1IOHLFg56RzKpOLjTqMZKgReh4tyHrRQY",
  "1RuyolmZMfc-HV1TC5BjHzt8iykYZS8Zt",
  "1Ld8jVQvZcvV8g_PCdzQ4rp4z4wLIkJku",
  "1l3NOKKmQs_Wog5-VcNwq2ffXq1EILVas",
];

function AiVideoPlayer({ fileId, name }) {
  return (
    <div className={classes.driveEmbedWrap}>
      <iframe
        title={name}
        className={classes.driveEmbedFrame}
        src={driveEmbed(fileId)}
        allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}

export default function WebsiteSection() {
  const [activeCategory, setActiveCategory] = useState("websites");

  const websites = [
    {
      id: 1,
      name: "Dr. Wael A.Al-Dakroury",
      src: drwael,
      url: "https://drwaeldk.com",
      description:
        "Tailwind CSS, React.js, Javascript(ES6+), Vercel, Supabase",
    },
    {
      id: 2,
      name: "EACSL",
      src: eacsl,
      url: "https://eacsl.net",
      description:
        "Tailwind CSS, React.js, Javascript(ES6+), Netlify, Supabase, Hostinger",
    },
    {
      id: 3,
      name: "Tech Zone",
      src: techzone,
      url: "https://teechzone.dreamhosters.com",
      description: "Tailwind CSS, React.js, Javascript(ES6+), Python, Flask, SQL, Dreamhost",
    },
    {
      id: 4,
      name: "Nabat Egypt",
      src: nabategypt,
      url: "https://nabategypt.vercel.app/",
      description:
        "Tailwind CSS, React.js, Javascript(ES6+), Vercel, Supabase",
    },
    {
      id: 5,
      name: "Atom Clothing Ecommerce Website",
      src: atomclothing,
      url: "https://atomclothing.dreamhosters.com",
      description: "Wordpress",
    },
    {
      id: 6,
      name: "Mechanic Hub",
      src: mechanichub,
      description: "Wordpress",
      url: "https://mechanichub.dreamhosters.com",
    },
    {
      id: 7,
      name: "Hotel Bookers",
      src: hotelbookers,
      description: "Wordpress",
      url: "https://hotelbookers.dreamhosters.com",
    },
    {
      id: 8,
      name: "Living Lightly Ecommerce Website",
      src: livinglightly,
      url: "https://livinglight.dreamhosters.com",
      description: "Wordpress",
    },
    {
      id: 9,
      name: "Fablousmeno",
      src: fablousmeno,
      description: "Wordpress",
      url: "https://fabulousmenopause.com/",
    },
    {
      id: 10,
      name: "Quant Strats",
      src: quantstrats,
      description: "Wordpress",
      url: "https://quantstrats.tech/",
    },
  ];
  const uiux = [
    {
      id: 1,
      name: "Fit Coach",
      description: "Figma",
      src: fitcoach,
      url: "/fitcoach",
    },
    {
      id: 2,
      name: "Tourify",
      description: "Figma",
      src: tourify,
      url: "/tourify",
    },
    {
      id: 3,
      name: "Wrap & Go",
      description: "Figma",
      src: wrapgo,
      url: "/wrapandgo",
    },
  ];
  const aiVideos = [
    {
      id: 1,
      name: "AI Video 01",
      fileId: aiVideoIds[0],
    },
    {
      id: 2,
      name: "AI Video 02",
      fileId: aiVideoIds[1],
    },
    {
      id: 3,
      name: "AI Video 03",
      fileId: aiVideoIds[2],
    },
    {
      id: 4,
      name: "AI Video 04",
      fileId: aiVideoIds[3],
    },
  ];

  const displayedItems =
    activeCategory === "websites"
      ? websites
      : activeCategory === "uiux"
      ? uiux
      : aiVideos;

  return (
    <>
      <section className="px-4 sm:px-8 lg:px-12 relative max-w-full">
        <ul className="flex flex-wrap justify-center text-sm sm:text-base font-medium text-center border-b border-[#3a3434] mb-8 gap-1">
          <li>
            <Button
              as="a"
              href="#"
              id="websites"
              variant={activeCategory === "websites" ? "tab-active" : "tab"}
              onClick={(e) => {
                e.preventDefault();
                setActiveCategory("websites");
              }}
            >
              Websites
            </Button>
          </li>
          <li>
            <Button
              as="a"
              href="#"
              variant={activeCategory === "uiux" ? "tab-active" : "tab"}
              onClick={(e) => {
                e.preventDefault();
                setActiveCategory("uiux");
              }}
            >
              UI/UX
            </Button>
          </li>
          <li>
            <Button
              as="a"
              href="#"
              id="aivideos"
              variant={activeCategory === "aivideos" ? "tab-active" : "tab"}
              onClick={(e) => {
                e.preventDefault();
                setActiveCategory("aivideos");
              }}
            >
              AI Videos
            </Button>
          </li>
        </ul>

        <div
          className={`${classes.container} grid max-w-full ${
            activeCategory === "aivideos"
              ? "grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 w-full max-w-8xl mx-auto"
              : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7"
          }`}
        >
          {displayedItems.map((item, index) => {
            const isWebsite = activeCategory === "websites";
            const isUnderMaintenance =
              isWebsite && (item.id === 8 || item.id === 9 || item.id === 10);
            const isUiUx = activeCategory === "uiux";
            const isAiVideos = activeCategory === "aivideos";
            const useTabSlide = isWebsite || isAiVideos;

            return (
              <div
                key={`${activeCategory}-${item.id}`}
                className={`${classes.card} ${
                  useTabSlide ? classes.tabCardSlide : ""
                } ${
                  isUiUx
                    ? "border-0 bg-transparent"
                    : "border border-[#3a3434] bg-[#0f0f0f] hover:border-[#d4a30f70] transition-colors duration-300"
                } group rounded-xl relative mt-2 overflow-hidden h-full flex flex-col`}
                style={
                  useTabSlide
                    ? { animationDelay: `${index * 0.07}s` }
                    : undefined
                }
              >
                <div
                  className={`relative w-full rounded-t-xl ${
                    isUiUx ? "overflow-visible" : "overflow-hidden"
                  }`}
                >
                  {isAiVideos ? (
                    <AiVideoPlayer fileId={item.fileId} name={item.name} />
                  ) : (
                    <img
                      className={`w-full h-64 sm:h-72 lg:h-96 transition-transform duration-300 ${
                        isUiUx
                          ? "object-contain object-center scale-100 bg-transparent p-4"
                          : "object-cover object-center scale-100 bg-[#0a0a0a]"
                      }`}
                      src={item.src}
                      alt={`${item.name} website image`}
                    />
                  )}
                  {isUnderMaintenance && (
                    <div className="absolute inset-0 bg-black bg-opacity-75 flex items-center justify-center rounded-t-lg">
                      <div className="text-white text-center">
                        <h3 className="text-xl sm:text-2xl lg:text-2xl">
                          Under Maintenance
                        </h3>
                      </div>
                    </div>
                  )}
                </div>
                {!isAiVideos && (
                  <div
                    className={`p-5 sm:p-6 lg:p-5 flex flex-col flex-1 justify-between text-center sm:text-left transition-all duration-300 ${
                      isUiUx ? "group-hover:-translate-y-1" : ""
                    }`}
                  >
                    <div className="flex flex-col">
                      <h5
                        className={`${
                          activeCategory === "uiux" ? "text-center" : "text-left"
                        } text-2xl sm:text-3xl lg:text-3xl leading-tight`}
                      >
                        {item.name}
                      </h5>

                      <p
                        className={`${
                          activeCategory === "uiux" ? "text-center" : "text-left"
                        } text-base sm:text-lg lg:text-lg text-gray-300 font-[raleway] mt-3 sm:max-w-[55ch]`}
                      >
                        {item.description}
                      </p>
                    </div>
                    <div
                      className={`mt-auto pt-4 sm:pt-5 flex ${
                        activeCategory === "uiux"
                          ? "justify-center"
                          : "justify-start"
                      }`}
                    >
                      {isUnderMaintenance ? (
                        <Button variant="disabled" size="sm" disabled>
                          Under Maintenance
                        </Button>
                      ) : (
                        <Button
                          as="a"
                          href={item.url}
                          target="_blank"
                          rel="noreferrer"
                          size="sm"
                        >
                          View {activeCategory === "websites" ? "Website" : "Mockup"}
                        </Button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
