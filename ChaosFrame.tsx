"use client"

import React, { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

const DISTRACTIONS = [
  "NEW NOTIFICATION",
  "BUY NOW!",
  "YOU WON!",
  "CLICK HERE",
  "DOOMSCROLLING",
  "INFINITE FEED",
  "DOOMSDAY",
  "REACTION",
  "LIKE",
  "SHARE",
  "ALGORITHM",
  " dopamine hit",
  "WAITING...",
  "LATEST NEWS",
  "BREAKING",
  "TRENDING",
]


 export default function ChaosFrame() {
   const [elements, setElements] = useState<{ id: number; x: number; y: number; text: string; color: string }[]>([])

   useEffect(() => {
     const interval = setInterval(() => {
      const newElement = {
        id: Date.now(),
        x: Math.random() * 80 + 10, // 10% to 90%
        y: Math.random() * 80 + 10, // 10% to 90%
        text: DISTRACTIONS[Math.floor(Math.random() * DISTRACTIONS.length)],
        color: ["text-red-500", "text-blue-500", "text-yellow-500", "text-green-500", "text-purple-500", "text-pink-500"][Math.floor(Math.random() *6)],
       }
       setElements((prev) => [...prev.slice(-15), newElement])
     }, 150)

     return () => clearInterval(interval)
    }, [])
    
    return (
      <div className="relative w-full h-full overflow-hidden bg-black text-white">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle,_var(--tw-gradient-stops))] from-gray-700 via-black to-black" />

        <AnimatePresence>
           {elements.map((el) => (
              <motion.div
                key={el.id}
                initial={{ scale: 0, opacity: 0, rotate: Math.random() * 360 - 180 }}
                animate={{ scale: 1.5, opacity: 1, rotate: Math.random() * 360 - 180 }}
                exit={{ scale: 3, opacity: 0 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className={cn(
                   "absolute text-xl font-bold whitespace-nowrap pointer-events-none",
                   el.color
                )}
                style={{
                  left: `${el.x}%`,
                  top: `${el.y}%`,
                }}
              >
               {el.text}
              </motion.div>
            ))}
          </AnimatePresence>

          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
             <motion.h1
                animate={{ opacity: [0.1, 0.5, 0.1] }}
                transition={{ duration: 0.1, repeat: Infinity }}
                className="text-4xl font-black tracking-tighter text-white/10 uppercase"
             >
                Too Much Noise
              </motion.h1>
           </div>

           <div className="absolute inset-0 pointer-events-none bg-white/5 mix-blend-overlay animate-pulse" />
         </div>
        )
      }
