"use client";

import { motion } from "framer-motion";
import { ReactLenis } from "lenis/react";

export function AnimeTemplate({ project }: { project: Record<string, unknown> }) {
  const content = project.aiGeneratedContent as {
    heading: string;
    introText: string;
    storySections: { title: string; text: string }[];
    endingMessage: string;
  };

  if (!content) return <div>Loading...</div>;

  return (
    <ReactLenis root>
      <div className="min-h-screen bg-[#fff0f5] text-[#ff69b4] font-sans relative overflow-hidden">
        {/* Sakura petals bg effect placeholder */}
        <div className="absolute inset-0 pointer-events-none opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>

        {/* Anime Hero */}
        <section className="h-screen flex flex-col items-center justify-center p-8 text-center relative z-10">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 100 }}
            className="bg-white p-12 rounded-3xl shadow-[0_0_40px_rgba(255,105,180,0.3)] border-4 border-[#ffb6c1]"
          >
            <h1 className="text-4xl md:text-6xl font-black mb-6 drop-shadow-md">
              {content.heading} ✨
            </h1>
            <p className="text-xl md:text-2xl font-bold text-gray-700 max-w-2xl mx-auto">
              {content.introText}
            </p>
          </motion.div>
        </section>

        {/* Manga Panels */}
        <section className="py-20 px-4 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 z-10 relative">
          {content.storySections?.map((section, idx: number) => (
            <motion.div
              key={idx}
              initial={{ x: idx % 2 === 0 ? -100 : 100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              className="bg-white border-8 border-gray-900 p-6 shadow-xl transform transition hover:scale-105"
            >
              <h2 className="text-2xl font-black mb-4 uppercase text-gray-900 border-b-4 border-gray-900 pb-2">{section.title}</h2>
              <p className="text-lg leading-relaxed text-gray-800 font-medium">{section.text}</p>
            </motion.div>
          ))}
        </section>

        {/* Ending */}
        <section className="h-[50vh] flex items-center justify-center text-center p-8 z-10 relative">
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <h2 className="text-4xl md:text-5xl font-black text-white drop-shadow-[0_4px_4px_rgba(255,105,180,1)] bg-[#ff69b4] px-8 py-4 rounded-full border-4 border-white">
              {content.endingMessage} 🌸
            </h2>
          </motion.div>
        </section>
      </div>
    </ReactLenis>
  );
}