import { site } from "../data/site";

const projectTitles = Object.fromEntries(
  site.projects.map((project) => [project.id, project.title]),
);

export function Experience() {
  return (
    <section id="experience" className="border-t border-border">
      <div className="mx-auto max-w-5xl px-6 py-20 md:py-28">
        <h2 className="text-sm font-medium uppercase tracking-widest text-accent">
          Experience
        </h2>
        <div className="mt-12 space-y-14">
          {site.experience.map((job) => (
            <div key={job.company}>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="text-lg font-semibold text-foreground">
                  {job.company}
                </h3>
                <span className="text-sm text-muted">{job.location}</span>
              </div>
              <div className="mt-6 space-y-8 border-l border-border pl-6">
                {job.roles.map((role) => (
                  <div key={role.title}>
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                      <h4 className="font-medium text-foreground/90">
                        {role.title}
                      </h4>
                      <span className="text-sm text-muted">{role.period}</span>
                    </div>
                    <ul className="mt-3 space-y-3">
                      {role.highlights.map((highlight) => (
                        <li
                          key={highlight.text.slice(0, 40)}
                          className="text-sm leading-relaxed text-muted"
                        >
                          <p>{highlight.text}</p>
                          {"projectId" in highlight && highlight.projectId && (
                            <a
                              href={`#project-${highlight.projectId}`}
                              className="mt-1 inline-block text-accent-muted transition-colors hover:text-accent"
                            >
                              {projectTitles[highlight.projectId]} →
                            </a>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-surface-elevated p-6">
            <h3 className="text-sm font-medium uppercase tracking-widest text-accent">
              Education
            </h3>
            <p className="mt-3 font-medium text-foreground">
              {site.education.degree}
            </p>
            <p className="mt-1 text-sm text-muted">
              {site.education.school} · {site.education.year}
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-surface-elevated p-6">
            <h3 className="text-sm font-medium uppercase tracking-widest text-accent">
              Certifications
            </h3>
            <ul className="mt-4 space-y-2">
              {site.certifications.map((cert) => (
                <li key={cert} className="text-sm text-muted">
                  {cert}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
