import { useEffect, useState } from "react";
import classes from "./WebsiteSection.module.css";
import atomclothing from "../../assets/images/websiteimages/atomclothing.png";
import cozyinside from "../../assets/images/websiteimages/cozyinside.png";
import nabategypt from "../../assets/images/websiteimages/nabategypt.png";
import livinglightly from "../../assets/images/websiteimages/livinglightly.png";
import fablousmeno from "../../assets/images/websiteimages/fablousmeno.png";
import quantstrats from "../../assets/images/websiteimages/quantstrats.png";
import mechanichub from "../../assets/images/websiteimages/mechanichub.png";
import hotelbookers from "../../assets/images/websiteimages/hotelbookers.png";
import freshcart from "../../assets/images/websiteimages/freshcart.png";
import fitcoach from "../../assets/images/websiteimages/fitcoach.png";
import tourify from "../../assets/images/websiteimages/tourify.png";
import wrapgo from "../../assets/images/websiteimages/wrapgo.png";

export default function WebsiteSection() {
  const [activeCategory, setActiveCategory] = useState("websites");
  const [isVisible, setIsVisible] = useState(false);
  const websites = [
    {
      id: 1,
      name: "Nabat Egypt",
      src: nabategypt,
      url: "https://example.com/nabategypt",
      description:
        "Tailwind CSS, React.js, Javascript(ES6+), Netlify, Firebase",
    },
    {
      id: 2,
      name: "Fresh Cart",
      src: freshcart,
      url: "https://example.com/nabategypt",
      description: "Tailwind CSS, React.js, Javascript(ES6+)",
    },
    {
      id: 3,
      name: "Atom Clothing Ecommerce Website",
      src: atomclothing,
      url: "https://example.com/nabategypt",
      description: "Wordpress",
    },
    {
      id: 4,
      name: "Cozy Inside Ecommerce Website",
      src: cozyinside,
      url: "https://example.com/nabategypt",
      description: "Wordpress",
    },
    {
      id: 5,
      name: "Living Lightly Ecommerce Website",
      src: livinglightly,
      url: "https://example.com/nabategypt",
      description: "Wordpress",
    },
    {
      id: 6,
      name: "Fablousmeno",
      src: fablousmeno,
      description: "Wordpress",
      url: "https://fabulousmenopause.com/",
    },
    {
      id: 7,
      name: "Quant Strats",
      src: quantstrats,
      description: "Wordpress",
      url: "https://quantstrats.tech/",
    },
    {
      id: 8,
      name: "Mechanic Hub",
      src: mechanichub,
      description: "Wordpress",
      url: "https://fabulousmenopause.com/",
    },
    {
      id: 9,
      name: "Hotel Bookers",
      src: hotelbookers,
      description: "Wordpress",
    },
  ];
  const uiux = [
    {
      id: 1,
      name: "Fit Coach",
      src: fitcoach,
      url: "/fitcoach",
    },
    {
      id: 2,
      name: "Tourify",
      src: tourify,
      url: "/tourify",
    },
    { 
      id: 3, 
      name: "Wrap & Go",
      src: wrapgo, 
      url: "/wrapandgo",
    },
  ];

  const displayedItems = activeCategory === "websites" ? websites : uiux;

  return (
    <>
      <section className="px-16 relative">
        <ul className="flex flex-wrap justify-center text-4xl font-medium text-center border-b border-[#3a3434] mb-5">
          <li className="me-2">
            <a
              id="websites"
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setActiveCategory("websites");
              }}
              className={`inline-block p-4 rounded-t-lg ${
                activeCategory === "websites"
                  ? "bg-[#d4a30f] text-black"
                  : "text-white"
              }`}
            >
              Websites
            </a>
          </li>
          <li className="me-2">
            <a
              id="#"
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setActiveCategory("uiux");
              }}
              className={`inline-block p-4 rounded-t-lg ${
                activeCategory === "uiux"
                  ? "bg-[#d4a30f] text-black"
                  : "text-white"
              }`}
            >
              UI/UX
            </a>
          </li>
        </ul>

        <div className={`${classes.container} flex flex-wrap justify-between`}>
          {activeCategory === "websites" ? (
            displayedItems.map((item) => (
              <div
                key={item.id}
                className={`${classes.card} ${
                  isVisible ? "visible" : ""
                } w-[43rem] h-[50rem] bg-[#0a0a0a] border border-[#3a3434] rounded-lg shadow-md relative mb-10`}
              >
                <img
                  className="rounded-t-lg w-[60rem] h-[40rem]"
                  src={item.src}
                  alt={`${item.name} website image`}
                />
                <div className="p-7 sm:p-5 md:p-10 flex flex-col justify-between h-[10rem] text-center md:text-left">
                  <div className="flex flex-col">
                    <h5 className="text-xl sm:text-[1.8rem] lg:text-4xl">
                      {item.name}
                    </h5>
                    <p className="text-lg sm:text-[1.2rem] lg:text-xl text-gray-400 font-[raleway] sm:max-w-[55ch] lg:max-w-[30ch]">
                      {item.description}
                    </p>
                  </div>
                  <div className="sm:relative sm:right-auto sm:bottom-auto sm:my-2 md:flex md:justify-ends md:absolute md:right-10 md:bottom-14">
                    <a
                      target="_blank"
                      href={item.url}
                      className="relative inline-flex items-center px-10 py-2 sm:px-10 sm:py-2 md:px-12 md:py-3 overflow-hidden text-xl text-white bg-[#ffffff33] rounded-lg hover:text-black group hover:bg-gray-50"
                    >
                      <span className="absolute left-0 block w-full h-0 transition-all bg-[#d4a30f] opacity-100 group-hover:h-full top-1/2 group-hover:top-0 duration-900 ease"></span>
                      <span className="absolute right-0 flex items-center justify-start w-10 h-10 duration-300 transform translate-x-full group-hover:translate-x-0 ease">
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M14 5l7 7m0 0l-7 7m7-7H3"
                          ></path>
                        </svg>
                      </span>
                      <span className="relative sm:text-md md:text-xl">
                        View Website
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="flex flex-wrap justify-center">
              {displayedItems.map((item) => (
                <div
                  key={item.id}
                  className={`${classes.card} ${
                    isVisible ? "visible" : ""
                  } rounded-lg relative mb-10 ml-16 mt-3`}
                >
                  <img
                    className="rounded-t-lg w-[23rem] h-[40rem]"
                    src={item.src}
                    alt={`${item.name} website image`}
                  />
                  <div className="p-10 flex flex-col justify-between h-[10rem]">
                    <div>
                      <h5 className="text-3xl sm:text-3xl">{item.name}</h5>
                      <p className="text-[1.3rem] text-gray-400 font-[raleway]">
                        Figma
                      </p>
                    </div>
                    <div className="flex justify-ends absolute right-5 bottom-14">
                      <a
                      target="_blank"
                        href={item.url}
                        className="relative inline-flex items-center px-12 py-3 overflow-hidden text-xl text-white bg-[#ffffff33] rounded-lg hover:text-black group hover:bg-gray-50"
                      >
                        <span className="absolute left-0 block w-full h-0 transition-all bg-[#d4a30f] opacity-100 group-hover:h-full top-1/2 group-hover:top-0 duration-900 ease"></span>
                        <span className="absolute right-0 flex items-center justify-start w-10 h-10 duration-300 transform translate-x-full group-hover:translate-x-0 ease">
                          <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M14 5l7 7m0 0l-7 7m7-7H3"
                            ></path>
                          </svg>
                        </span>
                        <span className="relative">View Mockup</span>
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
