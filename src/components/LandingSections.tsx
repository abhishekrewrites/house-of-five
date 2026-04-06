"use client";

import { motion } from "framer-motion";

export default function LandingSections() {
  const textVariant = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } }
  };

  return (
    <div className="bg-[#0f0b08] text-[#f4eae1] selection:bg-[#B07D4F] selection:text-white pb-32">
       {/* A. About Section */}
       <section className="min-h-screen flex items-center justify-center py-32 px-6">
         <motion.div 
           initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
           variants={textVariant}
           className="max-w-3xl mx-auto text-center space-y-16"
         >
           <h2 className="text-4xl md:text-6xl font-light leading-[1.1] tracking-tight">
             Not everything needs to be fast.
           </h2>
           <p className="text-xl md:text-3xl font-light text-[#cbbab0] leading-relaxed">
             At House of 5, we believe the best things<br className="hidden md:block"/> take a little longer.
           </p>
           <p className="text-xl md:text-3xl font-light text-[#cbbab0] leading-relaxed">
             Every cup is brewed with attention &mdash;<br className="hidden md:block"/> to heat, to timing, to detail.
           </p>
           <div className="pt-16">
             <p className="text-2xl md:text-4xl font-light text-[#f4eae1]">
               Because chai is not made.<br/> <span className="italic block mt-4 text-[#B07D4F]">It is crafted.</span>
             </p>
           </div>
         </motion.div>
       </section>

       {/* B. Philosophy (Five Elements) */}
       <section className="min-h-screen flex items-center justify-center py-32 px-6 bg-[#130d0a]">
         <motion.div 
           initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
           variants={textVariant}
           className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-20 md:gap-32 w-full"
         >
           <div className="text-center md:text-left space-y-6 flex-1">
             <h3 className="text-5xl md:text-7xl font-light text-white tracking-tight">Five elements.</h3>
             <h3 className="text-3xl md:text-5xl font-light text-[#B07D4F] italic">One experience.</h3>
           </div>
           
           <ul className="space-y-8 text-xl md:text-3xl font-light tracking-wide text-[#b8a69a] flex-1">
             <li className="flex items-center gap-6 hover:text-white transition-all duration-500 ease-[0.16,1,0.3,1] hover:translate-x-3 transform group cursor-pointer">
               <span className="text-[#B07D4F] bg-[#B07D4F]/10 px-4 py-2 rounded-full text-lg w-28 text-center transition-all duration-500 group-hover:bg-[#B07D4F]/20">Earth</span> 
               <span>the leaves</span>
             </li>
             <li className="flex items-center gap-6 hover:text-white transition-all duration-500 ease-[0.16,1,0.3,1] hover:translate-x-3 transform group cursor-pointer">
               <span className="text-[#B07D4F] bg-[#B07D4F]/10 px-4 py-2 rounded-full text-lg w-28 text-center transition-all duration-500 group-hover:bg-[#B07D4F]/20">Water</span> 
               <span>the base</span>
             </li>
             <li className="flex items-center gap-6 hover:text-white transition-all duration-500 ease-[0.16,1,0.3,1] hover:translate-x-3 transform group cursor-pointer">
               <span className="text-[#B07D4F] bg-[#B07D4F]/10 px-4 py-2 rounded-full text-lg w-28 text-center transition-all duration-500 group-hover:bg-[#B07D4F]/20">Fire</span> 
               <span>the transformation</span>
             </li>
             <li className="flex items-center gap-6 hover:text-white transition-all duration-500 ease-[0.16,1,0.3,1] hover:translate-x-3 transform group cursor-pointer">
               <span className="text-[#B07D4F] bg-[#B07D4F]/10 px-4 py-2 rounded-full text-lg w-28 text-center transition-all duration-500 group-hover:bg-[#B07D4F]/20">Air</span> 
               <span>the aroma</span>
             </li>
             <li className="flex items-center gap-6 hover:text-white transition-all duration-500 ease-[0.16,1,0.3,1] hover:translate-x-3 transform group cursor-pointer">
               <span className="text-[#B07D4F] bg-[#B07D4F]/10 px-4 py-2 rounded-full text-lg w-28 text-center transition-all duration-500 group-hover:bg-[#B07D4F]/20">Space</span> 
               <span>the pause you take</span>
             </li>
           </ul>
         </motion.div>
       </section>

       <section className="min-h-screen flex items-center justify-center py-32 px-6 bg-[#0f0b08]">
         <motion.div 
           initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
           variants={{
            hidden: { opacity: 0, scale: 0.95 },
            visible: { opacity: 1, scale: 1, transition: { duration: 1.5, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } }
           }}
           className="text-center"
         >
           <h3 className="text-3xl md:text-5xl font-light text-white/90 italic">This is chai, in balance.</h3>
         </motion.div>
       </section>

       {/* C. Offerings */}
       <section className="min-h-[80vh] flex items-center justify-center py-32 px-6 bg-[#16100c]">
         <motion.div 
           initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
           variants={textVariant}
           className="max-w-3xl mx-auto text-center space-y-16"
         >
           <h2 className="text-4xl md:text-6xl font-light tracking-tight text-white mb-8">Simple. Honest. Thoughtful.</h2>
           <p className="text-2xl md:text-4xl font-light leading-relaxed text-[#cbbab0]">
             From classic cuts to bold infusions,<br className="hidden md:block"/> every blend is designed to be felt &mdash;<br className="hidden md:block"/> <span className="text-white">not just tasted.</span>
           </p>
         </motion.div>
       </section>

       {/* D. Ambience */}
       <section className="min-h-screen flex items-center justify-center py-32 px-6 bg-[#0f0b08]">
         <motion.div 
           initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
           variants={textVariant}
           className="max-w-3xl mx-auto text-center space-y-16"
         >
           <h2 className="text-5xl md:text-7xl font-light text-white tracking-tight">A space to slow down.</h2>
           <p className="text-2xl md:text-3xl font-light text-[#cbbab0] leading-relaxed">
             Warm light. Soft textures.<br/> Conversations that don’t rush.
           </p>
           <p className="pt-16 text-3xl md:text-4xl text-[#B07D4F] font-light italic">
             Stay a little longer.
           </p>
         </motion.div>
       </section>

       {/* E. CTA (Visit Section) */}
       <section className="min-h-[80vh] flex flex-col items-center justify-center py-32 px-6 bg-linear-to-b from-[#0f0b08] to-[#1a120c]">
         <motion.div 
           initial="hidden" whileInView="visible" viewport={{ once: true }}
           variants={textVariant}
           className="text-center space-y-16"
         >
           <h2 className="text-6xl md:text-8xl font-light text-white tracking-tighter">Step into stillness.</h2>
           <p className="text-2xl md:text-3xl text-[#cbbab0] font-light">We’ll take care of the rest.</p>
           
           <div className="pt-12">
             <button className="group relative px-10 py-5 bg-transparent border border-[#B07D4F] text-[#f4eae1] text-lg md:text-xl uppercase tracking-[0.2em] overflow-hidden transition-colors duration-500 hover:text-[#0f0b08] hover:border-transparent">
               <span className="relative z-10 font-light">Visit House of 5</span>
               <div className="absolute inset-0 h-full w-full bg-[#B07D4F] origin-left scale-x-0 transition-transform duration-500 ease-[0.16,1,0.3,1] group-hover:scale-x-100 z-0"></div>
             </button>
           </div>
         </motion.div>
       </section>
    </div>
  );
}
