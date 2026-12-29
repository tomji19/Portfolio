import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { notFoundPage, pages } from "../data/seo";

// Keeps the browser tab title right when moving between pages
export default function usePageTitle() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = (pages[pathname] ?? notFoundPage).title;
  }, [pathname]);
}
