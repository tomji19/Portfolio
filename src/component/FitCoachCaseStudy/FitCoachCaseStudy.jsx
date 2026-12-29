import CaseStudy from "../CaseStudy/CaseStudy";
import fitcoachHero from "../../assets/images/websiteimages/casestudies/fitcoach-hero.webp";
import fitcoachRow1 from "../../assets/images/websiteimages/casestudies/fitcoach-row1.webp";
import fitcoachRow2 from "../../assets/images/websiteimages/casestudies/fitcoach-row2.webp";
import fitcoachRow0 from "../../assets/images/websiteimages/casestudies/fitcoach-row0.webp";
import fitcoachcasestudy from "../../assets/images/websiteimages/fitcoachcasestudy.png";

export default function FitCoachCaseStudy() {
  return (
    <CaseStudy
      path="/fitcoach"
      accent="#FFDA12"
      hero={fitcoachHero}
      heroAlt="Fit Coach hero: the welcome screen, home dashboard and challenges on three phones"
      screens={[
        {
          src: fitcoachRow1,
          alt: "Fit Coach home dashboard with challenges, continue workout and progress, next to workouts and the weekly and monthly progress report",
        },
        {
          src: fitcoachRow2,
          alt: "Fit Coach workout screens: pull-ups workout list with progress, exercise list and a video player",
        },
        {
          src: fitcoachRow0,
          alt: "Fit Coach onboarding: welcome screen and single-question weight pickers",
        },
      ]}
      title="Fit Coach"
      summary="A mobile fitness app that brings workout plans, daily challenges and progress tracking into one place."
      role="UI/UX Designer"
      disciplines="Product Design"
      tools="Figma"
      problem="People looking for workout guidance have to dig through a lot of scattered fitness content online. Fit Coach needed to make workout plans, exercise demonstrations and progress tracking easy to find and understand, without overwhelming new users, and to keep people motivated over time."
      contribution={[
        "Designed the app's interface end to end: onboarding, home dashboard, workout categories and lists, workout detail and progress analytics.",
        "Created wireframes and prototypes in Figma.",
        "Defined the style guide: a black, white and yellow palette with Bebas Neue and Lato.",
      ]}
      decisions={[
        {
          title: "Onboarding one question at a time",
          text: "Onboarding was a key pain point, so personal details such as weight are collected on focused, single-question screens with a simple picker, letting new users get started without a long form.",
        },
        {
          title: "A home screen built around the next action",
          text: "Challenges, Continue Workout and Your Progress (steps, water, calories) sit together on the home screen. Users see where they left off and how they are doing without navigating, which supports the engagement goal without adding extra screens.",
        },
        {
          title: "Progress as simple visuals",
          text: "Fitness data is shown as a weekly report and monthly charts for weight, exercise frequency and cardio endurance, so progress is readable at a glance instead of buried in numbers.",
        },
      ]}
      delivered="High-fidelity mobile screens and a style guide in Figma."
      image={fitcoachcasestudy}
      imageAlt="Fit Coach case study board: project overview, problem and goal, pain points, style guide with black, white and yellow palette, and high-fidelity screens for onboarding, home dashboard, workouts and analytics."
    />
  );
}
