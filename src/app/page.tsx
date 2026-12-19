import Link from "next/link";
import {
  Arrow,
  Container,
  Eyebrow,
  HeroPanel,
  SiteFooter,
  SiteHeader,
  Stat,
} from "@/components/site/shell";
import { groups, totalGames, trackHref, tracks } from "@/lib/catalog";

const steps = [
  {
    title: "Välj ett ämne",
    text: "Varje språk är uppdelat i inriktningar, ordnade från grund till fördjupning.",
  },
  {
    title: "Matcha par",
    text: "Vänd två kort i taget och para ihop begrepp med kod eller förklaring.",
  },
  {
    title: "Läs och repetera",
    text: "Under varje spel finns faktarutor och kodexempel att gå tillbaka till.",
  },
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Container>
          <HeroPanel>
            <div className="max-w-xl">
              <Eyebrow tone="dark">Repetera inför prov och läxförhör</Eyebrow>
              <h1 className="mt-6 text-4xl font-medium leading-[1.05] tracking-tight sm:text-6xl">
                Lär dig koden.
                <br />
                Ett par i taget.
              </h1>
              <p className="mt-5 max-w-md text-base leading-relaxed text-[#cfcac1] sm:text-lg">
                Memoryspel som parar ihop syntax med betydelse, med faktarutor
                och kodexempel till varje spel.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#amnen"
                  className="inline-flex items-center gap-2 rounded-full bg-[#ddd8ce] px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink-soft"
                >
                  Välj ämne
                  <Arrow />
                </a>
                <a
                  href="#sa-fungerar-det"
                  className="rounded-full px-4 py-2.5 text-sm font-medium text-[#cfcac1] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  Så fungerar det
                </a>
              </div>
              <dl className="mt-10 flex gap-10 border-t border-white/10 pt-6">
                <Stat value={tracks.length} label="ämnen" />
                <Stat value={totalGames} label="spel" />
              </dl>
            </div>
          </HeroPanel>

          <section
            id="sa-fungerar-det"
            aria-labelledby="sa-rubrik"
            className="scroll-mt-8 pt-24"
          >
            <div className="rounded-panel border border-line bg-surface p-7 shadow-card sm:p-12">
              <Eyebrow>Så fungerar det</Eyebrow>
              <h2
                id="sa-rubrik"
                className="mt-5 max-w-lg text-3xl font-medium tracking-tight sm:text-4xl"
              >
                Kort tid, många repetitioner.
              </h2>
              <ol className="mt-10 grid gap-8 sm:grid-cols-3">
                {steps.map((step, i) => (
                  <li key={step.title} className="border-t border-line pt-5">
                    <span className="font-mono text-sm text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="mt-3 font-semibold text-ink">{step.title}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {step.text}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section
            id="amnen"
            aria-labelledby="amnen-rubrik"
            className="scroll-mt-8 pt-24"
          >
            <div className="grid gap-6 md:grid-cols-[1fr_minmax(0,22rem)] md:items-end">
              <div>
                <Eyebrow>Ämnen</Eyebrow>
                <h2
                  id="amnen-rubrik"
                  className="mt-5 text-3xl font-medium tracking-tight sm:text-5xl"
                >
                  Vad vill du öva på?
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-muted">
                Välj ett språk eller verktyg för att se dess inriktningar.
                Börja uppifrån om ämnet är nytt, eller hoppa direkt till det du
                behöver repetera.
              </p>
            </div>

            <div className="mt-14 space-y-14">
              {groups.map((group) => {
                const items = tracks.filter((t) => t.group === group.id);
                return (
                  <div key={group.id}>
                    <h3 className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.14em] text-slate">
                      {group.name}
                      <span aria-hidden className="h-px flex-1 bg-line" />
                    </h3>
                    <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {items.map((track) => (
                        <li key={track.id}>
                          <Link
                            href={trackHref(track)}
                            className="group flex h-full flex-col rounded-card border border-line bg-surface p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                          >
                            <span className="flex items-start justify-between gap-4">
                              <span className="text-xl font-semibold tracking-tight text-ink">
                                {track.name}
                              </span>
                              <span className="shrink-0 rounded-full bg-sunken px-2.5 py-1 font-mono text-[11px] text-muted">
                                {track.games.length} spel
                              </span>
                            </span>
                            <span className="mt-2 text-sm leading-relaxed text-muted">
                              {track.summary}
                            </span>
                            <span className="mt-auto flex items-center gap-2 pt-8 text-sm font-medium text-ink">
                              Se inriktningar
                              <Arrow className="transition-transform duration-200 group-hover:translate-x-1 group-hover:text-accent" />
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </section>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
