import Image from "next/image";
import { site } from "../data/site";

export function Hero() {
  return (
    <section className="mx-auto max-w-5xl px-6 pb-20 pt-24 md:pb-28 md:pt-32">
      <div className="flex flex-col gap-10 md:flex-row md:items-center md:gap-12 lg:gap-16">
        <div className="mx-auto w-full max-w-xs shrink-0 md:mx-0 md:max-w-[17rem] lg:max-w-xs">
          <div className="overflow-hidden rounded-2xl border border-border">
            <div
              className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              aria-label="Photo gallery — scroll horizontally to browse"
            >
              {site.heroPhotos.map((photo, index) => (
                <div
                  key={photo.src}
                  className="w-full shrink-0 snap-center"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    priority={index === 0}
                    className="aspect-[3/4] h-auto w-full object-cover object-center"
                  />
                </div>
              ))}
            </div>
          </div>
          {site.heroPhotos.length > 1 && (
            <p className="mt-2 text-center text-xs text-muted">
              Scroll to see more →
            </p>
          )}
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
