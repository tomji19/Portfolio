import { useState } from "react";
import classes from "./CertificationSection.module.css";
import certificate from "../../assets/images/certificate.jpeg";
import certificate2 from "../../assets/images/certificate2.png";
import certificate3 from "../../assets/images/certificate3.png";

export default function CertificationSection() {
  const [currentSlide, setCurrentSlide] = useState(0); // State to track the current slide
  const slides = [certificate, certificate2, certificate3]; // Array of slide images

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length); // Move to the next slide
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length); // Move to the previous slide
  };

  return (
    <>
      <section className="px-16 py-7 mb-7">
        <div>
          <div className="flex items-center">
            <div className="sm:hidden md:block md:w-[40%] md:-4 md:text-start">
              <h1 className="text-8xl">Certifications</h1>
            </div>
            <div className="sm:w-[100%] md:w-[60%] p-4 relative flex justify-center"> {/* Make the container relative */}
              <div className="relative h-[30rem] w-[45rem] overflow-hidden rounded-lg"> {/* Increased height for the slider */}
                <div className="absolute inset-0 flex transition-transform duration-500" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
                  {slides.map((slide, index) => (
                    <div key={index} className="w-full flex-shrink-0"> {/* Ensure each slide takes full width */}
                      <img
                        src={slide}
                        className="block w-full h-full object-contain" // Ensure images cover the container
                        alt={`Certificate ${index + 1}`}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Previous Button */}
              <button
                type="button"
                onClick={prevSlide}
                className="absolute top-1/2 left-0 z-30 flex items-center justify-center h-full px-4 cursor-pointer group focus:outline-none transform -translate-y-1/2"
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/30 group-hover:bg-[#d4a30f] group-focus:ring-4 group-focus:ring-black group-focus:outline-none">
                  <svg
                    className="w-4 h-4 text-black"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 6 10"
                  >
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 1 1 5l4 4"
                    />
                  </svg>
                  <span className="sr-only">Previous</span>
                </span>
              </button>

              {/* Next Button */}
              <button
                type="button"
                onClick={nextSlide}
                className="absolute top-1/2 right-0 z-30 flex items-center justify-center h-full px-4 cursor-pointer group focus:outline-none transform -translate-y-1/2"
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/30 group-hover:bg-[#d4a30f] group-focus:ring-4 group-focus:ring-black group-focus:outline-none">
                  <svg
                    className="w-4 h-4 text-black"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 6 10"
                  >
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M1 9l4-4-4-4"
                    />
                  </svg>
                  <span className="sr-only">Next</span>
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
