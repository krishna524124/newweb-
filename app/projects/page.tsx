import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProjectsGrid } from "@/components/sections/ProjectsGrid";

export const metadata: Metadata = {
  title: "Projects — Krishna Yadav",
  description:
    "AI, ML, hardware, and quantitative finance projects by Krishna Yadav.",
};

export default function ProjectsPage() {
  return (
    <div className="pt-28 pb-20 px-6 max-w-7xl mx-auto">
      <PageHeader
        eyebrow="Portfolio"
        title="Built with"
        titleAccent="Precision"
      />
      <ProjectsGrid />
    </div>
  );
}
