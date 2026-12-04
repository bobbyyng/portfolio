import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Bobby Yeung's Portfolio",
    short_name: "Bobby Yeung",
    description:
      "Portfolio of Bobby Yeung — software developer building AI/RAG agents, scalable RESTful services and internal platforms.",
    start_url: "/en",
    lang: "en",
    display: "standalone",
    background_color: "#121212",
    theme_color: "#121212",
  };
}
