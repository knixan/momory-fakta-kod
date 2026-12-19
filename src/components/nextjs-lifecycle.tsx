import MemoryGame, { type MemoryPair } from "./memory/memory-game";
import {
  Code,
  Fact,
  FactGrid,
  GamePage,
  InlineCode,
  List,
  Note,
  Section,
  Term,
  Topic,
  TopicGrid,
} from "./memory/content";

const pairs: MemoryPair[] = [
  { term: "Server Component", match: "Standard i app/ – renderas på servern utan JS i webbläsaren" },
  { term: '"use client"', match: "Markerar gränsen där komponenter även körs i webbläsaren" },
  { term: '"use server"', match: "Markerar Server Functions som klienten kan anropa" },
  { term: "useState", match: "Komponentens state – bara i Client Components" },
  { term: "useEffect", match: "Körs i webbläsaren efter render" },
  { term: "Hydration", match: "React kopplar på interaktivitet på server-renderad HTML" },
  { term: 'import "server-only"', match: "Ger byggfel om modulen importeras i klientkod" },
  { term: "children-prop", match: "Låter en Client Component omsluta Server Components" },
];

export default function NextjsLifecycleGame() {
  return (
    <GamePage
      path="/nextjs/lifecycle"
      subtitle="Matcha begrepp om server och klient i Next.js med vad de betyder."
    >
      <MemoryGame
        pairs={pairs}
        instructions="Klicka på två kort som hör ihop: begrepp och förklaring. Matchade par försvinner."
        termLabel="Begrepp"
        matchLabel="Betydelse"
        termCode
        completionNote="Server Components passar för data och innehåll, Client Components för knappar, formulär och allt som reagerar på användaren."
      />

      <Section title="Snabbfakta">
        <FactGrid>
          <Fact title="Server Components">Standard. Kan läsa databasen direkt.</Fact>
          <Fact title="Client Components">Kräver &quot;use client&quot; överst i filen.</Fact>
          <Fact title="Hooks">useState, useEffect m.fl. fungerar bara på klienten.</Fact>
          <Fact title="Hydration">Gör server-renderad HTML interaktiv.</Fact>
          <Fact title="Bundle">Server Components skickar ingen JS för sig själva.</Fact>
          <Fact title="Props">Från server till klient måste props gå att serialisera.</Fact>
        </FactGrid>
        <Note label="Tumregel">
          Börja med Server Components och lägg{" "}
          <InlineCode>&quot;use client&quot;</InlineCode> så långt ned i trädet
          som möjligt, på den lilla komponent som faktiskt behöver vara
          interaktiv.
        </Note>
      </Section>

      <Section title="Server och klient i djupet">
        <TopicGrid>
          <Topic title="Server Component">
            <p>Kan vara async och läsa hemligheter och databaser direkt.</p>
            <Code label="app/page.tsx">{`export default async function Page() {
  const posts = await db.post.findMany();

  return (
    <ul>
      {posts.map((p) => <li key={p.id}>{p.title}</li>)}
    </ul>
  );
}`}</Code>
          </Topic>
          <Topic title="Client Component">
            <p>Behövs för state, effekter, event handlers och webbläsar-API:er.</p>
            <Code label="components/counter.tsx">{`"use client";

import { useState } from "react";

export function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      Klick: {count}
    </button>
  );
}`}</Code>
          </Topic>
          <Topic title="Kombinera dem">
            <p>
              Servern hämtar data och skickar den som props till en liten
              interaktiv komponent.
            </p>
            <Code label="app/post/[id]/page.tsx">{`export default async function Post({ params }: Props) {
  const { id } = await params;
  const post = await getPost(id);

  return (
    <article>
      <h1>{post.title}</h1>
      <LikeButton initialLikes={post.likes} />
    </article>
  );
}`}</Code>
          </Topic>
          <Topic title="Server Functions">
            <p>
              En funktion med <InlineCode>&quot;use server&quot;</InlineCode>{" "}
              körs på servern men kan anropas från ett formulär.
            </p>
            <Code label="tsx">{`async function subscribe(formData: FormData) {
  "use server";
  await db.subscriber.create({
    data: { email: String(formData.get("email")) },
  });
}

export default function Page() {
  return (
    <form action={subscribe}>
      <input name="email" type="email" />
      <button>Prenumerera</button>
    </form>
  );
}`}</Code>
          </Topic>
          <Topic title="Hydration steg för steg">
            <List>
              <li>
                <Term>Servern</Term> renderar HTML och skickar den.
              </li>
              <li>
                <Term>Webbläsaren</Term> visar HTML direkt.
              </li>
              <li>
                <Term>React</Term> laddar JS för Client Components.
              </li>
              <li>
                <Term>Hydration</Term> kopplar på event handlers.
              </li>
            </List>
            <p>
              Om HTML från servern och klientens första render skiljer sig åt
              får du ett hydration-fel, till exempel av{" "}
              <InlineCode>Date.now()</InlineCode> eller{" "}
              <InlineCode>Math.random()</InlineCode> i render.
            </p>
          </Topic>
          <Topic title="Skydda serverkod">
            <p>
              Moduler med hemligheter ska aldrig hamna i webbläsaren. Paketet
              server-only stoppar det redan vid bygget.
            </p>
            <Code label="lib/db.ts">{`import "server-only";

export const db = new PrismaClient({ adapter });`}</Code>
          </Topic>
        </TopicGrid>
      </Section>
    </GamePage>
  );
}
