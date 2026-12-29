import CaseStudy from "../CaseStudy/CaseStudy";
import tourifyHero from "../../assets/images/websiteimages/casestudies/tourify-hero.webp";
import tourifyRow0 from "../../assets/images/websiteimages/casestudies/tourify-row0.webp";
import tourifyRow1 from "../../assets/images/websiteimages/casestudies/tourify-row1.webp";
import tourifycasestudy from "../../assets/images/websiteimages/tourifycasestudy.png";

export default function TourifyCaseStudy() {
  return (
    <CaseStudy
      path="/tourify"
      accent="#2a8fd6"
      hero={tourifyHero}
      heroAlt="Tourify hero: the splash screen and explore screen on two phones"
      screens={[
        {
          src: tourifyRow0,
          alt: "Tourify explore screen with activities, top picks and travel agencies, next to a trip detail page with a day-by-day tour schedule",
        },
        {
          src: tourifyRow1,
          alt: "Tourify trips list, bookings and profile, and the travel agencies directory",
        },
      ]}
      title="Tourify"
      summary="A mobile marketplace where travel agencies list their trip packages and travelers browse, compare and book them."
      role="UI/UX Designer"
      disciplines="Product Design"
      tools="Figma"
      problem="Travel agencies struggle to reach travelers and show off their packages, while travelers jump between several websites to compare and book trips and still find it hard to get a package that fits what they want. Tourify needed one place where both sides meet and booking feels simple."
      contribution={[
        "Designed the app's navigation and screens: home and discovery, trip listings, trip details, bookings, agency listings and profile.",
        "Created wireframes and prototypes in Figma.",
        "Defined the style guide: colour palette and the Dosis and Raleway typefaces.",
      ]}
      decisions={[
        {
          title: "Compare without opening every trip",
          text: "Each trip card shows the agency, rating, duration, location and starting price, so travelers can compare packages from the list instead of clicking through multiple pages.",
        },
        {
          title: "Discovery by destination and activity",
          text: "Users can browse by destination (such as Sharm El Sheikh, Dahab, Siwa and Luxor) and by activity (hiking, diving, camping, safari) to find packages that match their preferences faster.",
        },
        {
          title: "Clear trip details and visible agencies",
          text: "Trip pages include a day-by-day tour schedule and what each tour includes, and agencies have their own listing. Both target the visibility and communication gaps identified as pain points.",
        },
      ]}
      delivered="High-fidelity mobile mockups and a style guide in Figma."
      image={tourifycasestudy}
      imageAlt="Tourify case study board: project overview, problem and goal, pain points, style guide, and high-fidelity screens for home, trips, trip details with schedule, bookings and travel agencies."
    />
  );
}
