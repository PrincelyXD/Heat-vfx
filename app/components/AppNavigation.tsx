"use client";
import Link from "next/link";
import React from "react";
import {motion} from "framer-motion"
const AppNavigation = () => {
  return (
    <div className="w-full z-50 h-25 flex items-center justify-center bg-black fixed top-0 left-0 px-5">
      <motion.nav
        className="px-5 md:px-6 noisy-border h-fit flex items-center gap-x-3 justify-between max-w-352.5 ">
        <Link
          href="/"
          className="font-rubik-glitch text-[42px] leading-[1.3] text-white"
        >
          {" "}
          <span className="text-[#E22F2F]">H</span>EAT
        </Link>
        <span className="font-abel text-[17px] tracking-[14px] text-white ">
          3D / VFX
        </span>

        <Link href="/">
          <img src="/svgs/instagram-circle.svg" alt="Instagram" />
        </Link>
      </motion.nav>
    </div>
  );
};

export default AppNavigation;
