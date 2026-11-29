import Image from "next/image";
import type { Content, Project } from "@/content/types";
import { Gallery } from "./Gallery";

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-line py-14 md:grid md:grid-cols-[180px_1fr] md:gap-10 md:py-20">
      <h2 className="mb-8 font-mono text-xs uppercase tracking-[0.14em] text-muted md:mb-0 md:pt-1">{title}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1 font-medium text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent"
    >
      {children} <span aria-hidden>↗</span>
    </a>
  );
}

function ProjectCard({ p, c }: { p: Project; c: Content }) {
  return (
    <article id={p.id} className="scroll-mt-20">
      <p className="font-mono text-xs text-muted">{p.meta}</p>
      <h3 className="mt-2 text-2xl font-bold tracking-tight md:text-3xl">{p.title}</h3>
      <p className="mt-4 max-w-2xl text-[17px] leading-relaxed">{p.summary}</p>

      {p.shots && (
        <div className="mt-8">
          <Gallery shots={p.shots} title={p.title} label={c.ui.gallery} openFull={c.ui.openFull} />
        </div>
      )}

      {p.figure && (
        <figure className="mt-8">
          <Image
            src={p.figure.src}
            alt={`${p.title}: ${p.figure.caption}`}
            width={p.figure.width}
            height={p.figure.height}
            sizes="(min-width: 1024px) 760px, 100vw"
            className="w-full rounded-xl border border-line"
          />
          <figcaption className="mt-3 text-sm text-muted">{p.figure.caption}</figcaption>
        </figure>
      )}

      {p.phones && (
        <div className="mt-6 grid grid-cols-3 gap-3 sm:gap-5">
          {p.phones.map(s => (
            <figure key={s.src}>
              <Image
                src={s.src}
                alt={`${p.title}: ${s.caption}`}
                width={s.width}
                height={s.height}
                sizes="(min-width: 1024px) 240px, 33vw"
                className="w-full rounded-2xl border border-line"
              />
              <figcaption className="mt-2 text-xs text-muted sm:text-sm">{s.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}

      <ul className="mt-8 max-w-2xl space-y-3">
        {p.points.map(point => (
          <li key={point} className="relative pl-5 leading-relaxed text-ink/90 before:absolute before:left-0 before:top-[0.7em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-accent">
            {point}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        <span className="sr-only">{c.ui.stack}:</span>
        {p.stack.map(s => (
          <span key={s} className="rounded-full border border-line bg-surface px-3 py-1 font-mono text-xs text-muted">
            {s}
          </span>
        ))}
      </div>

      {(p.links || p.note) && (
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          {p.links?.map(l => (
            <ExternalLink key={l.href} href={l.href}>
              {l.label}
            </ExternalLink>
          ))}
          {p.note && <span className="text-muted">{p.note}</span>}
        </div>
      )}
    </article>
  );
}

export function Portfolio({ c }: { c: Content }) {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-line bg-bg/85 backdrop-blur">
        <nav className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 md:px-8">
          <a href="#top" className="shrink-0 font-bold tracking-tight">
            {c.hero.name}
          </a>
          <ul className="hidden gap-6 text-sm text-muted sm:flex">
            {c.nav.map(n => (
              <li key={n.href} className="shrink-0">
                <a href={n.href} className="hover:text-ink">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="top" className="mx-auto max-w-5xl px-4 md:px-8">
        <div className="pb-14 pt-16 md:pb-20 md:pt-24">
          <p className="font-mono text-sm text-accent">{c.hero.role}</p>
          <h1 className="mt-4 text-5xl font-extrabold tracking-tight md:text-7xl">{c.hero.name}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/85 md:text-xl">{c.hero.intro}</p>
          <div className="mt-6 flex gap-6">
            {c.hero.links.map(l => (
              <ExternalLink key={l.href} href={l.href}>
                {l.label}
              </ExternalLink>
            ))}
          </div>

          <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-4">
            {c.stats.map(s => (
              <div key={s.label} className="bg-surface p-5">
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-3xl font-extrabold tracking-tight text-accent md:text-4xl">{s.value}</dd>
                <dd aria-hidden className="mt-1 text-sm leading-snug text-muted">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <Section id="projects" title={c.sections.projects}>
          <div className="space-y-20">
            {c.projects.map(p => (
              <ProjectCard key={p.id} p={p} c={c} />
            ))}
          </div>
        </Section>

        <Section id="ai" title={c.sections.ai}>
          <p className="max-w-2xl text-[17px] leading-relaxed">{c.ai.intro}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {c.ai.points.map(a => (
              <div key={a.title} className="rounded-xl border border-line bg-surface p-5">
                <h3 className="font-bold">{a.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{a.text}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="study" title={c.sections.study}>
          <h3 className="text-xl font-bold">{c.study.place}</h3>
          <p className="mt-3 max-w-2xl leading-relaxed">{c.study.text}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {c.study.interests.map(i => (
              <li key={i} className="rounded-full bg-accent-soft px-3 py-1 text-sm text-accent">
                {i}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="learn" title={c.sections.learn}>
          <ol className="max-w-2xl space-y-4">
            {c.learn.map((l, i) => (
              <li key={l} className="flex gap-4 leading-relaxed">
                <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                <span>{l}</span>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="contacts" title={c.sections.contacts}>
          <p className="max-w-2xl text-[17px] leading-relaxed">{c.contacts.text}</p>
          <div className="mt-4 flex flex-wrap gap-6">
            {c.contacts.links.map(l => (
              <ExternalLink key={l.href} href={l.href}>
                {l.label}
              </ExternalLink>
            ))}
          </div>
        </Section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-5xl flex-wrap justify-between gap-3 px-4 py-8 text-sm text-muted md:px-8">
          <span>{c.footer.text}</span>
          <ExternalLink href={c.footer.source.href}>{c.footer.source.label}</ExternalLink>
        </div>
      </footer>
    </>
  );
}
