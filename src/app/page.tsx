import { Hero } from "@/components/Hero";
import { SmoothScroll } from "@/components/SmoothScroll";

export default function Home() {
  return (
    <SmoothScroll>
      <main className="flex min-h-screen flex-col items-center justify-between bg-[#050816]">
        <Hero />

        {/* Placeholder for future sections */}
        <section className="min-h-screen w-full flex items-center justify-center border-t border-white/10" id="demo">
          <div className="text-center">
            <h2 className="text-4xl font-bold mb-4 text-white">How it Works</h2>
            <p className="text-gray-400">1. Create Project &rarr; 2. Let AI Write &rarr; 3. Share the Magic</p>
          </div>
        </section>
      </main>
    </SmoothScroll>
  );
}