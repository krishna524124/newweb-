import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { SkillsDisplay } from "@/components/sections/SkillsDisplay";

export const metadata: Metadata = {
  title: "Skills — Krishna Yadav",
  description:
    "Technical skills and expertise of Krishna Yadav across AI, data science, hardware, and quantitative finance.",
};

export default function SkillsPage() {
  return (
    <div className="pt-28 pb-20 px-6 max-w-7xl mx-auto">
      <PageHeader
        eyebrow="Capabilities"
        title="Skills &"
        titleAccent="Expertise"
      />
      <SkillsDisplay />
    </div>
  );
}
