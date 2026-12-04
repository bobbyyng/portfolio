import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "筆記",
  description: "AI、RAG、agent、Java 與資料庫筆記。",
  path: "/hk/blog",
});

export { default } from "../../blog/page";
