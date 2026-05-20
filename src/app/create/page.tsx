"use client";

import { useAuth } from "@/context/AuthContext";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2 } from "lucide-react";

export default function CreateProject() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    recipientName: "",
    nickname: "",
    age: "",
    relationship: "",
    theme: "Cinematic",
    memories: "",
  });

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/auth/login");
    }
  }, [user, authLoading, router]);

  const handleNext = () => setStep((s) => s + 1);
  const handleBack = () => setStep((s) => s - 1);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, ownerId: user?.uid }),
      });

      if (!response.ok) throw new Error("Failed to generate project");

      const data = await response.json();
      router.push(`/p/${data.projectId}`);
    } catch (error) {
      console.error(error);
      alert("Something went wrong during generation.");
      setLoading(false);
    }
  };

  if (authLoading || !user) return null;

  return (
    <div className="min-h-screen bg-[#050816] text-white flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-[rgba(255,255,255,0.08)] backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
            Create Experience
          </h1>
          <span className="text-sm text-gray-400">Step {step} of 3</span>
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <h2 className="text-xl font-medium mb-4">Basic Details</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Their Name</label>
                  <input
                    type="text"
                    value={formData.recipientName}
                    onChange={(e) => setFormData({ ...formData, recipientName: e.target.value })}
                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-purple-500 transition-colors"
                    placeholder="e.g. Sarah"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Nickname (Optional)</label>
                  <input
                    type="text"
                    value={formData.nickname}
                    onChange={(e) => setFormData({ ...formData, nickname: e.target.value })}
                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-purple-500 transition-colors"
                    placeholder="e.g. Bear"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Turning Age</label>
                    <input
                      type="number"
                      value={formData.age}
                      onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                      className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-purple-500 transition-colors"
                      placeholder="25"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Relationship</label>
                    <input
                      type="text"
                      value={formData.relationship}
                      onChange={(e) => setFormData({ ...formData, relationship: e.target.value })}
                      className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-purple-500 transition-colors"
                      placeholder="e.g. Best Friend, Sister"
                    />
                  </div>
                </div>
              </div>
              <div className="pt-6 flex justify-end">
                <button
                  onClick={handleNext}
                  disabled={!formData.recipientName || !formData.age || !formData.relationship}
                  className="bg-purple-600 hover:bg-purple-700 disabled:opacity-50 disabled:hover:bg-purple-600 text-white px-8 py-3 rounded-full font-medium transition-colors"
                >
                  Next
                </button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <h2 className="text-xl font-medium mb-4">Memories & Theme</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Theme / Vibe</label>
                  <select
                    value={formData.theme}
                    onChange={(e) => setFormData({ ...formData, theme: e.target.value })}
                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-purple-500 transition-colors appearance-none"
                  >
                    <option value="Cinematic">Cinematic & Emotional</option>
                    <option value="Party Mode">Party Mode (Neon/EDM)</option>
                    <option value="Memories">Scrapbook / Polaroid</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Tell us a favorite memory or inside joke</label>
                  <textarea
                    value={formData.memories}
                    onChange={(e) => setFormData({ ...formData, memories: e.target.value })}
                    rows={4}
                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-purple-500 transition-colors resize-none"
                    placeholder="That time we drove to the beach at 3am..."
                  />
                </div>
                {/* Photo upload placeholder here */}
                <div className="border-2 border-dashed border-white/20 rounded-xl p-8 text-center text-gray-400">
                  <p>Photo upload to Cloudinary (Coming Soon)</p>
                </div>
              </div>
              <div className="pt-6 flex justify-between">
                <button onClick={handleBack} className="text-gray-400 hover:text-white px-6 py-3 font-medium transition-colors">
                  Back
                </button>
                <button
                  onClick={handleNext}
                  className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-full font-medium transition-colors"
                >
                  Next
                </button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8 text-center py-8"
            >
              <h2 className="text-3xl font-bold mb-4">Ready to Create Magic?</h2>
              <p className="text-gray-400 mb-8 max-w-md mx-auto">
                Our AI will now craft a personalized, emotional story based on your inputs and generate a beautiful microsite.
              </p>

              <div className="flex justify-center gap-4">
                <button onClick={handleBack} disabled={loading} className="text-gray-400 hover:text-white px-6 py-3 font-medium transition-colors">
                  Back
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-10 py-4 rounded-full font-bold text-lg transition-all shadow-[0_0_20px_rgba(168,85,247,0.4)] flex items-center gap-2"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    "Generate Experience"
                  )}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}