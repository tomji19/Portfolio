import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./component/Layout/Layout";
import Home from "./component/Home/Home";
import ErrorPage from "./component/ErrorPage/ErrorPage";
import Loader from "./component/Loader/Loader";
import ContactSection from "./component/ContactSection/ContactSection";
import CertificationSection from "./component/CertificationSection/CertificationSection";

export default function App() {
  const Router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      errorElement: <ErrorPage />,
      children: [
        {
          path: "/",
          element: <Home />,
          errorElement: <ErrorPage />,
        },
      ],
    },
  ]);

  return (
    <>
      <RouterProvider router={Router} />
    </>
  );
}
