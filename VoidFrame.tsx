"use client"

  import React from "react
  import { motion } from "framer-motion"

  export default function VoidFrame() {
   return (
       <div className="relative w-full h-full overflow-hidden bg-black flex items-center justify-center">
          <motion.div
             initial={{ scale: 0, opacity: 0 }}
             animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.5, 0.2] }}
             transition={{
              duration: 8,
              repeat: Infinity
              ease: "easeInOut"
           }}
           className="w-64 h-64 rounded-full bg-white/10 blur-3xl"
         />

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 3 }}
            className="absolute text-white/30 font-light tracking-widest uppercase text-sm"
           >
             The Void is Potential
            </motion.div>
          </div>
         )
       }
