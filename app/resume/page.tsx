import type { Metadata } from "next";
import { PageFrame } from "@/components/page-frame";
import { SectionRail } from "@/components/site-chrome";
import { createPageMetadata } from "@/lib/site";
import profile from "@/content/profile.json";

export const metadata: Metadata = createPageMetadata({
  title: "Resume",
  description: profile.summary,
  path: "/resume",
});

export default function ResumePage() {
  return (
    <PageFrame
      rail={
        <SectionRail
          backHref="/"
          title="Resume"
          description={`${profile.title} · ${profile.location}`}
        />
      }
    >
      <article className="space-y-10">
        <header className="space-y-3">
          <h2 className="text-lg font-semibold tracking-tight text-ink">{profile.name}</h2>
          <p>{profile.summary}</p>
        </header>

        <section className="space-y-6">
          <h2 className="text-lg font-semibold tracking-tight text-ink">Work</h2>
          {profile.workExperience.map((work) => (
            <div key={work.company} className="space-y-2">
              <h3 className="font-semibold text-ink">
                {work.position}, {work.company}
              </h3>
              <p className="text-sm text-subdued">{work.period}</p>
              <ul className="ml-4 list-disc space-y-1">
                {work.description.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-semibold tracking-tight text-ink">Selected work</h2>
          {profile.selectedProjects.map((project) => (
            <div key={project.title} className="space-y-1">
              <h3 className="font-semibold text-ink">{project.title}</h3>
              <p>{project.description}</p>
            </div>
          ))}
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold tracking-tight text-ink">Skills</h2>
          {Object.entries(profile.skills).map(([group, skills]) => (
            <p key={group}>
              <span className="font-semibold text-ink">{group}. </span>
              {skills.join(", ")}
            </p>
          ))}
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold tracking-tight text-ink">Education</h2>
          <ul className="ml-4 list-disc space-y-1">
            {profile.education.map((item) => (
              <li key={item.institution}>
                <span className="font-semibold text-ink">{item.institution}</span>
                {" · "}
                {item.degree}
                {" · "}
                {item.period}
              </li>
            ))}
          </ul>
        </section>
      </article>
    </PageFrame>
  );
}
