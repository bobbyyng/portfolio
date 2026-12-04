import type { Metadata } from "next";
import { HomeView } from "@/components/home-view";
import { createPageMetadata } from "@/lib/site";
import profile from "@/content/profile.json";

export const metadata: Metadata = {
  ...createPageMetadata({
    title: "Bobby Yeung",
    description: profile.summaryShort,
    path: "/en",
  }),
  title: { absolute: "Bobby Yeung" },
};

export default function Home() {
  return <HomeView locale="en" />;
}
