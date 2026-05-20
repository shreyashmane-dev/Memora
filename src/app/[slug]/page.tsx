import { db } from "@/lib/firebase";
import { collection, query, where, getDocs } from "firebase/firestore";
import { CinematicTemplate } from "@/components/templates/CinematicTemplate";
import { PartyTemplate } from "@/components/templates/PartyTemplate";
import { MemoriesTemplate } from "@/components/templates/MemoriesTemplate";
import { MinimalTemplate } from "@/components/templates/MinimalTemplate";
import { AnimeTemplate } from "@/components/templates/AnimeTemplate";
import { TapToBeginWrapper } from "@/components/ui/TapToBeginWrapper";
import { notFound } from "next/navigation";

// Since Next 15, dynamic route params must be awaited
export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  // Find project by slug
  const projectsRef = collection(db, "projects");
  const q = query(projectsRef, where("shareSlug", "==", slug));
  const querySnapshot = await getDocs(q);

  if (querySnapshot.empty) {
    notFound();
  }

  const projectDoc = querySnapshot.docs[0];
  const project = projectDoc.data() as Record<string, unknown>;

  // Check Unlock Time
  if (project.unlockTime) {
    const unlockDate = new Date(project.unlockTime as string);
    if (new Date() < unlockDate) {
      return (
        <div className="min-h-screen bg-[#050816] flex items-center justify-center text-white p-4 text-center">
          <div>
            <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
              This surprise unlocks soon ✨
            </h1>
            <p className="text-xl text-gray-400">
              Come back on {unlockDate.toLocaleString()}
            </p>
          </div>
        </div>
      );
    }
  }

  const theme = project.theme as string;

  const renderTemplate = () => {
    switch (theme) {
      case "Party Mode":
        return <PartyTemplate project={project} />;
      case "Memories":
        return <MemoriesTemplate project={project} />;
      case "Minimal Luxury":
        return <MinimalTemplate project={project} />;
      case "Anime":
        return <AnimeTemplate project={project} />;
      case "Cinematic":
      default:
        return <CinematicTemplate project={project} />;
    }
  };

  return (
    <TapToBeginWrapper>
      {renderTemplate()}
    </TapToBeginWrapper>
  );
}