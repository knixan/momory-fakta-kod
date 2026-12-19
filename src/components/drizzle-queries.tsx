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
  { term: "db.select().from(users)", match: "Hämtar alla rader från users" },
  { term: "db.insert(users).values({ ... })", match: "Lägger till en ny rad" },
  { term: "db.update(users).set({ ... })", match: "Ändrar värden i befintliga rader" },
  { term: "db.delete(users)", match: "Tar bort rader – använd alltid med where" },
  { term: ".where(eq(users.id, 1))", match: "Filtrerar på att en kolumn är lika med ett värde" },
  { term: ".returning()", match: "Ger tillbaka raderna som skapades eller ändrades" },
  {
    term: "db.query.users.findMany({ with: { ... } })",
    match: "Hämtar rader tillsammans med relaterad data",
  },
  { term: ".innerJoin(users, eq(...))", match: "Kopplar ihop två tabeller i en select" },
];

export default function DrizzleQueriesGame() {
  return (
    <GamePage
      path="/drizzle/queries"
      subtitle="Matcha query-metoder i Drizzle med vad de gör."
    >
      <MemoryGame
        pairs={pairs}
        instructions="Klicka på två kort som hör ihop: kod och beskrivning. Matchade par försvinner."
        termLabel="Kod"
        matchLabel="Betydelse"
        termCode
        completionNote="db.query ger relaterad data i ett anrop. db.select ger SQL-lik kontroll över exakt vad som hämtas."
      />

      <Section title="Snabbfakta">
        <FactGrid>
          <Fact title="select" code>SQL-lik query builder.</Fact>
          <Fact title="insert" code>.values() och .returning() i Postgres.</Fact>
          <Fact title="update" code>.set({"{ }"}).where(eq(kolumn, värde))</Fact>
          <Fact title="delete" code>db.delete(tabell).where(...)</Fact>
          <Fact title="db.query" code>findMany och findFirst med relationer.</Fact>
          <Fact title="Operatorer" code>eq, and, or, gt, lt, like, inArray.</Fact>
        </FactGrid>
        <Note label="Tips">
          Drizzle bygger SQL förutsägbart. Anropa{" "}
          <InlineCode>.toSQL()</InlineCode> på en fråga för att se exakt vilken
          SQL som skickas.
        </Note>
      </Section>

      <Section title="Queries i djupet">
        <TopicGrid>
          <Topic title="Select med filter">
            <p>where, orderBy och limit fungerar som i SQL.</p>
            <Code label="TypeScript">{`import { desc, eq } from "drizzle-orm";

const activeUsers = await db
  .select()
  .from(users)
  .where(eq(users.active, true))
  .orderBy(desc(users.createdAt))
  .limit(10);`}</Code>
          </Topic>
          <Topic title="Insert och update">
            <p>
              <InlineCode>.returning()</InlineCode> ger tillbaka raderna med
              till exempel nya id:n.
            </p>
            <Code label="TypeScript">{`const [newUser] = await db
  .insert(users)
  .values({ name: "Elin", email: "elin@example.com" })
  .returning();

await db
  .update(users)
  .set({ active: false })
  .where(eq(users.id, newUser.id));`}</Code>
          </Topic>
          <Topic title="Relational query API">
            <p>
              Kräver att relations är definierade och att schemat skickas in
              till <InlineCode>drizzle()</InlineCode>.
            </p>
            <Code label="TypeScript">{`const result = await db.query.users.findMany({
  with: { posts: true },
  where: (users, { eq }) => eq(users.active, true),
});

// result[0].posts är en lista med inlägg`}</Code>
          </Topic>
          <Topic title="Join och flera villkor">
            <p>
              Kombinera villkor med <InlineCode>and</InlineCode> och{" "}
              <InlineCode>or</InlineCode>.
            </p>
            <Code label="TypeScript">{`import { and, eq, gt } from "drizzle-orm";

const rows = await db
  .select({ title: posts.title, author: users.name })
  .from(posts)
  .innerJoin(users, eq(posts.authorId, users.id))
  .where(and(eq(users.active, true), gt(users.age, 18)));`}</Code>
          </Topic>
        </TopicGrid>
      </Section>
    </GamePage>
  );
}
