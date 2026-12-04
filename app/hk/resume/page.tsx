import type { Metadata } from "next";
import { ResumeView } from "@/components/resume-view";
import { createPageMetadata } from "@/lib/site";
import profile from "@/content/profile.hk.json";

export const metadata: Metadata = createPageMetadata({
  title: "履歷",
  description: profile.summary,
  path: "/hk/resume",
});

export default function HkResumePage() {
  return <ResumeView locale="hk" />;
}
