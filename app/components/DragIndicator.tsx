"use client";
import { motion } from "framer-motion";

export default function DragIndicator({
  direction,
}: {
  direction?: "left" | "right" | "center";
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="relative top-0 flex items-center  gap-x-3 px-5 py-1.5  md:px-8.75 md:py-3 rounded-[29px]
                 bg-black/10 backdrop-blur-[3px]
                 shadow-[0_8px_30px_rgba(0,0,0,0.25)]
                 border border-white/40"
    >
      {/* Arrow */}
      <span className={`absolute text-white text-sm select-none hidden md:block ${direction === "right" ? " -right-2 -bottom-2" : "-left-2 rotate-90 -bottom-3" } select-none`}>
        <img src="svgs/right-arrow.svg"  alt="-" />
      </span>

      {/* Text */}
      <span className="relative text-white text-xs font-semibold font-poppins tracking-wide">
        Drag {direction}
      </span>
    </motion.div>
  );
}
