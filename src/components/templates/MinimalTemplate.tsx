"use client";

import { motion } from "framer-motion";
import { ReactLenis } from "lenis/react";

export function MinimalTemplate({ project }: { project: Record<string, unknown> }) {
  const content = project.aiGeneratedContent as {
    heading: string;
    introText: string;
    storySections: { title: string; text: string }[];
    endingMessage: string;
  };

  if (!content) return <div>Loading...</div>;

  return (
    <ReactLenis root>
      <div className="min-h-screen bg-[#0a0a0a] text-[#d4af37] font-sans tracking-wide">
        {/* Luxury Hero */}
        <section className="h-screen flex flex-col items-center justify-center p-8 text-center border-b border-[#d4af37]/20">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 2 }}>
            <h1 className="text-4xl md:text-6xl font-light uppercase tracking-widest mb-8">
              {content.heading}
            </h1>
            <div className="w-16 h-[1px] bg-[#d4af37] mx-auto mb-8"></div>
            <p className="text-lg md:text-xl text-gray-400 font-light max-w-2xl mx-auto leading-loose">
              {content.introText}
            </p>
          </motion.div>
        </section>

        {/* Elegant Sections */}
        <section className="py-32 px-8 max-w-4xl mx-auto space-y-32">
          {content.storySections?.map((section, idx: number) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="text-center"
            >
              <h2 className="text-2xl font-medium uppercase tracking-widest mb-6">{section.title}</h2>
              <p className="text-lg leading-loose text-gray-300 font-light">{section.text}</p>
            </motion.div>
          ))}
        </section>

        {/* Ending */}
        <section className="h-[50vh] flex items-center justify-center text-center p-8 border-t border-[#d4af37]/20">
          <h2 className="text-2xl md:text-3xl uppercase tracking-widest font-light">
            {content.endingMessage}
          </h2>
        </section>
      </div>
    </ReactLenis>
  );
}