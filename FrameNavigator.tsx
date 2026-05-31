"use client"

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import ChaosFrame from "./ChaosFrame"
import VoidFrame from "./VoidFrame"
import FocusFrame from "./FocusFrame"
import CreationFrame from "./CreationFrame"
import { cn } from "@/lib/utils"

const FRAMES = [
 { id: "chaos", component: ChaosFrame, label: "Distraction" },
 { id: "void", component: VoidFrame, label: "Silence" },
 { id: "focus", component: FocusFrame, label: "Attention" },
 { id: "creation", component: CreationFrame, label: "Creation" },
]

export default function FrameNavigator() {
 const [currentIndex, setCurrentIndex] = useState(0)

 const nextFrame = () => {
  setCurrentIndex((prev) => (prev + 1) % FRAMES.length)
 }

 const prevFrame = () => {
   setCurrentIndex((prev) => (prev - 1 + FRAMES.length) % FRAMES.length)
}

const CurrentComponent = FRAMES[currentIndex].component

return (
 <div className="relative w-full h-screen overflow-hidden bg-black">
 <AnimatePresence mode="wait">
  <motion.div
    key={FRAMES[currentIndex].id}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 1 }}
    className="w-full h-full"
   >
    <CurrentComponent />
   </motion.div>
  </AnimatePresence>

  {/* Navigation UI */}
  <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-8 z-50">
   <button
     onClick={prevFrame}
     className="text-white/30 hover:text-white/80 transition-colors uppercase text-xs tracking-widest"
   >
     <CurrentComponent />
    </motion.div>
  </AnimatePresence>

  {/* Navigation UI */}
  <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-8 z-50">
   <button
     onClick={prevFrame}
     className="text-white/30 hover:text-white/80 transition-colors uppercase text-xs tracking-widest"
   >
    Prev
    </button>

       <div className="flex gap-2">
        {FRAMES.map((f, idx) => (
          <div
           key={f.id}
           className={cn(
              "w-2 h-2 rounded-full transition-all duration-500",
               idx === currentIndex ? "bg-white w-8" : "bg-white/20"
             )}
           />
        ))}
       </div>
         
       <button
          onClick={nextFrame}
          className="text-white/30 hover:text-white/80 transition-colors uppercase text-xs tracking-widest"
       >
        Next
         </button>
        </div>

        <div className="absolute top-8 right-8 z-50 text-white/20 text-[10px] uppercase tracking-[0.5em]">
           {FRAMES[currentIndex].label}
          </div>
         </div>
        )
       }

