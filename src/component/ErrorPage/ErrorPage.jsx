import { Link } from "react-router-dom";
import classes from "./ErrorPage.module.css";
import errorpage from "../../assets/images/websiteimages/errorpage.jpg";
import Button from "../ui/Button";
import usePageTitle from "../../utils/usePageTitle";

export default function ErrorPage() {
  usePageTitle();

  return (
    <>
      <section className="h-screen homeContainer">
        <div className={classes.imageOverlay}>
          <img
            className="w-full h-full object-cover"
            src={errorpage}
            alt="Error page illustration"
          />
          <div className={classes.overlay} />
        </div>
        <div className={classes.content}>
          <h1 className="text-center text-4xl sm:text-6xl leading-none mb-7">
            Can't find the page you are looking for?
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
