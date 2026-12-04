import type { Metadata } from "next";
import { ResumeView } from "@/components/resume-view";
import { createPageMetadata } from "@/lib/site";
import profile from "@/content/profile.json";

export const metadata: Metadata = createPageMetadata({
  title: "Resume",
  description: profile.summary,
  path: "/en/resume",
});

export default function ResumePage() {
  return <ResumeView locale="en" />;
}
