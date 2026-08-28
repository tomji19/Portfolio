import classes from "./ErrorPage.module.css";
import errorpage from "../../assets/images/websiteimages/errorpage.jpg";
import { Link } from "react-router-dom";
import Button from "../ui/Button";

export default function ErrorPage() {
  return (
    <>
      <section className="h-screen homeContainer">
        <div className={classes.imageOverlay}>
          <img
            className="w-full h-full object-cover"
            src={errorpage}
            alt="Error page illustration"
          />
          <div className={classes.overlay}></div>
        </div>

        <div className={classes.content}>
          <h1 className="text-center text-7xl mb-5">
            Can't find the page you are looking for ?
          </h1>
          <div className="text-center">
            <Button as={Link} to="/" size="lg">
              Go to homepage
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
