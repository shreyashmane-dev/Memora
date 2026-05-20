"use client";

import { motion } from "framer-motion";
import { ReactLenis } from "lenis/react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function CinematicTemplate({ project }: { project: Record<string, unknown> }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".story-section", {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.3,
        scrollTrigger: {
          trigger: ".story-container",
          start: "top center",
          end: "bottom center",
          scrub: 1,
        }
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const content = project.aiGeneratedContent as {
    heading: string;
    introText: string;
    storySections: { title: string; text: string }[];
    endingMessage: string;
  };

  if (!content) return <div className="min-h-screen bg-black flex items-center justify-center text-white">Loading content...</div>;

  return (
    <ReactLenis root>
      <div ref={containerRef} className="min-h-screen bg-[#050816] text-white overflow-hidden font-sans">

        {/* Intro Hero Section */}
        <section className="h-screen flex flex-col items-center justify-center text-center p-4 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2, ease: "easeOut" }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-9xl font-extrabold tracking-tighter mb-6 bg-gradient-to-b from-white to-gray-500 bg-clip-text text-transparent">
              {content.heading}
            </h1>
            <p className="text-xl md:text-3xl text-gray-400 font-light max-w-3xl mx-auto leading-relaxed">
              {content.introText}
            </p>
          </motion.div>

          <motion.div
            className="absolute bottom-10"
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <span className="text-sm tracking-widest uppercase text-gray-500">Scroll to explore</span>
          </motion.div>
        </section>

        {/* Story Sections */}
        <section className="story-container min-h-screen py-32 px-4 max-w-4xl mx-auto space-y-32">
          {content.storySections?.map((section, idx: number) => (
            <div key={idx} className="story-section bg-white/5 border border-white/10 p-8 md:p-12 rounded-3xl backdrop-blur-sm">
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-purple-400">{section.title}</h2>
              <p className="text-lg md:text-2xl leading-relaxed text-gray-300">{section.text}</p>
            </div>
          ))}
        </section>

        {/* Ending Section */}
        <section className="h-screen flex items-center justify-center text-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2 }}
          >
            <h2 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">
              {content.endingMessage}
            </h2>
          </motion.div>
        </section>

      </div>
    </ReactLenis>
  );
}