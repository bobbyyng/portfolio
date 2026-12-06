import { HiddenSkills } from "@/components/hidden-skills";
import { PageFrame } from "@/components/page-frame";
import { SiteRail } from "@/components/site-rail";
import { PrintButton } from "@/components/print-button";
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
              certifications={profileEn.certifications}
            />
          }
          hideSecondaryOnMobile
        />
      }
    >
      <article className="space-y-10">
        <header id="resume-name" className="scroll-mt-8 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-semibold tracking-tight text-ink">{name}</h2>
            <PrintButton label={hk ? "下載 / 打印" : "Download / Print"} />
          </div>
          <p>{profile.summary}</p>
        </header>

        <section id="resume-work" className="scroll-mt-8 space-y-6">
          <h2 className="text-lg font-semibold tracking-tight text-ink">
            {hk ? "工作經驗" : "Work"}
          </h2>
          {profile.workExperience.map((work, index) => (
            <div key={work.company} id={slugId("resume-job", index)} className="scroll-mt-8 space-y-2">
              <h3 className="font-semibold text-ink">
                {hk
                  ? `${work.position}，${work.company}`
                  : `${work.position}, ${work.company}`}
              </h3>
              <p className="text-sm text-subdued">{work.period}</p>
              {"summary" in work && work.summary ? <p>{work.summary}</p> : null}
              {work.description.length > 0 ? (
                <ul className="ml-4 list-disc space-y-1">
                  {work.description.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          ))}
        </section>

        <section id="resume-projects" className="scroll-mt-8 space-y-4">
          <h2 className="text-lg font-semibold tracking-tight text-ink">
            {hk ? "精選項目" : "Selected work"}
          </h2>
          {profile.selectedProjects.map((project, index) => (
            <div key={project.title} id={slugId("resume-project", index)} className="scroll-mt-8 space-y-2">
              <h3 className="font-semibold text-ink">{project.title}</h3>
              {"period" in project && project.period ? (
                <p className="text-sm text-subdued">{project.period}</p>
              ) : null}
              {"summary" in project && project.summary ? <p>{project.summary}</p> : null}
              {Array.isArray(project.description) ? (
                <ul className="ml-4 list-disc space-y-1">
                  {project.description.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p>{project.description}</p>
              )}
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
                    <HiddenSkills items={hidden} />
                  </>
                ) : null}
              </p>
            );
          })}
        </section>

        <section id="resume-certifications" className="scroll-mt-8 space-y-2">
          <h2 className="text-lg font-semibold tracking-tight text-ink">
            {hk ? "認證" : "Certifications"}
          </h2>
          <ul className="ml-4 list-disc space-y-1">
            {profileEn.certifications.map((item) => (
              <li key={item.name}>
                <span className="font-semibold text-ink">{item.name}</span>
                {" · "}
                {item.period}
              </li>
            ))}
          </ul>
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
  certifications,
}: {
  hk: boolean;
  name: string;
  role: string;
  jobs: { position: string; company: string; period: string }[];
  projects: { title: string; period?: string }[];
  schools: { institution: string }[];
  certifications: { name: string; period: string }[];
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
            {project.period
              ? hk
                ? `${project.title}，${project.period}`
                : `${project.title}, ${project.period}`
              : project.title}
          </a>
        ))}
      </div>
      <a href="#resume-skills" className="block font-semibold text-ink">
        {hk ? "技能" : "Skills"}
      </a>
      <div className="space-y-1">
        <a href="#resume-certifications" className="block font-semibold text-ink">
          {hk ? "認證" : "Certifications"}
        </a>
        {certifications.map((item) => (
          <a key={item.name} href="#resume-certifications" className={itemClass}>
            {hk ? `${item.name}，${item.period}` : `${item.name}, ${item.period}`}
          </a>
        ))}
      </div>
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
