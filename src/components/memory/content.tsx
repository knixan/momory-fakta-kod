import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { findGame, trackHref } from "@/lib/catalog";
import {
  Arrow,
  Container,
  Eyebrow,
  PageNav,
  SiteFooter,
  SiteHeader,
} from "../site/shell";

/*
  Gemensamma byggstenar för spelsidorna: sidlayout, sektioner, faktarutor,
  tips och kodblock. Allt bygger på färgtokens i globals.css, så alla 48
  spel ser likadana ut och bara innehållet skiljer dem åt.

  Principer:
  - En sektion = en fråga ("Snabbfakta", "I djupet"). Kort rubrik, luft runt.
  - Kod visas alltid mörk och monospace, text alltid ljus och proportionell,
    så ögat direkt ser skillnad på syntax och förklaring.
  - Inga emojis eller ikoner i innehållet.
*/

export function gameMetadata(path: string): Metadata {
  const { game, track } = findGame(path);
  return {
    title: `${game.title} – ${track.name}`,
    description: game.description,
  };
}

export function GamePage({
  path,
  subtitle,
  children,
}: {
  /** Spelets route, t.ex. "/ts/generics". Titel och språk hämtas ur katalogen. */
  path: string;
  subtitle?: string;
  children: ReactNode;
}) {
  const { track, game, index, prev, next } = findGame(path);

  return (
    <>
      <SiteHeader />
      <main>
        <Container>
          <PageNav
            back={{ href: trackHref(track), label: track.name }}
            crumbs={[
              { label: "Alla ämnen", href: "/" },
              { label: track.name, href: trackHref(track) },
              { label: game.title },
            ]}
          />
          <header className="mb-10 mt-10 grid gap-6 md:grid-cols-[1fr_minmax(0,20rem)] md:items-end">
            <div>
              <Eyebrow>
                {track.name} · {index + 1} av {track.games.length}
              </Eyebrow>
              <h1 className="mt-5 text-4xl font-medium tracking-tight sm:text-5xl">
                {game.title}
              </h1>
            </div>
            <p className="text-sm leading-relaxed text-muted">
              {subtitle ?? game.description}
            </p>
          </header>

          <div className="space-y-8">{children}</div>

          <nav
            aria-label="Fler spel i samma ämne"
            className="mt-16 grid gap-4 sm:grid-cols-2"
          >
            {prev ? (
              <PagerLink href={prev.href} label="Föregående" title={prev.title} />
            ) : (
              <PagerLink
                href={trackHref(track)}
                label="Tillbaka"
                title={`Alla inriktningar i ${track.name}`}
              />
            )}
            {next ? (
              <PagerLink href={next.href} label="Nästa" title={next.title} next />
            ) : (
              <PagerLink href="/" label="Klart" title="Välj ett nytt ämne" next />
            )}
          </nav>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}

function PagerLink({
  href,
  label,
  title,
  next = false,
}: {
  href: string;
  label: string;
  title: string;
  next?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`group flex items-center gap-4 rounded-card border border-line bg-surface p-5 shadow-card transition-all duration-200 hover:border-line-strong hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
        next ? "flex-row-reverse text-right sm:col-start-2" : ""
      }`}
    >
      <Arrow
        className={`shrink-0 text-muted transition-all duration-200 group-hover:text-accent ${
          next ? "group-hover:translate-x-1" : "rotate-180 group-hover:-translate-x-1"
        }`}
      />
      <span className="flex-1">
        <span className="block text-xs font-medium uppercase tracking-[0.12em] text-muted">
          {label}
        </span>
        <span className="mt-1 block font-semibold text-ink">{title}</span>
      </span>
    </Link>
  );
}

export function Section({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-panel border border-line bg-surface p-6 shadow-card sm:p-10">
      <h2 className="mb-8 text-2xl font-medium tracking-tight text-ink sm:text-3xl">
        {title}
      </h2>
      <div className="space-y-8">{children}</div>
    </section>
  );
}

export function SubHeading({ children }: { children: ReactNode }) {
  return (
    <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-slate">
      {children}
    </h3>
  );
}

export function FactGrid({
  columns = 3,
  children,
}: {
  columns?: 2 | 3 | 4;
  children: ReactNode;
}) {
  const cols = {
    2: "sm:grid-cols-2",
    3: "sm:grid-cols-2 lg:grid-cols-3",
    4: "sm:grid-cols-2 lg:grid-cols-4",
  }[columns];
  return <div className={`grid gap-3 ${cols}`}>{children}</div>;
}

export function Fact({
  title,
  code = false,
  children,
}: {
  title: string;
  /** Visa rubriken som kod (t.ex. en symbol eller typ). */
  code?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-line bg-canvas p-5">
      <p
        className={
          code
            ? "inline-block rounded-md bg-code px-2 py-0.5 font-mono text-[13px] text-code-fg"
            : "font-semibold text-ink"
        }
      >
        {title}
      </p>
      <div className="mt-2 text-sm leading-relaxed text-muted">{children}</div>
    </div>
  );
}

export function Note({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-2xl bg-accent-soft/60 p-5">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
        {label}
      </p>
      <div className="mt-2 text-sm leading-relaxed text-ink-soft">
        {children}
      </div>
    </div>
  );
}

export function TopicGrid({ children }: { children: ReactNode }) {
  return <div className="grid gap-x-10 gap-y-10 lg:grid-cols-2">{children}</div>;
}

export function Topic({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <article className="min-w-0">
      <h3 className="mb-3 text-lg font-semibold tracking-tight text-ink">
        {title}
      </h3>
      <div className="space-y-3 text-sm leading-relaxed text-muted">
        {children}
      </div>
    </article>
  );
}

export function List({ children }: { children: ReactNode }) {
  return (
    <ul className="list-disc space-y-1.5 pl-5 marker:text-line-strong">
      {children}
    </ul>
  );
}

/** Framhävd term i löptext. */
export function Term({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-ink">{children}</strong>;
}

export function Code({
  children,
  label,
}: {
  children: string;
  /** Valfritt filnamn eller språk som visas ovanför koden. */
  label?: string;
}) {
  return (
    <figure className="overflow-hidden rounded-2xl bg-code">
      {label && (
        <figcaption className="border-b border-white/10 px-4 py-2 font-mono text-[11px] text-code-muted">
          {label}
        </figcaption>
      )}
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed text-code-fg">
        <code>{children}</code>
      </pre>
    </figure>
  );
}

export function InlineCode({ children }: { children: ReactNode }) {
  return (
    <code className="rounded-md border border-line bg-sunken px-1.5 py-0.5 font-mono text-[0.85em] text-ink">
      {children}
    </code>
  );
}
