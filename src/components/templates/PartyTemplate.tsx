"use client";

import { motion } from "framer-motion";
import { ReactLenis } from "lenis/react";

export function PartyTemplate({ project }: { project: Record<string, unknown> }) {
  const content = project.aiGeneratedContent as {
    heading: string;
    introText: string;
    storySections: { title: string; text: string }[];
    endingMessage: string;
  };

  if (!content) return <div>Loading...</div>;

  return (
    <ReactLenis root>
      <div className="min-h-screen bg-black text-white font-mono overflow-hidden">
        {/* Neon Hero */}
        <section className="h-screen flex flex-col items-center justify-center p-4 relative">
          <motion.h1
            animate={{ textShadow: ["0 0 20px #f0f", "0 0 40px #0ff", "0 0 20px #f0f"] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="text-6xl md:text-8xl font-black text-center uppercase tracking-tighter"
          >
            {content.heading}
          </motion.h1>
          <p className="mt-8 text-2xl text-[#0ff] drop-shadow-[0_0_10px_rgba(0,255,255,0.8)] max-w-2xl text-center">
            {content.introText}
          </p>
        </section>

        {/* Story Grid */}
        <section className="py-20 px-4 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {content.storySections?.map((section, idx: number) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.05 }}
              className="bg-gray-900 border-2 border-[#f0f] p-8 rounded-xl shadow-[0_0_15px_#f0f]"
            >
              <h2 className="text-3xl font-bold mb-4 text-[#0ff]">{section.title}</h2>
              <p className="text-lg leading-relaxed">{section.text}</p>
            </motion.div>
          ))}
        </section>

        {/* Ending */}
        <section className="h-[50vh] flex items-center justify-center text-center p-4">
          <motion.h2
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 1 }}
            className="text-4xl md:text-6xl font-black text-[#f0f] drop-shadow-[0_0_20px_#f0f]"
          >
            {content.endingMessage}
          </motion.h2>
        </section>
      </div>
    </ReactLenis>
  );
}