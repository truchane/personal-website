import Image from "next/image";
import { site } from "../data/site";

export function Hero() {
  return (
    <section className="mx-auto max-w-5xl px-6 pb-20 pt-24 md:pb-28 md:pt-32">
      <div className="flex flex-col gap-10 md:flex-row md:items-center md:gap-12 lg:gap-16">
        <div className="mx-auto w-full max-w-xs shrink-0 overflow-hidden rounded-2xl border border-border md:mx-0 md:max-w-[17rem] lg:max-w-xs">
          <Image
            src="/hero-cave.jpg"
            alt="Caving in a narrow passage with headlamp"
            width={768}
            height={1024}
            priority
            className="h-auto w-full object-cover object-center"
          />
        </div>

        <div className="min-w-0 flex-1">
          <h1 className="text-4xl font-semibold leading-tight tracking-tight text-foreground md:text-5xl md:leading-tight">
            Hi, I&apos;m {site.name}.
          </h1>
          <p className="mt-4 text-sm font-medium uppercase tracking-widest text-accent">
            {site.title}
            <span className="mt-1 block text-xs">{site.location}</span>
          </p>
          <p className="mt-6 text-lg leading-relaxed text-muted">
            {site.tagline}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#experience"
              className="inline-flex items-center rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-red-600"
            >
              View experience
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              Get in touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
