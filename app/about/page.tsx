import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { AboutContent } from "@/components/sections/AboutContent";

export const metadata: Metadata = {
  title: "About — Krishna Yadav",
  description:
    "The story behind Krishna Yadav — physics graduate, AI engineer, and future founder.",
};

export default function AboutPage() {
  return (
    <div className="pt-28 pb-20 px-6 max-w-7xl mx-auto">
      <PageHeader
        eyebrow="About Me"
        title="The Story Behind the"
        titleAccent="Code"
      />
      <AboutContent />
    </div>
  );
}
