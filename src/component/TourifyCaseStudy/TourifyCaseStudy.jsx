import classes from "./TourifyCaseStudy.module.css";
import tourify from "../../assets/images/websiteimages/tourifycasestudy.png";


export default function TourifyCaseStudy() {
  return (
    <>
      <section>
      <div className="absolute top-0 left-0 right-0 bottom-0 h-[7rem] bg-black"></div>
        <div className="container mt-[5rem]">
          <img className="" src={tourify} alt="Tourify Case Study Image" />
        </div>
      </section>
    </>
  );
}
