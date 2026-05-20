"use client";

import { motion } from "framer-motion";
import { Canvas } from "@react-three/fiber";
import { Float, Stars } from "@react-three/drei";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

function FloatingBalloons() {
  return (
    <Float speed={1.5} rotationIntensity={1} floatIntensity={2}>
      <mesh position={[2, 0, -5]}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial color="#8B5CF6" roughness={0.1} metalness={0.8} />
      </mesh>
      <mesh position={[-2, 1, -4]}>
        <sphereGeometry args={[0.4, 32, 32]} />
        <meshStandardMaterial color="#EC4899" roughness={0.1} metalness={0.8} />
      </mesh>
      <mesh position={[0, -1, -3]}>
        <sphereGeometry args={[0.6, 32, 32]} />
        <meshStandardMaterial color="#A855F7" roughness={0.1} metalness={0.8} />
      </mesh>
    </Float>
  );
}

export function Hero() {
  const { user } = useAuth();

  return (
    <div className="relative h-screen w-full overflow-hidden bg-[#050816]">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 5] }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
          <FloatingBalloons />
        </Canvas>
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <h1 className="mb-6 bg-gradient-to-r from-purple-400 via-pink-500 to-purple-600 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent sm:text-7xl">
            Create Unforgettable <br />
            Birthday Experiences
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mx-auto mb-10 max-w-2xl text-lg text-gray-300 sm:text-xl"
        >
          AI-powered, cinematic, and emotional birthday microsites. Not just a card, but a memory they will cherish forever.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="flex flex-col gap-4 sm:flex-row"
        >
          <Link
            href={user ? "/dashboard" : "/auth/signup"}
            className="rounded-full bg-purple-600 px-8 py-4 font-bold text-white transition-all hover:bg-purple-700 hover:shadow-[0_0_30px_rgba(139,92,246,0.5)]"
          >
            Start Creating
          </Link>
          <Link
            href="#demo"
            className="rounded-full bg-white/10 px-8 py-4 font-bold text-white backdrop-blur-md transition-all hover:bg-white/20"
          >
            View Demo
          </Link>
        </motion.div>
      </div>

      {/* Decorative Gradients */}
      <div className="pointer-events-none absolute -bottom-1/2 -left-1/2 h-full w-full rounded-full bg-purple-900/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-1/2 -top-1/2 h-full w-full rounded-full bg-pink-900/20 blur-[120px]" />
    </div>
  );
}