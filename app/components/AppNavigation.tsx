"use client";
import Link from "next/link";

import {motion} from "framer-motion"
const AppNavigation = () => {
  return (
    <div className="w-full z-50 h-25 flex items-center justify-center bg-black fixed top-0 left-0 px-5">
      <motion.nav
        className="px-5 md:px-6 noisy-border h-fit flex items-center gap-x-3 justify-between max-w-352.5 ">
        <Link
          href="/"
          className="font-rubik-glitch text-[36px] md:text-[42px] leading-[1.3] text-white"
        >
          {" "}
          <motion.span
          initial={{ color: "#FFFFFF" }}
          animate={{ color: "#E22F2F" }}
          transition={{ duration: 0.5 }}
          className="text-[#E22F2F]">H</motion.span>EAT
        </Link>
        <span className="font-abel sm:ml-0 ml-auto text-sm sm:text-[17px] tracking-wide sm:tracking-[14px] text-white ">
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
