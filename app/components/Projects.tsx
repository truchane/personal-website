import { site } from "../data/site";

export function Projects() {
  return (
    <section id="projects" className="border-t border-border bg-surface">
      <div className="mx-auto max-w-5xl px-6 py-20 md:py-28">
        <h2 className="text-sm font-medium uppercase tracking-widest text-accent">
          Projects
        </h2>
        <p className="mt-4 max-w-xl text-muted">
          Selected technical work — platform safety systems, side projects, and
          tools.
        </p>
        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {site.projects.map((project) => (
            <li
              key={project.id}
              id={`project-${project.id}`}
              className="flex h-full scroll-mt-24 flex-col rounded-2xl border border-border bg-surface-elevated p-6"
            >
              <h3 className="text-lg font-semibold text-foreground">
                {project.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                {project.description}
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
              {project.links.length > 0 && (
                <ul className="mt-5 space-y-2 border-t border-border pt-5">
                  {project.links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-accent-muted transition-colors hover:text-accent"
                      >
                        {link.label} →
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
