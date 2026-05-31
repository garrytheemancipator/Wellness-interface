"use client"

import React, { useState } from "react"
import { motion } from "framer-motion"

interface Particle {
 id: number;
 x: number;
 y: number;
 color: string;
}

export default function CreationFrame() {
  const [particles, setParticles] = useState<Particle[]>([])

  const addParticle = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newParticle: Particle = {
       id: Date.now(),
       x,
       y,
       color: `hsl(${Math.random() * 360}, 70%, 70%)`
    }
    setParticles((prev) => [...prev, newParticle])
    if (particles.length > 50) {
        setParticles((prev) => prev.slice(1))
    }
   }

   return (
     <div
       className="relative w-full h-full overflow-hidden bg-slate-950 cursor-crosshair"
       onMouseDown={addParticle}
     >
      <div className="absolute top-10 left-1/2 -translate-x-1/2 text-white/30 text-sm tracking-[0.3em] pointer-events-none uppercase">
         Conscious Creation
      </div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/20 text-xs pointer-events-none uppercase">
         Click to manifest
      </div>

      {particles.map((p) => (
         <motion.div
            key={p.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="absolute w-4 h-4 rounded-full blur-sm"
            style={{
               left: p.x - 8,
               top: p.y - 8,
               backgroundColor: p.color,
               boxShadow: `0 0 20px ${p.color}`
            }}
           />
         ))}
        </div>
      )
    }
