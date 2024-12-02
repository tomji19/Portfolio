import { useEffect, useState } from "react";
import classes from "./Loader.module.css";

export default function Loader() {
  return (
    <>
      <section className={classes.loaderOverlay}>
        <div className={classes["banter-loader"]}>
          <div className={classes["banter-loader__box"]}></div>
          <div className={classes["banter-loader__box"]}></div>
          <div className={classes["banter-loader__box"]}></div>
          <div className={classes["banter-loader__box"]}></div>
          <div className={classes["banter-loader__box"]}></div>
          <div className={classes["banter-loader__box"]}></div>
          <div className={classes["banter-loader__box"]}></div>
          <div className={classes["banter-loader__box"]}></div>
          <div className={classes["banter-loader__box"]}></div>
        </div>
      </section>
    </>
  );
}
