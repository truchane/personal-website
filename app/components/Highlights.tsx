import { site } from "../data/site";

export function Highlights() {
  return (
    <section id="highlights" className="border-t border-border bg-surface">
      <div className="mx-auto max-w-5xl px-6 py-20 md:py-28">
        <h2 className="text-sm font-medium uppercase tracking-widest text-accent">
          Highlights
        </h2>
        <p className="mt-4 max-w-xl text-muted">
          Featured profiles, talks, and media.
        </p>
        <ul className="mt-12 space-y-4">
          {site.highlights.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-2xl border border-border bg-surface-elevated p-6 transition-colors hover:border-accent/40"
              >
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="font-semibold text-foreground group-hover:text-accent">
                    {item.title}
                  </h3>
                  <span className="text-sm text-muted">{item.source}</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
