import type { Metadata } from "next";
import { HomeView } from "@/components/home-view";
import { createPageMetadata } from "@/lib/site";
import profile from "@/content/profile.hk.json";

export const metadata: Metadata = {
  ...createPageMetadata({
    title: "Bobby Yeung",
    description: profile.summaryShort,
    path: "/hk",
  }),
  title: { absolute: "Bobby Yeung" },
};

export default function HkHomePage() {
  return <HomeView locale="hk" />;
}
