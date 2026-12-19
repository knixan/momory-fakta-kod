"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export interface MemoryPair {
  term: string;
  match: string;
  /** Visa termen som kod (monospace). Skriver över spelets standard. */
  termCode?: boolean;
  /** Visa matchningen som kod (monospace). Skriver över spelets standard. */
  matchCode?: boolean;
}

interface Card {
  id: number;
  pairId: number;
  kind: "term" | "match";
  text: string;
  code: boolean;
}

interface MemoryGameProps {
  pairs: MemoryPair[];
  instructions: string;
  termLabel: string;
  matchLabel: string;
  termCode?: boolean;
  matchCode?: boolean;
  /** Kort text som visas när spelet är klart. */
  completionNote?: string;
}

function shuffle<T>(items: T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function buildDeck(
  pairs: MemoryPair[],
  termCode: boolean,
  matchCode: boolean
): Card[] {
  return shuffle(
    pairs.flatMap((pair, index) => [
      {
        id: index * 2,
        pairId: index,
        kind: "term" as const,
        text: pair.term,
        code: pair.termCode ?? termCode,
      },
      {
        id: index * 2 + 1,
        pairId: index,
        kind: "match" as const,
        text: pair.match,
        code: pair.matchCode ?? matchCode,
      },
    ])
  );
}

export default function MemoryGame({
  pairs,
  instructions,
  termLabel,
  matchLabel,
  termCode = false,
  matchCode = false,
  completionNote,
}: MemoryGameProps) {
  const [cards, setCards] = useState<Card[]>([]);
  const [selected, setSelected] = useState<number[]>([]);
  const [matched, setMatched] = useState<Set<number>>(new Set());
  const [wrong, setWrong] = useState(false);
  const [moves, setMoves] = useState(0);
  const [dismissed, setDismissed] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const reset = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    setCards(buildDeck(pairs, termCode, matchCode));
    setSelected([]);
    setMatched(new Set());
    setWrong(false);
    setMoves(0);
    setDismissed(false);
  }, [pairs, termCode, matchCode]);

  // Blanda först på klienten så att server- och klientrendering matchar.
  // Math.random() ger olika ordning på servern och i webbläsaren, så leken
  // kan inte skapas under render (då blir det hydration-fel). Effekten är
  // alltså avsiktlig och körs bara en gång per spel.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    reset();
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [reset]);

  const select = (card: Card) => {
    if (selected.length === 2) return;
    if (selected.includes(card.id) || matched.has(card.pairId)) return;

    const next = [...selected, card.id];
    setSelected(next);
    if (next.length < 2) return;

    setMoves((m) => m + 1);
    const first = cards.find((c) => c.id === next[0]);

    if (first && first.pairId === card.pairId) {
      timer.current = setTimeout(() => {
        setMatched((prev) => new Set(prev).add(card.pairId));
        setSelected([]);
      }, 450);
    } else {
      setWrong(true);
      timer.current = setTimeout(() => {
        setSelected([]);
        setWrong(false);
      }, 900);
    }
  };

  const total = pairs.length;
  const found = matched.size;
  const accuracy = moves === 0 ? 0 : Math.round((found / moves) * 100);
  const completed = total > 0 && found === total;

  const gridCols =
    cards.length > 8
      ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
      : "grid-cols-2 sm:grid-cols-4";

  return (
    <section
      aria-label="Spelplan"
      className="rounded-panel border border-line bg-surface p-4 shadow-card sm:p-6"
    >
      <div className="flex flex-wrap items-end justify-between gap-6 px-2 pb-6 pt-2">
        <div className="min-w-0">
          <p className="max-w-xl text-sm leading-relaxed text-muted">
            {instructions}
          </p>
          <dl className="mt-5 flex gap-8">
            <Stat label="Par" value={`${found}/${total}`} />
            <Stat label="Drag" value={moves} />
            <Stat label="Träffsäkerhet" value={`${accuracy}%`} />
          </dl>
        </div>
        <button
            type="button"
            onClick={reset}
            className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-canvas transition-colors hover:bg-ink-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
          Nytt spel
        </button>
      </div>

      <div
        role="progressbar"
        aria-label="Hittade par"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={found}
        className="mx-2 mb-6 h-1 overflow-hidden rounded-full bg-sunken"
      >
        <div
          className="h-full rounded-full bg-accent transition-[width] duration-500"
          style={{ width: `${total === 0 ? 0 : (found / total) * 100}%` }}
        />
      </div>

      <div className={`grid gap-3 ${gridCols}`}>
        {cards.map((card) => {
          const isMatched = matched.has(card.pairId);
          const isSelected = selected.includes(card.id);
          const isWrong = isSelected && wrong;

          /*
            Kodkort är mörka som en editor, textkort ljusa. Då ser man
            direkt vilken sorts kort det är, och det enda som lyser i
            violett är det man just valt.
          */
          const base = card.code
            ? "border-code bg-code text-code-fg"
            : "border-line bg-canvas text-ink";
          let state = card.code
            ? "hover:ring-2 hover:ring-line-strong"
            : "hover:border-line-strong hover:bg-surface";
          if (isWrong) state = "ring-2 ring-danger animate-[shake_0.35s_ease-in-out]";
          else if (isSelected)
            state = "ring-2 ring-accent ring-offset-2 ring-offset-surface";

          return (
            <button
              key={card.id}
              type="button"
              onClick={() => select(card)}
              disabled={isMatched}
              aria-pressed={isSelected}
              aria-label={`${card.kind === "term" ? termLabel : matchLabel}: ${card.text}`}
              className={`flex min-h-32 flex-col rounded-2xl border p-4 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${base} ${state} ${
                isMatched ? "invisible scale-95 opacity-0" : "cursor-pointer"
              }`}
            >
              <span
                className={`text-[10px] font-semibold uppercase tracking-[0.14em] ${
                  card.code ? "text-code-muted" : "text-slate"
                }`}
              >
                {card.kind === "term" ? termLabel : matchLabel}
              </span>
              <span
                className={`mt-3 flex flex-1 items-center ${
                  card.code
                    ? "whitespace-pre-wrap break-words font-mono text-[12.5px] leading-relaxed"
                    : "whitespace-pre-line text-sm font-medium leading-snug"
                }`}
              >
                {card.text}
              </span>
            </button>
          );
        })}
      </div>

      {completed && !dismissed && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="memory-done-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 px-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-md rounded-panel bg-surface p-8 shadow-lift">
            <p className="font-mono text-sm text-accent">
              {total}/{total} par
            </p>
            <h2
              id="memory-done-title"
              className="mt-2 text-2xl font-medium tracking-tight text-ink"
            >
              Alla par hittade
            </h2>
            <p className="mt-2 text-sm text-muted">
              Du klarade spelet på {moves} drag med {accuracy}% träffsäkerhet.
            </p>
            {completionNote && (
              <p className="mt-6 rounded-2xl bg-accent-soft/60 p-4 text-sm leading-relaxed text-ink-soft">
                {completionNote}
              </p>
            )}
            <div className="mt-8 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setDismissed(true)}
                className="rounded-full px-5 py-2.5 text-sm font-medium text-muted transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                Läs fakta
              </button>
              <button
                type="button"
                onClick={reset}
                className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-canvas transition-colors hover:bg-ink-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                Spela igen
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div>
      <dt className="text-xs text-muted">{label}</dt>
      <dd className="mt-0.5 text-xl font-semibold tabular-nums tracking-tight text-ink">
        {value}
      </dd>
    </div>
  );
}
