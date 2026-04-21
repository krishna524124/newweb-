import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContactContent } from "@/components/sections/ContactContent";

export const metadata: Metadata = {
  title: "Contact — Krishna Yadav",
  description:
    "Get in touch with Krishna Yadav for opportunities, collaborations, and interesting conversations.",
};

export default function ContactPage() {
  return (
    <div className="pt-28 pb-20 px-6 max-w-7xl mx-auto">
      <PageHeader
        eyebrow="Get In Touch"
        title="Let's Build"
        titleAccent="Together"
      />
      <ContactContent />
    </div>
  );
}
