import { useState } from "react";
import * as Yup from "yup";
import { useFormik } from "formik";
import classes from "./ContactSection.module.css";


export default function ContactSection() {
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  // Define validation schema using Yup
  const validationSchema = Yup.object({
    name: Yup.string().required("Name is required"),
    email: Yup.string().email("Invalid email format").required("Email is required"),
    message: Yup.string().required("Message is required"),
  });

  // Initialize Formikn
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      message: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      setError("");
      try {
        await fetch("YOUR_EMAIL_SERVICE_ENDPOINT", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            to: "youssefashour19@gmail.com",
            ...values,
          }),
        });
        setSuccess(true);
        formik.resetForm();
      } catch (error) {
        setError("Failed to send message. Please try again.");
      }
    },
  });

  return (
    <>
      <section id="contact-section" className="px-16 py-7">
        <div>
          <div className="flex items-center">
            <div className="hidden sm:hidden md:block md:w-[40%] md:-4 md:text-start">
              <h1 className="text-8xl">Contact</h1>
            </div>

            <div className="w-[100%] sm:w-[100%] sm:flex flex-col justify-center items-center md:flex-row md:w-[100%] md:p-4">
              <div className="flex flex-wrap justify-between md:w-full md:flex md:justify-between">
                <div className="w-full flex mb-10"></div>
                <ol className="relative border-s border-[#3a3434] -mt-10">
                  <li className="mb-10 ms-4">
                    <div className="absolute w-3 h-3 bg-[#3a3434] rounded-full mt-1.5 -start-1.5 border border-[#3a3434]"></div>
                    <time className="mb-1 text-lg font-[Raleway] text-white">
                      Whatsapp
                    </time>
                    <h3 className="text-[1.9rem] sm:text-[1.7rem] md:text-[1.8rem] mb-3 mt-1 text-[#d4a30f]">
                      (+20)1270545289
                    </h3>
                    <a
                    target="_blank"
                      href="https://wa.me/201270545289"
                      className="relative inline-flex items-center px-7 py-2 sm:px-12 sm:py-2 overflow-hidden text-xl text-white bg-[#ffffff33] rounded-lg hover:text-black group hover:bg-gray-50"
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
                      <span className="relative text-[1.2rem]">Contact me on Whatsapp</span>
                    </a>
                  </li>
                  <li className="mb-10 ms-4">
                    <div className="absolute w-3 h-3 bg-[#3a3434] rounded-full mt-1.5 -start-1.5 border border-[#3a3434]"></div>
                    <time className="mb-1 text-lg font-[Raleway] text-white">
                      LinkedIn
                    </time>
                    <h3 className="text-[1.4rem] sm:text-[1.5rem] md:text-[1.8rem] mb-3 mt-1 text-[#d4a30f]">
                      linkedin.com/in/youssefashour19
                    </h3>
                  </li>
                  <li className="mb-10 ms-4">
                    <div className="absolute w-3 h-3 bg-[#3a3434] rounded-full mt-1.5 -start-1.5 border border-[#3a3434]"></div>
                    <time className="mb-1 text-lg font-[Raleway] text-white">
                      Email
                    </time>
                    <h3 className="text-[1.5rem] sm:text-[1.6rem] md:text-[1.8rem] mb-3 mt-1 text-[#d4a30f]">
                      youssefashour19@gmail.com
                    </h3>
                  </li>
                  <li className="mb-10 ms-4">
                    <div className="absolute w-3 h-3 bg-[#3a3434] rounded-full mt-1.5 -start-1.5 border border-[#3a3434]"></div>
                    <time className="mb-1 text-lg font-[Raleway] text-white">
                      Github
                    </time>
                    <h3 className="text-[1.8rem] sm:text-[1.6rem] md:text-[1.8rem] mb-3 mt-1 text-[#d4a30f]">
                    github.com/tomji19
                    </h3>
                  </li>
                </ol>
              </div>

              <form className="mt-5 lg:mt-0 sm:mt-10 sm:w-[100%] md:w-[100%] p-4 border border-[#3a3434] rounded-lg" onSubmit={formik.handleSubmit}>
                {error && <p className="text-red-500">{error}</p>}
                {success && <p className="text-green-500">Message sent successfully!</p>}
                <div className="mb-4">
                  <label className="block text-white mb-2" htmlFor="name">Name</label>
                  <input
                    type="text"
                    id="name"
                    value={formik.values.name}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    className="w-full p-2 border border-[#3a3434] rounded text-black font-[Raleway]"
                    placeholder="Your Name"
                    required
                  />
                  {formik.touched.name && formik.errors.name ? (
                    <p className="text-red-500">{formik.errors.name}</p>
                  ) : null}
                </div>
                <div className="mb-4">
                  <label className="block text-white mb-2" htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    value={formik.values.email}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    className="w-full p-2 border border-[#3a3434] rounded text-black font-[Raleway]"
                    placeholder="Your Email"
                    required
                  />
                  {formik.touched.email && formik.errors.email ? (
                    <p className="text-red-500">{formik.errors.email}</p>
                  ) : null}
                </div>
                <div className="mb-4">
                  <label className="block text-white mb-2" htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    value={formik.values.message}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    className="w-full p-2 border border-[#3a3434] rounded text-black font-[Raleway]"
                    placeholder="Your Message"
                    rows="7"
                    required
                  ></textarea>
                  {formik.touched.message && formik.errors.message ? (
                    <p className="text-red-500">{formik.errors.message}</p>
                  ) : null}
                </div>
                <button type="submit" className="relative inline-flex items-center px-12 py-2 overflow-hidden text-xl text-white bg-[#ffffff33] rounded-lg hover:text-black group hover:bg-gray-50">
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
                  <span className="relative">Message me</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
