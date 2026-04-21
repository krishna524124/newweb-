import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { ResumeContent } from "@/components/sections/ResumeContent";

export const metadata: Metadata = {
  title: "Resume — Krishna Yadav",
  description:
    "Professional profile, experience, education, and certifications of Krishna Yadav.",
};

export default function ResumePage() {
  return (
    <div className="pt-28 pb-20 px-6 max-w-7xl mx-auto">
      <PageHeader
        eyebrow="CV"
        title="Professional"
        titleAccent="Profile"
      />
      <ResumeContent />
    </div>
  );
}
