import Image from "next/image";
import type { Content, Project } from "@/content/types";
import { Gallery } from "./Gallery";

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-line py-16 md:grid md:grid-cols-[180px_1fr] md:gap-10 md:py-24">
      <h2 className="mb-8 text-sm text-muted md:mb-0 md:pt-1">{title}</h2>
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
      className="inline-flex items-center gap-1 text-accent underline decoration-accent/30 underline-offset-4 transition-colors duration-150 ease-out hover:decoration-accent"
    >
      {children} <span aria-hidden>↗</span>
    </a>
  );
}

// Записи в журнале: «№ 01», «№ 02»
const entry = (mark: string, i: number) => `${mark} ${String(i + 1).padStart(2, "0")}`;

function ProjectCard({ p, i, c }: { p: Project; i: number; c: Content }) {
  return (
    <article id={p.id} className="scroll-mt-20">
      <p className="font-mono text-[13px] leading-5 text-faint">
        <span className="text-ink">{entry(c.ui.entry, i)}</span> · {p.meta}
      </p>
      <h3 className="mt-3 font-serif text-3xl font-medium tracking-[-0.01em] md:text-4xl">{p.title}</h3>
      <p className="mt-4 max-w-2xl text-[17px] leading-relaxed">{p.summary}</p>

      {p.shots && (
        <div className="mt-8">
          <Gallery shots={p.shots} title={p.title} ui={c.ui} />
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
          <li key={point} className="relative pl-5 leading-relaxed before:absolute before:left-0 before:text-faint before:content-['–']">
            {point}
          </li>
        ))}
      </ul>

      <p className="mt-6 font-mono text-[13px] leading-5 text-faint">
        <span className="sr-only">{c.ui.stack}: </span>
        {p.stack.join(" · ")}
      </p>

      {(p.links || p.note) && (
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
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
      <header className="sticky top-0 z-10 border-b border-line bg-bg">
        <nav className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-4 md:px-8">
          <a href="#top" className="shrink-0 font-medium">
            {c.hero.name}
          </a>
          <div className="flex items-center gap-6">
            <ul className="hidden gap-6 text-[15px] text-muted md:flex">
              {c.nav.map(n => (
                <li key={n.href}>
                  <a href={n.href} className="transition-colors duration-150 ease-out hover:text-ink">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={c.ui.switchLang.href}
              hrefLang={c.ui.switchLang.lang}
              lang={c.ui.switchLang.lang}
              className="rounded-md border border-line px-2.5 py-1 text-sm text-muted transition-colors duration-150 ease-out hover:bg-raised hover:text-ink"
            >
              {c.ui.switchLang.label}
            </a>
          </div>
        </nav>
      </header>

      <main id="top" className="mx-auto max-w-5xl px-4 md:px-8">
        <div className="pb-16 pt-16 md:pb-24 md:pt-28">
          <p className="font-mono text-[13px] leading-5 text-faint">{c.hero.role}</p>
          <h1 className="mt-5 font-serif text-5xl font-medium leading-[1.04] tracking-[-0.03em] md:text-7xl">{c.hero.name}</h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted md:text-xl md:leading-relaxed">{c.hero.intro}</p>
          <div className="mt-6 flex gap-6">
            {c.hero.links.map(l => (
              <ExternalLink key={l.href} href={l.href}>
                {l.label}
              </ExternalLink>
            ))}
          </div>

          <dl className="mt-16 grid grid-cols-2 gap-x-8 gap-y-8 border-t border-line pt-8 md:grid-cols-4">
            {c.stats.map(s => (
              <div key={s.label} className="flex flex-col-reverse justify-end gap-1">
                <dt className="text-sm leading-snug text-muted">{s.label}</dt>
                <dd className="font-serif text-4xl font-medium tabular-nums">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <Section id="projects" title={c.sections.projects}>
          <div className="space-y-24">
            {c.projects.map((p, i) => (
              <ProjectCard key={p.id} p={p} i={i} c={c} />
            ))}
          </div>
        </Section>

        <Section id="ai" title={c.sections.ai}>
          <p className="max-w-2xl text-[17px] leading-relaxed">{c.ai.intro}</p>
          <dl className="mt-8 border-b border-line">
            {c.ai.points.map(a => (
              <div key={a.title} className="grid gap-1 border-t border-line py-5 md:grid-cols-[220px_1fr] md:gap-8">
                <dt className="font-medium">{a.title}</dt>
                <dd className="leading-relaxed text-muted">{a.text}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="study" title={c.sections.study}>
          <h3 className="text-xl font-medium">{c.study.place}</h3>
          <p className="mt-3 max-w-2xl leading-relaxed">{c.study.text}</p>
          <p className="mt-4 text-muted">{c.study.interests.join(" · ")}</p>
        </Section>

        <Section id="learn" title={c.sections.learn}>
          <ol className="max-w-2xl space-y-4">
            {c.learn.map((l, i) => (
              <li key={l} className="flex gap-4 leading-relaxed">
                <span className="pt-0.5 font-mono text-[13px] text-faint tabular-nums">{String(i + 1).padStart(2, "0")}</span>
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
