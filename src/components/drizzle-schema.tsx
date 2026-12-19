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
  { term: 'pgTable("users", { ... })', match: "Definierar en Postgres-tabell och dess kolumner" },
  { term: '.primaryKey()', match: "Gör kolumnen till tabellens primärnyckel" },
  { term: "serial(\"id\")", match: "Heltal som räknas upp automatiskt" },
  { term: ".references(() => users.id)", match: "Foreign key mot en annan tabell" },
  { term: ".notNull()", match: "Kolumnen måste ha ett värde" },
  { term: '.default("draft")', match: "Värdet som används om inget anges" },
  { term: "typeof users.$inferSelect", match: "TypeScript-typen för en rad som läses" },
  {
    term: "relations(users, ({ many }) => ...)",
    match: "Beskriver kopplingar för query-API:t – ändrar inte databasen",
  },
];

export default function DrizzleSchemaGame() {
  return (
    <GamePage
      path="/drizzle/schema"
      subtitle="Matcha schemasyntax i Drizzle med vad den gör."
    >
      <MemoryGame
        pairs={pairs}
        instructions="Klicka på två kort som hör ihop: syntax och beskrivning. Matchade par försvinner."
        termLabel="Syntax"
        matchLabel="Betydelse"
        termCode
        completionNote="relations() ändrar inte databasen. Det är metadata som gör att db.query kan hämta relaterad data."
      />

      <Section title="Snabbfakta">
        <FactGrid>
          <Fact title="pgTable" code>
            En Postgres-tabell i TypeScript. mysqlTable och sqliteTable finns
            för andra databaser.
          </Fact>
          <Fact title="Primary key" code>
            serial, integer eller uuid med .primaryKey().
          </Fact>
          <Fact title="Foreign key" code>
            .references(() =&gt; table.column)
          </Fact>
          <Fact title="Härledda typer" code>
            $inferSelect och $inferInsert ger typerna direkt från schemat.
          </Fact>
          <Fact title="Relations" code>
            Beskriver kopplingar för query-API:t.
          </Fact>
          <Fact title="Constraints" code>
            .notNull(), .unique() och .default()
          </Fact>
        </FactGrid>
        <Note label="Tips">
          Drizzle-schemat är vanlig TypeScript. Du får typerna direkt utan
          något kodgenereringssteg, till skillnad från många andra ORM:er.
        </Note>
      </Section>

      <Section title="Schema i djupet">
        <TopicGrid>
          <Topic title="Definiera en tabell">
            <p>
              Första argumentet är tabellnamnet i databasen, sedan kolumnerna
              med sina SQL-namn.
            </p>
            <Code label="db/schema.ts">{`import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow(),
});`}</Code>
          </Topic>
          <Topic title="Foreign keys">
            <p>
              Kolumnen som pekar på en annan tabell är ett vanligt heltal, inte
              serial.
            </p>
            <Code label="db/schema.ts">{`export const posts = pgTable("posts", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  authorId: integer("author_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
});`}</Code>
          </Topic>
          <Topic title="Härledda typer">
            <p>Slipp skriva interfaces som måste hållas i synk med tabellen.</p>
            <Code label="TypeScript">{`type User = typeof users.$inferSelect;
type NewUser = typeof users.$inferInsert;

function createUser(data: NewUser) {
  return db.insert(users).values(data);
}`}</Code>
          </Topic>
          <Topic title="Relations">
            <p>
              <InlineCode>one</InlineCode> och <InlineCode>many</InlineCode>{" "}
              beskriver åt vilket håll kopplingen går.
            </p>
            <Code label="db/schema.ts">{`import { relations } from "drizzle-orm";

export const usersRelations = relations(users, ({ many }) => ({
  posts: many(posts),
}));

export const postsRelations = relations(posts, ({ one }) => ({
  author: one(users, {
    fields: [posts.authorId],
    references: [users.id],
  }),
}));`}</Code>
          </Topic>
          <Topic title="Enum och default">
            <p>Regler kan skrivas direkt på kolumnen.</p>
            <Code label="db/schema.ts">{`status: text("status", { enum: ["draft", "published"] })
  .notNull()
  .default("draft"),`}</Code>
          </Topic>
          <Topic title="Index">
            <p>
              Tredje argumentet till <InlineCode>pgTable</InlineCode>{" "}
              returnerar en lista med index och constraints.
            </p>
            <Code label="db/schema.ts">{`import { index } from "drizzle-orm/pg-core";

export const posts = pgTable(
  "posts",
  {
    id: serial("id").primaryKey(),
    title: text("title").notNull(),
  },
  (table) => [index("title_idx").on(table.title)],
);`}</Code>
          </Topic>
        </TopicGrid>
      </Section>
    </GamePage>
  );
}
