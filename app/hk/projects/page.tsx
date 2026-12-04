import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "項目",
  description: "後端、AI 與平台項目。",
  path: "/hk/projects",
});

export { default } from "../../projects/page";
