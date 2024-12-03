import "./App.css";
import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
import Layout from "./component/Layout/Layout";
import Home from "./component/Home/Home";
import ErrorPage from "./component/ErrorPage/ErrorPage";
import ContactSection from "./component/ContactSection/ContactSection";
import CertificationSection from "./component/CertificationSection/CertificationSection";
import FitCoachCaseStudy from "./component/FitCoachCaseStudy/FitCoachCaseStudy";
import TourifyCaseStudy from "./component/TourifyCaseStudy/TourifyCaseStudy";
import WrapGoCaseStudy from "./component/WrapGoCaseStudy/WrapGoCaseStudy";

export default function App() {
  const Router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      errorElement: <ErrorPage />,
      children: [
        { 
          index: true, 
          element: <Home /> 
        },
        { 
          path: "fitcoach", 
          element: <FitCoachCaseStudy /> 
        },
        { 
          path: "tourify", 
          element: <TourifyCaseStudy /> 
        },
        { 
          path: "wrapandgo", 
          element: <WrapGoCaseStudy /> 
        },
        {
          path: "*",
          element: <Navigate to="/" replace />
        }
      ],
    },
  ]);

  return <RouterProvider router={Router} />;
}