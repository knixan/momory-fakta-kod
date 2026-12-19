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
  { term: "export default async function Page()", match: "Server Component som hämtar data med await" },
  { term: '{ cache: "no-store" }', match: "Hämtas på nytt vid varje request" },
  { term: '{ cache: "force-cache" }', match: "Svaret cachas och återanvänds" },
  { term: "{ next: { revalidate: 60 } }", match: "Cachen förnyas högst var 60:e sekund (ISR)" },
  { term: 'revalidatePath("/blog")', match: "Rensar cachen för en sida efter en ändring" },
  { term: "generateStaticParams()", match: "Anger vilka dynamiska sidor som byggs i förväg" },
  { term: "useEffect + fetch", match: "Hämtar data i webbläsaren efter render (CSR)" },
  { term: "<Suspense fallback={...}>", match: "Visar en laddningsvy medan data strömmas in" },
];

export default function NextjsDatafetchGame() {
  return (
    <GamePage
      path="/nextjs/datafetch"
      subtitle="Matcha sätt att hämta och cacha data i App Router med vad de gör."
    >
      <MemoryGame
        pairs={pairs}
        instructions="Klicka på två kort som hör ihop: kod och beskrivning. Matchade par försvinner."
        termLabel="Kod"
        matchLabel="Betydelse"
        termCode
        completionNote="Välj strategi efter hur ofta datan ändras: statiskt för sådant som sällan ändras, revalidate för sådant som ändras ibland och dynamiskt för personlig data."
      />

      <Section title="Snabbfakta">
        <FactGrid>
          <Fact title="SSG">Byggs i förväg. Sidan blir statisk om den inte använder dynamiska API:er.</Fact>
          <Fact title="ISR">Statisk sida som förnyas efter en viss tid.</Fact>
          <Fact title="SSR">Renderas på servern vid varje request.</Fact>
          <Fact title="CSR">Data hämtas i webbläsaren efter att sidan visats.</Fact>
          <Fact title="Dynamiska API:er">cookies(), headers() och searchParams gör sidan dynamisk.</Fact>
          <Fact title="Streaming">Suspense skickar sidan i delar när datan blir klar.</Fact>
        </FactGrid>
        <Note label="Viktigt sedan Next 15">
          <InlineCode>fetch</InlineCode> cachas inte längre automatiskt. Ange{" "}
          <InlineCode>cache: &quot;force-cache&quot;</InlineCode> eller{" "}
          <InlineCode>revalidate</InlineCode> när du vill cacha. I Next 16 kan
          du också slå på Cache Components och markera cachad kod med{" "}
          <InlineCode>&quot;use cache&quot;</InlineCode>.
        </Note>
      </Section>

      <Section title="Datahämtning i djupet">
        <TopicGrid>
          <Topic title="Hämta i en Server Component">
            <p>
              Komponenten är async och kan läsa från ett API eller direkt från
              databasen. Inget JavaScript för hämtningen skickas till
              webbläsaren.
            </p>
            <Code label="app/posts/page.tsx">{`export default async function Posts() {
  const res = await fetch("https://api.example.com/posts");
  const posts: Post[] = await res.json();

  return (
    <ul>
      {posts.map((p) => <li key={p.id}>{p.title}</li>)}
    </ul>
  );
}`}</Code>
          </Topic>
          <Topic title="Styr cachen">
            <p>Tre vanliga lägen för ett fetch-anrop.</p>
            <Code label="TypeScript">{`// alltid färsk data
fetch(url, { cache: "no-store" });

// cacha tills den rensas
fetch(url, { cache: "force-cache" });

// förnya högst en gång i timmen
fetch(url, { next: { revalidate: 3600 } });`}</Code>
          </Topic>
          <Topic title="Förnya efter en ändring">
            <p>
              Efter att data ändrats i en Server Action rensar du cachen för de
              sidor som visar den.
            </p>
            <Code label="app/posts/actions.ts">{`"use server";

import { revalidatePath } from "next/cache";

export async function createPost(formData: FormData) {
  await db.post.create({
    data: { title: String(formData.get("title")) },
  });
  revalidatePath("/posts");
}`}</Code>
          </Topic>
          <Topic title="Bygg dynamiska sidor i förväg">
            <p>
              <InlineCode>generateStaticParams</InlineCode> returnerar de
              params som ska byggas när appen byggs.
            </p>
            <Code label="app/blog/[slug]/page.tsx">{`export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((p) => ({ slug: p.slug }));
}`}</Code>
          </Topic>
          <Topic title="Streaming med Suspense">
            <p>
              Resten av sidan visas direkt medan den långsamma delen laddar.
            </p>
            <Code label="app/dashboard/page.tsx">{`import { Suspense } from "react";

export default function Dashboard() {
  return (
    <>
      <h1>Översikt</h1>
      <Suspense fallback={<p>Laddar statistik...</p>}>
        <Stats />
      </Suspense>
    </>
  );
}`}</Code>
          </Topic>
          <Topic title="Hämta i klienten">
            <p>
              Passar för data som bara gäller den här användaren och ändras
              medan sidan är öppen.
            </p>
            <Code label="tsx">{`"use client";

export function Notifications() {
  const [items, setItems] = useState<Item[]>([]);

  useEffect(() => {
    fetch("/api/notifications")
      .then((r) => r.json())
      .then(setItems);
  }, []);

  return <p>{items.length} nya</p>;
}`}</Code>
          </Topic>
        </TopicGrid>
      </Section>
    </GamePage>
  );
}
