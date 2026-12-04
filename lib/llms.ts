import { getAllBlogPosts } from "@/lib/blog";
import { pickBilingual } from "@/lib/blog-lang";
import { localizedPath, type SiteLocale } from "@/lib/locale";
import { getAllProjects, getProjectDescription } from "@/lib/projects";
import { siteConfig } from "@/lib/site";
import profile from "@/content/profile.json";
import profileHk from "@/content/profile.hk.json";

function abs(path: string): string {
  return new URL(path, siteConfig.url).toString();
}

function line(locale: SiteLocale, path: string, title: string, description?: string): string {
  const url = abs(localizedPath(locale, path));
  const detail = description?.replace(/\s+/g, " ").trim();
  return detail ? `- [${title}](${url}): ${detail}` : `- [${title}](${url})`;
}

function attr(source: string, name: string): string | null {
  const match = source.match(new RegExp(`\\b${name}=["']([^"']*)["']`));
  return match?.[1]?.trim() || null;
}

/** Turn MDX into plain text with both languages kept. */
export function mdxToPlainText(source: string): string {
  let text = source;

  text = text.replace(/<BilingualHeading\b([\s\S]*?)\/>/g, (_, attrs: string) => {
    const level = Number(attrs.match(/level=\{(\d)\}/)?.[1] ?? 2);
    const hashes = "#".repeat(level === 3 ? 3 : 2);
    const en = attr(attrs, "en");
    const zh = attr(attrs, "zh");
    return `\n\n${hashes} ${en ?? ""}\n${zh ? `${hashes} ${zh}` : ""}\n`;
  });

  text = text.replace(/<BilingualParagraph\b([\s\S]*?)\/>/g, (_, attrs: string) => {
    const en = attr(attrs, "en");
    const zh = attr(attrs, "zh");
    return `\n\n${en ?? ""}\n\n${zh ?? ""}\n`;
  });

  text = text.replace(/<BilingualSolutionList\b([\s\S]*?)\/>/g, (block) => {
    const items: string[] = [];
    const itemRe =
      /enLabel:\s*"([^"]*)"[\s\S]*?\ben:\s*"([^"]*)"[\s\S]*?zhLabel:\s*"([^"]*)"[\s\S]*?\bzh:\s*"([^"]*)"/g;
    let match: RegExpExecArray | null;
    while ((match = itemRe.exec(block)) !== null) {
      items.push(`- ${match[1]}: ${match[2]}\n- ${match[3]}: ${match[4]}`);
    }
    return items.length ? `\n\n${items.join("\n")}\n` : "\n";
  });

  text = text.replace(/!\[[^\]]*]\([^)]*\)/g, "");
  text = text.replace(/<[^>]+>/g, "");
  return text.replace(/\n{3,}/g, "\n\n").trim();
}

export function buildLlmsTxt(): string {
  const posts = getAllBlogPosts();
  const projects = getAllProjects();

  const enNotes = posts.map((post) =>
    line(
      "en",
      `/blog/${post.slug}`,
      pickBilingual(post.metadata.title, "en") ?? post.metadata.title,
      pickBilingual(post.metadata.summary, "en") ?? undefined
    )
  );
  const hkNotes = posts.map((post) =>
    line(
      "hk",
      `/blog/${post.slug}`,
      pickBilingual(post.metadata.title, "zh") ?? post.metadata.title,
      pickBilingual(post.metadata.summary, "zh") ?? undefined
    )
  );
  const enProjects = projects.map((project) =>
    line(
      "en",
      `/projects/${project.slug}`,
      pickBilingual(project.metadata.title, "en") ?? String(project.metadata.title),
      pickBilingual(getProjectDescription(project), "en") ?? undefined
    )
  );
  const hkProjects = projects.map((project) =>
    line(
      "hk",
      `/projects/${project.slug}`,
      pickBilingual(project.metadata.title, "zh") ?? String(project.metadata.title),
      pickBilingual(getProjectDescription(project), "zh") ?? undefined
    )
  );

  return [
    "# Bobby Yeung",
    "",
    `> ${profile.summaryShort}`,
    "",
    "Personal site of Bobby Yeung, a software developer in Hong Kong. English pages live under /en. Traditional Chinese (Hong Kong) pages live under /hk. The same note or project keeps one slug in both languages.",
    "",
    `Full article text for language models: ${abs("/llms-full.txt")}`,
    "",
    "## English",
    line("en", "/", "Home", profile.summaryShort),
    line("en", "/resume", "Resume", profile.summary),
    line("en", "/blog", "Notes", "Study notes on AI, RAG, agents, Java, and databases."),
    line("en", "/projects", "Projects", "Selected backend, AI, and platform work."),
    ...enNotes,
    ...enProjects,
    "",
    "## 繁體中文（香港）",
    line("hk", "/", "首頁", profileHk.summaryShort),
    line("hk", "/resume", "履歷", profileHk.summary),
    line("hk", "/blog", "筆記", "AI、RAG、agent、Java 與資料庫筆記。"),
    line("hk", "/projects", "項目", "後端、AI 與平台項目。"),
    ...hkNotes,
    ...hkProjects,
    "",
    "## Contact",
    `- [GitHub](${profile.contact.github})`,
    `- [LinkedIn](${profile.contact.linkedin})`,
    "",
  ].join("\n");
}

export function buildLlmsFullTxt(): string {
  const posts = getAllBlogPosts();
  const projects = getAllProjects();

  const noteSections = posts.map((post) => {
    const title = post.metadata.title;
    const date = post.metadata.date ? `Date: ${post.metadata.date}` : "";
    return [
      `## ${title}`,
      "",
      date,
      `English: ${abs(localizedPath("en", `/blog/${post.slug}`))}`,
      `繁體中文: ${abs(localizedPath("hk", `/blog/${post.slug}`))}`,
      "",
      mdxToPlainText(post.content),
    ]
      .filter(Boolean)
      .join("\n");
  });

  const projectSections = projects.map((project) => {
    const title = String(project.metadata.title);
    return [
      `## ${title}`,
      "",
      `English: ${abs(localizedPath("en", `/projects/${project.slug}`))}`,
      `繁體中文: ${abs(localizedPath("hk", `/projects/${project.slug}`))}`,
      "",
      mdxToPlainText(project.content),
    ].join("\n");
  });

  return [
    "# Bobby Yeung",
    "",
    "## English summary",
    profile.summary,
    "",
    "## 繁體中文簡介",
    profileHk.summary,
    "",
    "# Notes",
    "",
    noteSections.join("\n\n"),
    "",
    "# Projects",
    "",
    projectSections.join("\n\n"),
    "",
  ].join("\n");
}
