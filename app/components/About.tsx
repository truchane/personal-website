import { site } from "../data/site";

export function About() {
  return (
    <section id="about" className="border-t border-border bg-surface">
      <div className="mx-auto max-w-5xl px-6 py-20 md:py-28">
        <h2 className="text-sm font-medium uppercase tracking-widest text-accent">
          About
        </h2>
        <div className="mt-8 grid gap-12 md:grid-cols-[1.4fr_1fr]">
          <div className="space-y-5 leading-relaxed text-muted">
            {site.about.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
          <div>
            <h3 className="text-sm font-medium text-foreground">Skills</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {site.about.skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-border bg-surface-elevated px-3 py-1.5 text-sm text-muted"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
