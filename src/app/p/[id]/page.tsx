import { db } from "@/lib/firebase";
import { doc, getDoc } from "firebase/firestore";
import { CinematicTemplate } from "@/components/templates/CinematicTemplate";
import { notFound } from "next/navigation";

// Since Next 15, dynamic route params must be awaited
export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const docRef = doc(db, "projects", id);
  const docSnap = await getDoc(docRef);

  if (!docSnap.exists()) {
    notFound();
  }

  const project = docSnap.data();

  // Route to different templates based on project.theme
  // For now, we default to Cinematic
  return <CinematicTemplate project={project} />;
}