import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";
import Layout from "./component/Layout/Layout";
import ErrorPage from "./component/ErrorPage/ErrorPage";
import Home from "./component/Home/Home";
import SouqhalyCaseStudy from "./component/SouqhalyCaseStudy/SouqhalyCaseStudy";
import FitCoachCaseStudy from "./component/FitCoachCaseStudy/FitCoachCaseStudy";
import TourifyCaseStudy from "./component/TourifyCaseStudy/TourifyCaseStudy";
import WrapGoCaseStudy from "./component/WrapGoCaseStudy/WrapGoCaseStudy";

export default function App() {
  const e = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      errorElement: <ErrorPage />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "souqhaly",
          element: <SouqhalyCaseStudy />,
        },
        {
          path: "fitcoach",
          element: <FitCoachCaseStudy />,
        },
        {
          path: "tourify",
          element: <TourifyCaseStudy />,
        },
        {
          path: "wrapandgo",
          element: <WrapGoCaseStudy />,
        },
        {
          path: "*",
          element: <Navigate to="/" replace />,
        },
      ],
    },
  ]);
  return <RouterProvider router={e} />;
}
