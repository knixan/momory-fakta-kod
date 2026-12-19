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
  { term: "model User { ... }", match: "Definierar en tabell och dess fält" },
  { term: 'provider = "prisma-client"', match: "Generatorn i Prisma 7, ersätter prisma-client-js" },
  { term: 'output = "../generated/prisma"', match: "Var klienten genereras – obligatoriskt i v7" },
  { term: "prisma.config.ts", match: "Konfiguration för CLI:t, bland annat databas-URL:en" },
  { term: "new PrismaPg({ connectionString })", match: "Driver adapter som kopplar klienten till Postgres" },
  { term: "@id @default(autoincrement())", match: "Primärnyckel som räknas upp automatiskt" },
  { term: "@unique", match: "Inga två rader får ha samma värde" },
  { term: "String?", match: "Fältet är valfritt och kan vara null" },
];

export default function PrismaSchemaGame() {
  return (
    <GamePage
      path="/Prisma/schema"
      subtitle="Matcha delar av ett Prisma 7-schema och dess konfiguration med vad de gör."
    >
      <MemoryGame
        pairs={pairs}
        instructions="Klicka på två kort som hör ihop: kod och beskrivning. Matchade par försvinner."
        termLabel="Kod"
        matchLabel="Betydelse"
        termCode
        completionNote="Prisma 7 har ingen Rust-motor längre. Klienten är TypeScript och pratar med databasen via en driver adapter."
      />

      <Section title="Snabbfakta">
        <FactGrid>
          <Fact title="model" code>En tabell. Fälten blir kolumner.</Fact>
          <Fact title="prisma-client" code>Den nya generatorn utan Rust-motor.</Fact>
          <Fact title="output" code>Klienten genereras i ditt projekt, inte i node_modules.</Fact>
          <Fact title="prisma.config.ts" code>Schema, migrationer och databas-URL.</Fact>
          <Fact title="Driver adapter" code>Krävs för att ansluta, t.ex. @prisma/adapter-pg.</Fact>
          <Fact title="Attribut" code>@id, @unique, @default och @relation.</Fact>
        </FactGrid>
        <Note label="Miljövariabler">
          Prisma 7 läser inte <InlineCode>.env</InlineCode> automatiskt.
          Importera <InlineCode>dotenv/config</InlineCode> i
          prisma.config.ts.
        </Note>
      </Section>

      <Section title="Schema i djupet">
        <TopicGrid>
          <Topic title="schema.prisma">
            <p>
              Generatorn och modellerna. Databas-URL:en ligger inte längre här.
            </p>
            <Code label="prisma/schema.prisma">{`generator client {
  provider = "prisma-client"
  output   = "../generated/prisma"
}

datasource db {
  provider = "postgresql"
}

model User {
  id        Int      @id @default(autoincrement())
  email     String   @unique
  name      String?
  createdAt DateTime @default(now())
}`}</Code>
          </Topic>
          <Topic title="prisma.config.ts">
            <p>CLI:t läser den här filen för att hitta schema och databas.</p>
            <Code label="prisma.config.ts">{`import "dotenv/config";
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations" },
  datasource: { url: env("DATABASE_URL") },
});`}</Code>
          </Topic>
          <Topic title="Skapa klienten">
            <p>
              Klienten importeras från output-mappen och får en adapter.
            </p>
            <Code label="lib/db.ts">{`import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

export const prisma = new PrismaClient({ adapter });`}</Code>
          </Topic>
          <Topic title="Krav i Prisma 7">
            <List>
              <li>
                <Term>Node.js 20.19</Term> eller senare.
              </li>
              <li>
                <Term>TypeScript 5.4</Term> eller senare.
              </li>
              <li>
                <Term>ES Modules</Term>: Prisma 7 levereras som ESM.
              </li>
              <li>
                <Term>$extends</Term> ersätter middleware med $use.
              </li>
            </List>
            <Code label="terminal">{`npm install prisma @prisma/client @prisma/adapter-pg dotenv
npx prisma generate`}</Code>
          </Topic>
        </TopicGrid>
      </Section>
    </GamePage>
  );
}
