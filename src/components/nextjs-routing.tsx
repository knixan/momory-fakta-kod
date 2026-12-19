import MemoryGame, { type MemoryPair } from "./memory/memory-game";
import {
  Code,
  Fact,
  FactGrid,
  GamePage,
  InlineCode,
  Note,
  Section,
  Topic,
  TopicGrid,
} from "./memory/content";

const pairs: MemoryPair[] = [
  { term: "app/page.tsx", match: "Startsidan, adressen /" },
  { term: "app/blog/[slug]/page.tsx", match: "Dynamisk route, t.ex. /blog/mitt-inlagg" },
  { term: "layout.tsx", match: "Omsluter undersidor och behåller state vid navigering" },
  { term: "loading.tsx", match: "Visas automatiskt medan sidan laddar" },
  { term: "error.tsx", match: "Fångar fel i segmentet – måste vara en client component" },
  { term: "not-found.tsx", match: "Visas när notFound() anropas eller sidan saknas" },
  { term: "(marketing)/", match: "Route group – mappen syns inte i URL:en" },
  { term: "[...slug]", match: "Catch-all – fångar flera segment i URL:en" },
  { term: "route.ts", match: "API-endpoint som exporterar GET, POST osv." },
  { term: '<Link href="/about">', match: "Navigering utan omladdning, med förhämtning" },
];

export default function NextjsRoutingGame() {
  return (
    <GamePage
      path="/nextjs/routing"
      subtitle="Matcha filer och mappar i App Router med vad de gör."
    >
      <MemoryGame
        pairs={pairs}
        instructions="Klicka på två kort som hör ihop: fil eller mapp och beskrivning. Matchade par försvinner."
        termLabel="Fil"
        matchLabel="Betydelse"
        termCode
        completionNote="I App Router är mappar URL-segment och speciella filnamn (page, layout, loading, error) bestämmer vad som visas."
      />

      <Section title="Snabbfakta">
        <FactGrid>
          <Fact title="page.tsx" code>Gör mappen till en sida som går att besöka.</Fact>
          <Fact title="layout.tsx" code>Delat UI. Rotlayouten med html och body krävs.</Fact>
          <Fact title="[param]" code>Dynamiskt segment, läses från params.</Fact>
          <Fact title="(grupp)" code>Organiserar filer utan att ändra URL:en.</Fact>
          <Fact title="route.ts" code>API-endpoint i samma mappstruktur.</Fact>
          <Fact title="proxy.ts" code>Körs före routen. Hette middleware.ts före Next 16.</Fact>
        </FactGrid>
        <Note label="Server först">
          Allt i <InlineCode>app/</InlineCode> är Server Components som
          standard. Lägg till <InlineCode>&quot;use client&quot;</InlineCode>{" "}
          bara när en komponent behöver state, effekter eller event handlers.
        </Note>
      </Section>

      <Section title="Routing i djupet">
        <TopicGrid>
          <Topic title="Mappar blir URL:er">
            <p>Bara mappar med en page.tsx blir sidor.</p>
            <Code label="filstruktur">{`app/
  page.tsx              →  /
  about/
    page.tsx            →  /about
  blog/
    page.tsx            →  /blog
    [slug]/
      page.tsx          →  /blog/:slug`}</Code>
          </Topic>
          <Topic title="Dynamiska routes">
            <p>
              <InlineCode>params</InlineCode> är ett Promise och måste awaitas.
            </p>
            <Code label="app/blog/[slug]/page.tsx">{`export default async function Post({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <h1>Inlägg: {slug}</h1>;
}`}</Code>
          </Topic>
          <Topic title="Layouts">
            <p>
              En layout renderas inte om när du navigerar mellan dess
              undersidor.
            </p>
            <Code label="app/layout.tsx">{`export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="sv">
      <body>{children}</body>
    </html>
  );
}`}</Code>
          </Topic>
          <Topic title="Laddning och fel">
            <p>Specialfiler som Next.js lägger runt sidan automatiskt.</p>
            <Code label="app/blog/error.tsx">{`"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div>
      <p>Något gick fel: {error.message}</p>
      <button onClick={reset}>Försök igen</button>
    </div>
  );
}`}</Code>
          </Topic>
          <Topic title="Route groups och catch-all">
            <p>Grupper ger olika layouts utan att ändra adresserna.</p>
            <Code label="filstruktur">{`app/
  (marketing)/
    layout.tsx
    about/page.tsx       →  /about
  (shop)/
    products/page.tsx    →  /products
  docs/
    [...slug]/page.tsx   →  /docs/a, /docs/a/b`}</Code>
          </Topic>
          <Topic title="Route handlers">
            <p>
              Exportera en funktion per HTTP-metod. Den tar emot en vanlig{" "}
              <InlineCode>Request</InlineCode>.
            </p>
            <Code label="app/api/posts/route.ts">{`export async function GET() {
  const posts = await db.post.findMany();
  return Response.json(posts);
}

export async function POST(request: Request) {
  const body = await request.json();
  const post = await db.post.create({ data: body });
  return Response.json(post, { status: 201 });
}`}</Code>
          </Topic>
        </TopicGrid>
      </Section>
    </GamePage>
  );
}
