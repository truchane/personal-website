import { site } from "../data/site";

export function Leadership() {
  return (
    <section className="border-t border-border">
      <div className="mx-auto max-w-5xl px-6 py-20 md:py-28">
        <h2 className="text-sm font-medium uppercase tracking-widest text-accent">
          Leadership
        </h2>
        <p className="mt-4 max-w-xl text-muted">
          Beyond engineering — coordinating rescue operations, classes, and
          cave conservation across the Western U.S.
        </p>
        <ul className="mt-12 space-y-8">
          {site.leadership.map((role) => (
            <li
              key={role.title}
              className="rounded-2xl border border-border bg-surface-elevated p-6"
            >
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-semibold text-foreground">{role.title}</h3>
                <span className="text-sm text-muted">{role.period}</span>
              </div>
              <p className="mt-1 text-sm font-medium text-accent-muted">
                {role.organization}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                {role.description}
              </p>
              {"details" in role &&
                role.details?.map((detail) => (
                  <p
                    key={detail.slice(0, 40)}
                    className="mt-3 text-sm leading-relaxed text-muted"
                  >
                    {detail}
                  </p>
                ))}
              {role.links.length > 0 && (
                <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
                  {role.links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-accent transition-colors hover:text-accent-muted"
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
