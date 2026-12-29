import Layout from "./component/Layout/Layout";
import ErrorPage from "./component/ErrorPage/ErrorPage";
import Home from "./component/Home/Home";
import SouqhalyCaseStudy from "./component/SouqhalyCaseStudy/SouqhalyCaseStudy";
import FitCoachCaseStudy from "./component/FitCoachCaseStudy/FitCoachCaseStudy";
import TourifyCaseStudy from "./component/TourifyCaseStudy/TourifyCaseStudy";
import WrapGoCaseStudy from "./component/WrapGoCaseStudy/WrapGoCaseStudy";

// A new page also needs its title and description in data/seo.js
export const routes = [
  {
    path: "/",
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Home /> },
      { path: "souqhaly", element: <SouqhalyCaseStudy /> },
      { path: "fitcoach", element: <FitCoachCaseStudy /> },
      { path: "tourify", element: <TourifyCaseStudy /> },
      { path: "wrapandgo", element: <WrapGoCaseStudy /> },
    ],
  },
  { path: "*", element: <ErrorPage /> },
];
