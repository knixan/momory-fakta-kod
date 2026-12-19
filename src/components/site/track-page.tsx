import type { Metadata } from "next";
import Link from "next/link";
import { getTrack, groups, trackHref, tracks } from "@/lib/catalog";
import {
  Arrow,
  Container,
  Eyebrow,
  HeroPanel,
  PageNav,
  SiteFooter,
  SiteHeader,
  Stat,
} from "./shell";

export function trackMetadata(id: string): Metadata {
  const track = getTrack(id);
  return { title: track.name, description: track.intro };
}

/** Sida för ett språk: visar dess inriktningar i inlärningsordning. */
export function TrackPage({ id }: { id: string }) {
  const track = getTrack(id);
  const group = groups.find((g) => g.id === track.group);
  const related = tracks.filter(
    (t) => t.group === track.group && t.id !== track.id
  );

  return (
    <>
      <SiteHeader />
      <main>
        <Container>
          <PageNav
            back={{ href: "/", label: "Alla ämnen" }}
            crumbs={[{ label: "Alla ämnen", href: "/" }, { label: track.name }]}
          />

          <div className="mt-6">
            <HeroPanel size="md">
              <div className="max-w-xl">
                <Eyebrow tone="dark">{group?.name}</Eyebrow>
                <h1 className="mt-5 text-4xl font-medium tracking-tight sm:text-6xl">
                  {track.name}
                </h1>
                <p className="mt-4 max-w-md leading-relaxed text-[#cfcac1]">
                  {track.intro}
                </p>
                <dl className="mt-8 flex gap-10 border-t border-white/10 pt-5">
                  <Stat value={track.games.length} label="inriktningar" />
                </dl>
              </div>
            </HeroPanel>
          </div>

          <section aria-labelledby="inriktningar" className="pt-20">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2
                id="inriktningar"
                className="text-3xl font-medium tracking-tight sm:text-4xl"
              >
                Inriktningar
              </h2>
              <p className="text-sm text-muted">
                Ordnade från grund till fördjupning.
              </p>
            </div>

            <ol className="mt-8 grid gap-4 sm:grid-cols-2">
              {track.games.map((game, i) => (
                <li key={game.href}>
                  <Link
                    href={game.href}
                    className="group flex h-full items-start gap-5 rounded-card border border-line bg-surface p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <span className="pt-0.5 font-mono text-sm text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1">
                      <span className="block text-lg font-semibold tracking-tight text-ink">
                        {game.title}
                      </span>
                      <span className="mt-1 block text-sm leading-relaxed text-muted">
                        {game.description}
                      </span>
                    </span>
                    <Arrow className="mt-1.5 shrink-0 text-muted transition-all duration-200 group-hover:translate-x-1 group-hover:text-accent" />
                  </Link>
                </li>
              ))}
            </ol>
          </section>

          {related.length > 0 && (
            <section aria-labelledby="fler" className="pt-20">
              <h2
                id="fler"
                className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.14em] text-slate"
              >
                Mer inom {group?.name.toLowerCase()}
                <span aria-hidden className="h-px flex-1 bg-line" />
              </h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {related.map((t) => (
                  <li key={t.id}>
                    <Link
                      href={trackHref(t)}
                      className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-line-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      {t.name}
                      <span className="font-mono text-[11px] text-muted">
                        {t.games.length}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
