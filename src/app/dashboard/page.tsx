"use client";

import { useAuth } from "@/context/AuthContext";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { db } from "@/lib/firebase";
import { collection, query, where, getDocs } from "firebase/firestore";
import Link from "next/link";
import { motion } from "framer-motion";
import { PlusCircle, Loader2 } from "lucide-react";

interface Project {
  id: string;
  recipientName: string;
  theme: string;
  shareSlug?: string;
  createdAt: string;
}

export default function Dashboard() {
  const { user, loading: authLoading, logout } = useAuth();
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/auth/login");
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    async function fetchProjects() {
      if (!user) return;
      try {
        const q = query(collection(db, "projects"), where("ownerId", "==", user.uid));
        const querySnapshot = await getDocs(q);
        const fetchedProjects = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as Project[];
        setProjects(fetchedProjects);
      } catch (error) {
        console.error("Error fetching projects:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchProjects();
  }, [user]);

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#050816]">
        <Loader2 className="w-8 h-8 text-purple-500 animate-spin" />
      </div>
    );
  }

  const getShareUrl = (project: Project) => {
    return `${window.location.origin}/${project.shareSlug || project.id}`;
  };

  const handleNativeShare = async (project: Project) => {
    const url = getShareUrl(project);
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${project.recipientName}'s Birthday Experience`,
          text: `Hey ${project.recipientName} ✨\nI made something special for your birthday ❤️\n\nOpen this:\n`,
          url: url,
        });
      } catch (error) {
        console.error("Error sharing:", error);
      }
    }
  };

  const handleCopyLink = async (project: Project) => {
    const url = getShareUrl(project);
    await navigator.clipboard.writeText(url);
    alert("Link copied to clipboard!");
  };

  const handleWhatsAppShare = (project: Project) => {
    const url = getShareUrl(project);
    const text = `Hey ${project.recipientName} ✨\nI made something special for your birthday ❤️\n\nOpen this:\n${url}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#050816] p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-12">
          <h1 className="text-3xl font-bold text-white">My Projects</h1>
          <div className="flex items-center gap-4">
            <span className="text-gray-400">{user?.email}</span>
            <button onClick={logout} className="text-sm text-gray-400 hover:text-white transition-colors">
              Logout
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Create New Project Card */}
          <Link href="/create">
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="h-64 rounded-2xl border-2 border-dashed border-white/20 bg-white/5 flex flex-col items-center justify-center gap-4 cursor-pointer hover:bg-white/10 hover:border-purple-500/50 transition-all group"
            >
              <div className="w-16 h-16 rounded-full bg-purple-500/20 flex items-center justify-center group-hover:bg-purple-500/30 transition-colors">
                <PlusCircle className="w-8 h-8 text-purple-400" />
              </div>
              <span className="text-lg font-medium text-gray-300 group-hover:text-white">Create New Project</span>
            </motion.div>
          </Link>

          {/* Project List */}
          {projects.map((project) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="h-64 rounded-2xl bg-[rgba(255,255,255,0.08)] border border-white/10 p-6 flex flex-col relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-4">
                <span className="px-3 py-1 text-xs font-medium bg-purple-500/20 text-purple-300 rounded-full border border-purple-500/30">
                  {project.theme}
                </span>
              </div>
              <div className="flex-1 mt-8">
                <h3 className="text-2xl font-bold text-white mb-2">{project.recipientName}&apos;s Birthday</h3>
                <p className="text-sm text-gray-400">Created {new Date(project.createdAt).toLocaleDateString()}</p>
              </div>
              <div className="flex gap-2">
                <Link
                  href={`/${project.shareSlug || project.id}`}
                  className="flex-1 text-center py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-medium transition-colors"
                >
                  View Page
                </Link>
              </div>
              <div className="flex gap-2 mt-2">
                <button
                  onClick={() => handleNativeShare(project)}
                  className="flex-1 px-2 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg text-xs font-medium transition-colors"
                >
                  Native Share
                </button>
                <button
                  onClick={() => handleCopyLink(project)}
                  className="flex-1 px-2 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg text-xs font-medium transition-colors"
                >
                  Copy Link
                </button>
                <button
                  onClick={() => handleWhatsAppShare(project)}
                  className="flex-1 px-2 py-2 bg-[#25D366]/20 text-[#25D366] border border-[#25D366]/50 hover:bg-[#25D366]/30 rounded-lg text-xs font-medium transition-colors"
                >
                  WhatsApp
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}