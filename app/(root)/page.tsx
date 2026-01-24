"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import DragIndicator from "../components/DragIndicator";
import ScrollIndicator from "../components/ScrollIndicator";

const page = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        delay: 0.2,
        staggerChildren: 0.06,
      },
    },
  };

  const item = {
    hidden: {
      opacity: 0,
      y: 8,
    },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  const links = [
    { name: "About", href: "/" },
    { name: "Projects", href: "/" },
    { name: "Contact", href: "/" },
    { name: "Buy", href: "/" },
  ];

  return (
    <div className="min-h-screen h-screen w-full bg-[#080808] flex flex-col pt-25 items-end overflow-hidden">
      <section className=" w-full max-w-352.5 relative mx-auto mt-5 text-white bg-blue-400">
        <div className=" flex absolute flex-col right-5 xl:right-0  z-10 gap-y-6 items-end ">
          <div className="flex flex-col  gap-y-2 items-end uppercase  text-[38px] font-bold font-k2d">
            {links.map((link, index) => (
              <motion.a
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  ease: [0.16, 1, 0.3, 1],
                  delay: 0.1 + index * 0.06,
                }}
                key={index}
                href={link.href}
                className={`leading-none ${link.name === "Buy" && "text-[#ED1F1F]"}`}
              >
                {link.name}
              </motion.a>
            ))}
          </div>

          <p className=" max-w-75 text-right ml-auto font-light text-[13px] font-k2d">
            3D Generalist and VFX hobbyist <br /> exploring the intersection of
            reality and <br /> 3D through mildly questionable renders.
            <br /> No commercial projects.
          </p>

          <nav className="text-white font-k2d font-medium text-[13px] flex gap-x-6">
            <Link href="/" className="underline">
              Privacy
            </Link>
            <Link href="/" className="underline">
              About
            </Link>
            <Link href="/" className="underline">
              Contact
            </Link>
          </nav>
        </div>
      </section>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Bottom image */}
      <section className="w-full flex justify-center relative items-end">
        <img
          src="/images/mi-model.png"
          alt=""
          className="w-full max-w-350 object-contain"
        />

        <div
          className="absolute z-20 -translate-y-1/2 top-[67%] left-[10%] md:left-[8%]lg:left-[9%] xl:left-[11%] 2xl:left-[20%]"
        >
          <DragIndicator direction="left" />
        </div>

        <div
          className="absolute z-20 -translate-x-1/2 left-1/2 top-[62%] md:top-[60%]lg:top-[58%] xl:top-[82%]"
        >
          <ScrollIndicator />
        </div>

        <div
          className="absolute z-20 -translate-y-1/2 top-[59%] right-[10%] md:right-[8%] lg:right-[9%] xl:right-[11%] 2xl:right-[25%]
  "
        >
          <DragIndicator direction="right" />
        </div>
      </section>
    </div>
  );
};

export default page;
