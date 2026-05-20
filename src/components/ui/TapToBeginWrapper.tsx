"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function TapToBeginWrapper({ children }: { children: React.ReactNode }) {
  const [started, setStarted] = useState(false);

  return (
    <>
      <AnimatePresence>
        {!started && (
          <motion.div
            key="overlay"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 1.5, ease: "easeInOut" } }}
            onClick={() => setStarted(true)}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050816] text-white cursor-pointer select-none"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="text-center space-y-8"
            >
              <h1 className="text-3xl md:text-5xl font-light text-gray-300">
                This experience was created especially for you ✨
              </h1>
              <motion.p
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="text-lg md:text-xl text-purple-400 font-medium tracking-widest uppercase"
              >
                Tap anywhere to begin
              </motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {started && children}
    </>
  );
}