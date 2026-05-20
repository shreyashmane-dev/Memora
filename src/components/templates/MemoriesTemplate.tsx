"use client";

import { motion } from "framer-motion";
import { ReactLenis } from "lenis/react";

export function MemoriesTemplate({ project }: { project: Record<string, unknown> }) {
  const content = project.aiGeneratedContent as {
    heading: string;
    introText: string;
    storySections: { title: string; text: string }[];
    endingMessage: string;
  };

  if (!content) return <div>Loading...</div>;

  return (
    <ReactLenis root>
      <div className="min-h-screen bg-[#f4ebd0] text-[#3e2723] font-serif overflow-hidden bg-[url('https://www.transparenttextures.com/patterns/paper.png')]">
        {/* Scrapbook Hero */}
        <section className="h-screen flex flex-col items-center justify-center p-8 text-center relative">
          <motion.div
            initial={{ rotate: -5 }}
            animate={{ rotate: 0 }}
            className="bg-white p-6 pb-20 shadow-xl border border-gray-200 max-w-3xl transform -rotate-2"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-4 font-script" style={{ fontFamily: 'Brush Script MT, cursive' }}>
              {content.heading}
            </h1>
            <p className="text-xl md:text-2xl font-medium leading-relaxed">
              {content.introText}
            </p>
          </motion.div>
        </section>

        {/* Polaroids */}
        <section className="py-20 px-8 max-w-6xl mx-auto flex flex-wrap justify-center gap-12">
          {content.storySections?.map((section, idx: number) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`bg-white p-4 pb-16 shadow-2xl max-w-md ${idx % 2 === 0 ? 'rotate-3' : '-rotate-3'}`}
            >
              <div className="w-full h-48 bg-gray-200 mb-4 flex items-center justify-center border border-dashed border-gray-400">
                <span className="text-gray-400">Photo Here</span>
              </div>
              <h2 className="text-2xl font-bold mb-2 font-script" style={{ fontFamily: 'Brush Script MT, cursive' }}>{section.title}</h2>
              <p className="text-lg leading-relaxed text-gray-700">{section.text}</p>
            </motion.div>
          ))}
        </section>

        {/* Ending */}
        <section className="py-32 flex items-center justify-center text-center p-4">
          <h2 className="text-4xl md:text-5xl font-bold font-script transform -rotate-2" style={{ fontFamily: 'Brush Script MT, cursive' }}>
            {content.endingMessage}
          </h2>
        </section>
      </div>
    </ReactLenis>
  );
}