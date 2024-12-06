import { useEffect, useState } from "react";
import classes from "./Footer.module.css";

export default function Footer() {
  return (
    <>
      <section className="p-10 border-t border-[#3a3434]">
        <div className="container flex justify-center">
          <h3 className="p-4 text-center text-lg lg:p-0 sm:text-xl md:text-2xl text-[#A9A9A9]">© 2024 All rights reserved. Copyrights reserved by Youssef Ashour</h3>
        </div>
      </section>
    </>
  );
}
