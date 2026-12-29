import CaseStudy from "../CaseStudy/CaseStudy";
import wrapgoHero from "../../assets/images/websiteimages/casestudies/wrapgo-hero.webp";
import wrapgoRow2 from "../../assets/images/websiteimages/casestudies/wrapgo-row2.webp";
import wrapgoRow0 from "../../assets/images/websiteimages/casestudies/wrapgo-row0.webp";
import wrapgoRow1 from "../../assets/images/websiteimages/casestudies/wrapgo-row1.webp";
import wrapgocasestudy from "../../assets/images/websiteimages/wrapgocasestudy.png";

export default function WrapGoCaseStudy() {
  return (
    <CaseStudy
      path="/wrapandgo"
      accent="#8a4fd0"
      hero={wrapgoHero}
      heroAlt={
        "Wrap & Go hero: splash, home with offers and the menu on three phones"
      }
      screens={[
        {
          src: wrapgoRow2,
          alt: "Wrap & Go menu with dishes and prices, category filters, and an item page with ingredients and Add to cart",
        },
        {
          src: wrapgoRow0,
          alt: "Wrap & Go sign-in, forgot password and reset email screens",
        },
        {
          src: wrapgoRow1,
          alt: "Wrap & Go phone sign-up, create account and add delivery location on a map",
        },
      ]}
      title={"Wrap & Go"}
      summary="A food-ordering mobile app for browsing meals, customizing orders and paying in a few taps."
      role="UI/UX Designer"
      disciplines="Product Design"
      tools="Figma"
      problem={
        "Ordering food on many apps takes too long: multiple screens, repeated information and unclear steps. Weak food imagery also makes it hard to judge a dish before ordering. Wrap & Go set out to make finding, customizing and ordering a meal quick and clear."
      }
      contribution={[
        "Designed the full ordering journey: sign-up, login and password reset, home with offers, menu, item customization, cart, payment and order history.",
        "Created wireframes and prototypes in Figma.",
        "Defined the style guide: colour palette and the Poppins and Raleway typefaces.",
      ]}
      decisions={[
        {
          title: "Customize from the menu",
          text: "Each menu item has Customize and Add actions right on the card, with an ingredient list for adjustments, so users don't have to leave the menu to tailor an order.",
        },
        {
          title: "No surprises at checkout",
          text: "The order summary shows subtotal, taxes and fees, delivery and total before the user goes to payment.",
        },
        {
          title: "Fast repeat orders",
          text: "Order history lists past orders with their items and a Reorder action, so a repeat order takes a single tap to start.",
        },
      ]}
      delivered="High-fidelity mobile screens and a style guide in Figma."
      image={wrapgocasestudy}
      imageAlt={
        "Wrap & Go case study board: project overview, problem and goal, pain points, style guide, and high-fidelity screens for login, sign-up, home offers, menu customization, cart, payment and order history."
      }
    />
  );
}
