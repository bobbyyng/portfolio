import { PageFrame } from "@/components/page-frame";
import { HomeRail } from "@/components/site-chrome";
import profileEn from "@/content/profile.json";
import profileHk from "@/content/profile.hk.json";
import type { SiteLocale } from "@/lib/locale";

export function ResumeView({ locale }: { locale: SiteLocale }) {
  const hk = locale === "hk";
  const profile = hk ? profileHk : profileEn;
  const skillGroups = hk ? profileHk.skillGroups : null;

  return (
    <PageFrame rail={<HomeRail />}>
      <article className="space-y-10">
        <header className="space-y-3">
          <h2 className="text-lg font-semibold tracking-tight text-ink">
            {hk ? profileHk.chineseName : profile.name}
          </h2>
          <p>{profile.summary}</p>
        </header>

        <section className="space-y-6">
          <h2 className="text-lg font-semibold tracking-tight text-ink">
            {hk ? "工作經驗" : "Work"}
          </h2>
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
          <h2 className="text-lg font-semibold tracking-tight text-ink">
            {hk ? "精選項目" : "Selected work"}
          </h2>
          {profile.selectedProjects.map((project) => (
            <div key={project.title} className="space-y-1">
              <h3 className="font-semibold text-ink">{project.title}</h3>
              <p>{project.description}</p>
            </div>
          ))}
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold tracking-tight text-ink">
            {hk ? "技能" : "Skills"}
          </h2>
          {Object.entries(profileEn.skills).map(([group, skills]) => (
            <p key={group}>
              <span className="font-semibold text-ink">
                {skillGroups?.[group as keyof typeof skillGroups] ?? group}.{" "}
              </span>
              {skills.join(", ")}
            </p>
          ))}
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold tracking-tight text-ink">
            {hk ? "學歷" : "Education"}
          </h2>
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
