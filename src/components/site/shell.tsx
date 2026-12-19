import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { totalGames, tracks } from "@/lib/catalog";

/*
  Sidskal som delas av startsidan, språksidorna och spelsidorna.
  Inga ikoner utöver en pil för riktning: fokus ska ligga på innehållet
  och koden, inte på dekor.
*/

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

export function SiteHeader() {
  return (
    <header className="py-6">
      <Container className="flex items-center justify-between gap-4">
        <Link
          href="/"
          className="group inline-flex items-baseline gap-2 rounded-md text-[15px] font-semibold tracking-tight text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <span className="font-mono text-accent">{"{ }"}</span>
          Memory för kod
        </Link>
        <p className="hidden text-sm text-muted sm:block">
          {tracks.length} ämnen · {totalGames} spel
        </p>
      </Container>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line py-10">
      <Container className="flex flex-col justify-between gap-3 text-sm text-muted sm:flex-row">
        <p>Memory för kod. Repetera programmering ett par i taget.</p>
        <p>
          Kod och design av{" "}
          <a
            href="https://kodochdesign.se"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-accent"
          >
            Josefine
          </a>
        </p>
      </Container>
    </footer>
  );
}

export function Breadcrumbs({
  items,
}: {
  items: { label: string; href?: string }[];
}) {
  return (
    <nav aria-label="Brödsmulor">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted">
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-2">
            {i > 0 && (
              <span aria-hidden className="text-line-strong">
                /
              </span>
            )}
            {item.href ? (
              <Link
                href={item.href}
                className="rounded transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-ink">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Tydlig tillbaka-knapp med pil, överst på språk- och spelsidor. */
export function BackLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2 rounded-full border border-line bg-surface py-2 pl-3 pr-4 text-sm font-medium text-ink shadow-card transition-all duration-200 hover:border-line-strong hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      <Arrow className="rotate-180 text-muted transition-all duration-200 group-hover:-translate-x-0.5 group-hover:text-accent" />
      {label}
    </Link>
  );
}

/** Rad med tillbaka-knapp och brödsmulor. */
export function PageNav({
  back,
  crumbs,
}: {
  back: { href: string; label: string };
  crumbs: { label: string; href?: string }[];
}) {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
      <BackLink href={back.href} label={back.label} />
      <Breadcrumbs items={crumbs} />
    </div>
  );
}

/** Liten etikett ovanför rubriker, som "Accuracy"-chipet i inspirationen. */
export function Eyebrow({
  children,
  tone = "light",
}: {
  children: ReactNode;
  tone?: "light" | "dark";
}) {
  const styles =
    tone === "dark"
      ? "border-white/15 bg-white/10 text-[#ddd8ce]"
      : "border-line bg-surface text-muted";
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium ${styles}`}
    >
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
      {children}
    </span>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      fill="none"
      className={`h-4 w-4 ${className}`}
    >
      <path
        d="M3 8h10m0 0L9 4m4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Mörk panel med hero-bilden. Används på startsidan och språksidorna. */
export function HeroPanel({
  children,
  size = "lg",
}: {
  children: ReactNode;
  size?: "lg" | "md";
}) {
  return (
    <div
      className={`relative isolate overflow-hidden rounded-panel bg-ink-soft text-[#f3f1ec] shadow-lift ${
        size === "lg" ? "min-h-[520px]" : "min-h-[340px]"
      }`}
    >
      <Image
        src="/images/premium-hero.png"
        alt=""
        fill
        priority
        sizes="(min-width: 1152px) 1152px, 100vw"
        className="-z-20 object-cover object-[70%_center]"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#1c1b20] via-[#1c1b20]/85 to-[#1c1b20]/10"
      />
      <div
        className={`flex h-full flex-col justify-end ${
          size === "lg"
            ? "min-h-[520px] p-7 sm:p-12"
            : "min-h-[340px] p-7 sm:p-10"
        }`}
      >
        {children}
      </div>
    </div>
  );
}

export function Stat({ value, label }: { value: ReactNode; label: string }) {
  return (
    <div>
      <p className="text-2xl font-semibold tabular-nums tracking-tight">
        {value}
      </p>
      <p className="text-sm text-[#b9b4ab]">{label}</p>
    </div>
  );
}
