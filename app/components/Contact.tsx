import { site } from "../data/site";
import { ContactForm } from "./ContactForm";

export function Contact() {
  return (
    <section id="contact" className="border-t border-border bg-surface">
      <div className="mx-auto max-w-5xl px-6 py-20 md:py-28">
        <h2 className="text-sm font-medium uppercase tracking-widest text-accent">
          Contact
        </h2>
        <p className="mt-4 max-w-xl text-lg text-muted">
          Interested in working together or just want to connect? Send a message
          below.
        </p>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          <div className="rounded-2xl border border-border bg-surface-elevated p-6 md:p-8">
            <ContactForm />
          </div>

          <div className="flex flex-col justify-center gap-6">
            <div>
              <h3 className="text-sm font-medium text-foreground">
                Or reach me directly
              </h3>
              <p className="mt-2 text-sm text-muted">
                Prefer email or LinkedIn? Those work too.
              </p>
            </div>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex w-fit items-center rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              {site.email}
            </a>
            <a
              href={site.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit text-sm font-medium text-muted transition-colors hover:text-accent"
            >
              LinkedIn →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
