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
  { term: "drizzle-kit generate", match: "Skapar en SQL-migrationsfil från ändringar i schemat" },
  { term: "drizzle-kit migrate", match: "Kör migrationerna som inte körts än" },
  { term: "drizzle-kit push", match: "Synkar schemat direkt utan migrationsfiler – för utveckling" },
  { term: "drizzle-kit studio", match: "Öppnar ett webbgränssnitt för att bläddra i datan" },
  { term: "drizzle.config.ts", match: "Anger schema, mapp för migrationer, dialekt och databas-URL" },
  { term: "meta/_journal.json", match: "Håller ordning på vilka migrationer som finns" },
];

export default function DrizzleMigrationsGame() {
  return (
    <GamePage
      path="/drizzle/migrations"
      subtitle="Matcha kommandon och filer i drizzle-kit med vad de gör."
    >
      <MemoryGame
        pairs={pairs}
        instructions="Klicka på två kort som hör ihop: kommando eller fil och beskrivning. Matchade par försvinner."
        termLabel="Kommando"
        matchLabel="Betydelse"
        termCode
        completionNote="generate skapar SQL-filen och migrate kör den. Stegen är separata så att du hinner granska SQL:en innan den når databasen."
      />

      <Section title="Snabbfakta">
        <FactGrid>
          <Fact title="generate" code>Jämför schemat med senaste migrationen.</Fact>
          <Fact title="migrate" code>Kör SQL-filerna i ordning mot databasen.</Fact>
          <Fact title="push" code>Snabbt i utveckling, ingen historik.</Fact>
          <Fact title="studio" code>Webbgränssnitt för att se och ändra data.</Fact>
          <Fact title="drizzle.config.ts" code>Konfigurationen för drizzle-kit.</Fact>
          <Fact title="out" code>Mappen där migrationsfilerna hamnar.</Fact>
        </FactGrid>
        <Note label="push eller generate?">
          Använd <InlineCode>push</InlineCode> när du experimenterar lokalt och{" "}
          <InlineCode>generate</InlineCode> + <InlineCode>migrate</InlineCode>{" "}
          i produktion, så att varje ändring är spårbar och går att granska.
        </Note>
      </Section>

      <Section title="Migrations i djupet">
        <TopicGrid>
          <Topic title="drizzle.config.ts">
            <p>Talar om var schemat och migrationerna finns.</p>
            <Code label="drizzle.config.ts">{`import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});`}</Code>
          </Topic>
          <Topic title="Generera och köra">
            <p>
              Varje ändring av schemat blir en ny numrerad SQL-fil i
              out-mappen.
            </p>
            <Code label="terminal">{`npx drizzle-kit generate
# ./drizzle/0001_add_posts_table.sql

npx drizzle-kit migrate`}</Code>
          </Topic>
          <Topic title="Migrera från kod">
            <p>Praktiskt vid deploy, till exempel när servern startar.</p>
            <Code label="TypeScript">{`import { migrate } from "drizzle-orm/node-postgres/migrator";

await migrate(db, { migrationsFolder: "./drizzle" });`}</Code>
          </Topic>
          <Topic title="Push och Studio">
            <p>Två verktyg för en snabb utvecklingsloop.</p>
            <Code label="terminal">{`npx drizzle-kit push    # synka schemat direkt
npx drizzle-kit studio  # öppna https://local.drizzle.studio`}</Code>
          </Topic>
        </TopicGrid>
      </Section>
    </GamePage>
  );
}
