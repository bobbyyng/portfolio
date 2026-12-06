import Link from "next/link";
import { connection } from "next/server";
import { PageFrame } from "@/components/page-frame";
import { SiteRail } from "@/components/site-rail";
import { ProjectStack } from "@/components/project-stack";
import { getAllBlogPosts } from "@/lib/blog";
import { pickBilingualTitle, splitBilingualLabel } from "@/lib/blog-lang";
import { localizedPath, type SiteLocale } from "@/lib/locale";
import { getAllProjects } from "@/lib/projects";
import { estimateReadingMinutes } from "@/lib/reading-time";
import { shuffle } from "@/lib/shuffle";
import profileEn from "@/content/profile.json";
import profileHk from "@/content/profile.hk.json";

export async function HomeView({ locale }: { locale: SiteLocale }) {
  // Request-time render so each visit can shuffle the featured lists.
  await connection();

  const notes = shuffle(getAllBlogPosts()).slice(0, 5);
  const projects = shuffle(getAllProjects()).slice(0, 5);
  const covers = shuffle(getAllProjects())
    .map((project) =>
      typeof project.metadata.cover === "string" ? project.metadata.cover.split("?")[0] : null
    )
    .filter((src): src is string => Boolean(src))
    .slice(0, 4);
  const profile = locale === "hk" ? profileHk : profileEn;
  const notesLabel = locale === "hk" ? "筆記" : "Notes";
  const projectsLabel = locale === "hk" ? "項目" : "Projects";

  return (
    <PageFrame rail={<SiteRail />}>
      <div className="space-y-3">
        <p>{profile.summaryShort}</p>
        <p>
          {locale === "hk" ? "詳情請看我的" : "More detail is in my "}
          <Link
            href={localizedPath(locale, "/resume")}
            className="font-semibold text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink/50"
          >
            {locale === "hk" ? "履歷" : "resume"}
          </Link>
          {locale === "hk" ? "。" : "."}
        </p>
      </div>

      <section className="flex flex-col gap-2 leading-tight">
        <Link
          href={localizedPath(locale, "/blog")}
          className="group inline-flex items-center gap-2 py-1 font-semibold text-ink"
        >
          <h2>{notesLabel}</h2>
          <sup className="text-subdued">{getAllBlogPosts().length}</sup>
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="size-3 fill-none stroke-current stroke-2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        </Link>
        <ul className="ml-4 list-disc space-y-0.5">
          {notes.map((post) => {
            const split = splitBilingualLabel(post.metadata.title);
            const title =
              locale === "hk"
                ? split?.zh ?? post.metadata.title
                : split?.en ?? post.metadata.title;
            return (
              <li key={post.slug}>
                <Link
                  href={localizedPath(locale, `/blog/${post.slug}`)}
                  className="block rounded-md px-1.5 py-0.5 font-semibold text-ink hover:bg-alpha"
                >
                  <span>{title}</span>
                  {post.metadata.tags?.[0] ? (
                    <span className="ml-2 inline-block bg-alpha px-1.5 py-px text-[12px] font-semibold text-body/80">
                      {post.metadata.tags[0]}
                    </span>
                  ) : null}
                  <span className="ml-2 text-[12px] font-medium text-subdued">
                    {estimateReadingMinutes(post.content)}{" "}
                    {locale === "hk" ? "分鐘" : "min"}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="flex flex-col gap-2 leading-tight">
        <Link
          href={localizedPath(locale, "/projects")}
          className="group inline-flex items-center gap-2 py-1 font-semibold text-ink"
        >
          <h2>{projectsLabel}</h2>
          <sup className="text-subdued">{getAllProjects().length}</sup>
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="size-3 fill-none stroke-current stroke-2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        </Link>
        <ul className="ml-4 list-disc space-y-0.5">
          {projects.map((project) => (
            <li key={project.slug}>
              <Link
                href={localizedPath(locale, `/projects/${project.slug}`)}
                className="block rounded-md px-1.5 py-0.5 font-semibold text-ink hover:bg-alpha"
              >
                {pickBilingualTitle(project.metadata.title, locale === "hk" ? "zh" : "en")}
              </Link>
            </li>
          ))}
        </ul>
        {covers.length > 0 ? (
          <ProjectStack
            covers={covers}
            href={localizedPath(locale, "/projects")}
            label={projectsLabel}
          />
        ) : null}
      </section>
    </PageFrame>
  );
}
