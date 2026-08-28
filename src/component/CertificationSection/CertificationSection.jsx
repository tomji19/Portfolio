import { useState } from "react";
import certificate from "../../assets/images/certificate.jpeg";
import certificate2 from "../../assets/images/certificate2.png";
import certificate3 from "../../assets/images/certificate3.png";
import Button from "../ui/Button";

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
    <section className="px-4 sm:px-8 lg:px-16 py-10">
      <div className="flex flex-col md:flex-row items-center">
        {/* Title */}
        <div className="hidden sm:hidden md:block mb-8 md:mb-0 md:w-[40%] text-center md:text-start">
          <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-8xl">
            Certifications
          </h1>
        </div>

        {/* Slider Container */}
        <div className="w-full md:w-[60%] p-4 relative flex justify-center">
          <div className="relative h-[15rem] sm:h-[25rem] md:h-[30rem] lg:h-[35rem] w-[85%] max-w-[45rem] overflow-hidden rounded-lg">
            {/* Slider */}
            <div
              className="absolute inset-0 flex transition-transform duration-500"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {slides.map((slide, index) => (
                <div key={index} className="w-full flex-shrink-0">
                  <img
                    src={slide}
                    className="block w-full h-[14rem] sm:h-[23rem] md:h-[20rem] lg:h-[30rem] object-cover lg:object-contain" // Set a fixed height for all images
                    alt={`Certificate ${index + 1}`}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Previous Button */}
          <Button
            type="button"
            variant="icon"
            size="md"
            onClick={prevSlide}
            aria-label="Previous certificate"
            className="absolute top-1/2 left-2 sm:left-0 z-30 -translate-y-1/2"
          >
            <svg
              className="w-4 h-4"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 6 10"
              aria-hidden="true"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M5 1 1 5l4 4"
              />
            </svg>
          </Button>

          <Button
            type="button"
            variant="icon"
            size="md"
            onClick={nextSlide}
            aria-label="Next certificate"
            className="absolute top-1/2 right-2 sm:right-0 z-30 -translate-y-1/2"
          >
            <svg
              className="w-4 h-4"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 6 10"
              aria-hidden="true"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M1 9l4-4-4-4"
              />
            </svg>
          </Button>
        </div>
      </div>
    </section>
  );
}
