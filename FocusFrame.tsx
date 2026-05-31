"use client"

import React, { useState } from "react"
import { motion } from "framer-motion"

export default function FocusFrame() {
 const [isFocused, setIsFocused] = useState(false)

 return (
  <div className="relative w-full h-full overflow-hidden bg-slate-950 flex items-center justify-center">
    <motion.div
     className="relative z-10"
     animate={{
       scale: isFocused ? 1.2 : 1,
     }}
     transition={{ duration: 2 }}

     >
      <motion.div
        onMouseEnter={() => setIsFocused(true)}
        onMouseLeave={() => setIsFocused(false)}
        className="w-32 h-32 rounded-full bg-indigo-500/20 border border-indigo-500/50 flex items-center justify-center cursor-pointer shadow-[0_0_50px_rgba(99,102,241,0.3)]"
        animate={{
          boxShadow: isFocused
          ? "0 0 80px rgba(99,102,241,0.6)"
          : "0 0 30px rgba(99,102,241,0.2)"
       }}
     >
       <div className="w-4 h-4 bg-indigo-400 rounded-full animate-pulse" />
      </motion.div>
     </motion.div>

       <div className="absolute bottom-20 text-center w-full pointer-events-none">
         <motion.p
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ delay: 1 }}
           className="text-indigo-200/40 text-lg font-light tracking-widest"
        >
           {isFocused ? "SACRAMENT OF FOCUS" : "Find the center"}
         </motion.p>
       </div>
    
       <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,_transparent_0%,_rgba(2,6,23,0.8)_100%)]" />
     </div>
    )
  }
