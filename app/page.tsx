import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { PageFrame } from "@/components/page-frame";
import { HomeRail } from "@/components/site-chrome";
import { getAllBlogPosts } from "@/lib/blog";
import { splitBilingualLabel } from "@/lib/blog-lang";
import { getAllProjects } from "@/lib/projects";
import profile from "@/content/profile.json";

export default function Home() {
  const notes = getAllBlogPosts().slice(0, 5);
  const projects = getAllProjects().slice(0, 5);
  const covers = getAllProjects()
    .map((project) =>
      typeof project.metadata.cover === "string" ? project.metadata.cover.split("?")[0] : null
    )
    .filter((src): src is string => Boolean(src))
    .slice(0, 4);

  return (
    <PageFrame rail={<HomeRail />}>
      <div className="space-y-3">
        <p>{profile.summaryShort}</p>
        <p>
          More detail is in my{" "}
          <Link
            href="/resume"
            className="font-semibold text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink/50"
          >
            resume
          </Link>
          .
        </p>
      </div>

      <section className="flex flex-col gap-2 leading-tight">
        <Link href="/blog" className="group inline-flex items-center gap-2 py-1 font-semibold text-ink">
          <h2>Notes</h2>
          <sup className="text-subdued">{getAllBlogPosts().length}</sup>
          <ChevronRight className="size-3 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
        <ul className="ml-4 list-disc space-y-0.5">
          {notes.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="block rounded-md px-1.5 py-0.5 font-semibold text-ink hover:bg-alpha"
              >
                <span>{splitBilingualLabel(post.metadata.title)?.en ?? post.metadata.title}</span>
                {post.metadata.tags?.[0] ? (
                  <span className="ml-2 inline-block bg-alpha px-1.5 py-px text-[12px] font-semibold text-body/80">
                    {post.metadata.tags[0]}
                  </span>
                ) : null}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-2 leading-tight">
        <Link href="/projects" className="group inline-flex items-center gap-2 py-1 font-semibold text-ink">
          <h2>Projects</h2>
          <sup className="text-subdued">{getAllProjects().length}</sup>
          <ChevronRight className="size-3 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
        <ul className="ml-4 list-disc space-y-0.5">
          {projects.map((project) => (
            <li key={project.slug}>
              <Link
                href={`/projects/${project.slug}`}
                className="block rounded-md px-1.5 py-0.5 font-semibold text-ink hover:bg-alpha"
              >
                {project.metadata.title}
              </Link>
            </li>
          ))}
        </ul>
        {covers.length > 0 ? (
          <Link href="/projects" className="relative mt-6 block h-36 w-36" aria-label="Project covers">
            {covers.map((src, index) => (
              <span
                key={src}
                className="album-card absolute inset-3 overflow-hidden bg-card"
                style={{
                  transform: `rotate(${(index - 1.5) * 4}deg) translateY(${index * 2}px)`,
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="" className="h-full w-full object-cover" />
              </span>
            ))}
          </Link>
        ) : null}
      </section>
    </PageFrame>
  );
}
