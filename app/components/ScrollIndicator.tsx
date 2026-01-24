

const ScrollIndicator = () => {
  return (
    <div     className="relative top-0 flex items-center justify-center h-14 md:h-16.5 w-8 md:w-10 rounded-[29px]
                 bg-black/10 backdrop-blur-[3px] 
                 shadow-[0_8px_30px_rgba(0,0,0,0.25)]
                 border-2 border-white/40"
    
  >
     <span className="absolute  h-3.5 w-2.5 top-2 rounded-full  bg-white/30 backdrop-blur-[1px]   ">
        
     </span>

     <span className="absolute -right-4 top-7.5 text-white text-xs font-semibold font-poppins tracking-wide">Scroll</span>
 
       <span className={`absolute text-white text-sm rotate-180 select-none -left-6.25 -top-3 hidden md:block`}>
        <img src="svgs/right-arrow.svg" className="h-7.5 "  alt="-" />
      </span>

    </div>
  )
}

export default ScrollIndicator
