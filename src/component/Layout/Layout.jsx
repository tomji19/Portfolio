import classes from "./Layout.module.css";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className={classes.layout}>
      <Navbar />
      <main className={classes.content}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
