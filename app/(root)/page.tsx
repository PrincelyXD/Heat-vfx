import Link from "next/link";
import React from "react";

const page = () => {
  return (
    <div className="min-h-screen h-screen w-full bg-[#080808] flex flex-col pt-25 items-end overflow-hidden">
     <section className=" w-full max-w-352.5 relative mx-auto mt-5 text-white bg-blue-400">
    

  <div className=" flex absolute flex-col right-5 xl:right-0  z-10 gap-y-6 items-end ">
    <div className="flex flex-col  gap-y-2 items-end uppercase  text-[38px] font-bold font-k2d">
    <Link href="/" className="leading-none">About</Link>
    <Link href="/" className=" leading-none">Projects</Link>
    <Link href="/" className=" leading-none">Contact</Link>
    <Link href="/" className=" leading-none normal-case text-[#ED1F1F]">Buy</Link>

    </div>

    <p className=" max-w-75 text-right ml-auto font-light text-[13px] font-k2d">
      3D Generalist and VFX hobbyist <br/> exploring the intersection of reality and <br/> 3D through mildly questionable renders.<br/> No commercial projects.
    </p>

    <nav className="text-white font-k2d font-medium text-[13px] flex gap-x-6">
      <Link href="/" className="underline">Privacy</Link>
      <Link href="/" className="underline">About</Link>
      <Link href="/" className="underline">Contact</Link>
    </nav>
  </div>
     </section>
     
      {/* Spacer */}
  <div className="flex-1" />

  {/* Bottom image */}
  <section className="w-full flex justify-center items-end">
    <img
      src="/images/mi-model.png"
      alt=""
      className="w-full max-w-350 object-contain"
    />
  </section>
    </div>
  );
};

export default page;
