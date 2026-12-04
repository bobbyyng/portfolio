import { PageFrame } from "@/components/page-frame";
import { SiteRail } from "@/components/site-rail";
import profileEn from "@/content/profile.json";
import profileHk from "@/content/profile.hk.json";
import type { SiteLocale } from "@/lib/locale";

const HIDDEN_SKILLS = new Set(["PHP", "Laravel", "Yii2", "WordPress"]);

function slugId(prefix: string, index: number) {
  return `${prefix}-${index}`;
}

export function ResumeView({ locale }: { locale: SiteLocale }) {
  const hk = locale === "hk";
  const profile = hk ? profileHk : profileEn;
  const skillGroups = hk ? profileHk.skillGroups : null;
  const name = profile.name;

  return (
    <PageFrame
      rail={
        <SiteRail
          secondary={
            <ResumeToc
              hk={hk}
              name={name}
              role={profile.title}
              jobs={profile.workExperience}
              projects={profile.selectedProjects}
              schools={profile.education}
            />
          }
        />
      }
    >
      <article className="space-y-10">
        <header id="resume-name" className="scroll-mt-8 space-y-3">
          <h2 className="text-lg font-semibold tracking-tight text-ink">{name}</h2>
          <p>{profile.summary}</p>
        </header>

        <section id="resume-work" className="scroll-mt-8 space-y-6">
          <h2 className="text-lg font-semibold tracking-tight text-ink">
            {hk ? "工作經驗" : "Work"}
          </h2>
          {profile.workExperience.map((work, index) => (
            <div key={work.company} id={slugId("resume-job", index)} className="scroll-mt-8 space-y-2">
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

        <section id="resume-projects" className="scroll-mt-8 space-y-4">
          <h2 className="text-lg font-semibold tracking-tight text-ink">
            {hk ? "精選項目" : "Selected work"}
          </h2>
          {profile.selectedProjects.map((project, index) => (
            <div key={project.title} id={slugId("resume-project", index)} className="scroll-mt-8 space-y-1">
              <h3 className="font-semibold text-ink">{project.title}</h3>
              <p>{project.description}</p>
            </div>
          ))}
        </section>

        <section id="resume-skills" className="scroll-mt-8 space-y-3">
          <h2 className="text-lg font-semibold tracking-tight text-ink">
            {hk ? "技能" : "Skills"}
          </h2>
          {Object.entries(profileEn.skills).map(([group, skills]) => {
            const hidden = group === "Backend" ? skills.filter((skill) => HIDDEN_SKILLS.has(skill)) : [];
            const visible = skills.filter((skill) => !hidden.includes(skill));
            return (
              <p key={group}>
                <span className="font-semibold text-ink">
                  {skillGroups?.[group as keyof typeof skillGroups] ?? group}.{" "}
                </span>
                {visible.join(", ")}
                {hidden.length > 0 ? (
                  <>
                    {", "}
                    <span tabIndex={0} className="group/more inline-flex items-baseline outline-none">
                      <span className="inline-block max-w-8 overflow-hidden text-subdued transition-all duration-300 ease-out group-hover/more:max-w-0 group-hover/more:opacity-0 group-focus-within/more:max-w-0 group-focus-within/more:opacity-0 motion-reduce:transition-none">
                        ...
                      </span>
                      <span className="inline-block max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-all duration-300 ease-out group-hover/more:max-w-64 group-hover/more:opacity-100 group-focus-within/more:max-w-64 group-focus-within/more:opacity-100 motion-reduce:transition-none">
                        {hidden.join(", ")}
                      </span>
                    </span>
                  </>
                ) : null}
              </p>
            );
          })}
        </section>

        <section id="resume-education" className="scroll-mt-8 space-y-2">
          <h2 className="text-lg font-semibold tracking-tight text-ink">
            {hk ? "學歷" : "Education"}
          </h2>
          <ul className="ml-4 list-disc space-y-1">
            {profile.education.map((item, index) => (
              <li key={item.institution} id={slugId("resume-school", index)} className="scroll-mt-8">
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

function ResumeToc({
  hk,
  name,
  role,
  jobs,
  projects,
  schools,
}: {
  hk: boolean;
  name: string;
  role: string;
  jobs: { position: string; company: string; period: string }[];
  projects: { title: string }[];
  schools: { institution: string }[];
}) {
  const itemClass = "block py-0.5 text-sm leading-snug text-subdued hover:text-ink";

  return (
    <nav className="space-y-4 text-sm" aria-label={hk ? "目錄" : "Table of contents"}>
      <div className="space-y-1">
        <p className="font-semibold text-ink">
          {hk ? "履歷" : "Resume"}
          <span className="text-subdued"> — {role}</span>
        </p>
        <p className="text-subdued">{hk ? "目錄" : "Table of Contents"}</p>
      </div>
      <a href="#resume-name" className="block font-semibold text-ink">
        {name}
      </a>
      <div className="space-y-1">
        <a href="#resume-work" className="block font-semibold text-ink">
          {hk ? "工作經驗" : "Work"}
        </a>
        {jobs.map((job, index) => (
          <a key={job.company} href={`#${slugId("resume-job", index)}`} className={itemClass}>
            {hk
              ? `${job.position}，${job.company}，${job.period}`
              : `${job.position}, ${job.company}, ${job.period}`}
          </a>
        ))}
      </div>
      <div className="space-y-1">
        <a href="#resume-projects" className="block font-semibold text-ink">
          {hk ? "精選項目" : "Selected work"}
        </a>
        {projects.map((project, index) => (
          <a key={project.title} href={`#${slugId("resume-project", index)}`} className={itemClass}>
            {project.title}
          </a>
        ))}
      </div>
      <a href="#resume-skills" className="block font-semibold text-ink">
        {hk ? "技能" : "Skills"}
      </a>
      <div className="space-y-1">
        <a href="#resume-education" className="block font-semibold text-ink">
          {hk ? "學歷" : "Education"}
        </a>
        {schools.map((school, index) => (
          <a
            key={school.institution}
            href={`#${slugId("resume-school", index)}`}
            className={itemClass}
          >
            {school.institution}
          </a>
        ))}
      </div>
    </nav>
  );
}
