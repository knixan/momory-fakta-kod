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
  { term: "betterAuth({ ... })", match: "Skapar auth-instansen på servern" },
  { term: "database", match: "Kopplar auth till databasen där användare sparas" },
  {
    term: "emailAndPassword",
    match: "Slår på inloggning med e-post och lösenord",
  },
  {
    term: "socialProviders",
    match: "Konfigurerar OAuth-inloggning med GitHub, Google m.fl.",
  },
  { term: "plugins: [ ... ]", match: "Lista med tillägg som ger extra funktioner" },
  {
    term: "BETTER_AUTH_SECRET",
    match: "Hemlig nyckel för kryptering och signering",
  },
  { term: "BETTER_AUTH_URL", match: "Appens bas-URL" },
  {
    term: "auth.handler",
    match: "Tar emot alla anrop till /api/auth/*",
  },
  {
    term: "createAuthClient()",
    match: "Skapar klienten som används i webbläsaren",
  },
];

export default function BetterAuthGrundkonceptGame() {
  return (
    <GamePage
      path="/better-auth/grundkoncept"
      subtitle="Matcha de grundläggande delarna i en Better Auth-konfiguration."
    >
      <MemoryGame
        pairs={pairs}
        instructions="Klicka på två kort som hör ihop: kod och förklaring. Matchade par försvinner."
        termLabel="Kod"
        matchLabel="Betydelse"
        termCode
        completionNote="Better Auth består av två delar: en server-instans som skapas med betterAuth() och en klient som skapas med createAuthClient()."
      />

      <Section title="Snabbfakta">
        <FactGrid columns={4}>
          <Fact title="Ramverksoberoende">
            Fungerar med Next.js, Nuxt, SvelteKit, Remix och fler.
          </Fact>
          <Fact title="Enkel konfiguration">
            En instans med databas, inloggningsmetoder och plugins.
          </Fact>
          <Fact title="Plugins">
            2FA, passkeys, organisationer och mer läggs till vid behov.
          </Fact>
          <Fact title="Säkerhet">
            Lösenordshashning, säkra cookies, CSRF-skydd och rate limiting.
          </Fact>
        </FactGrid>
        <Note label="Miljövariabler">
          Lägg <InlineCode>BETTER_AUTH_SECRET</InlineCode> och{" "}
          <InlineCode>BETTER_AUTH_URL</InlineCode> i <InlineCode>.env</InlineCode>{" "}
          och checka aldrig in hemligheten i git.
        </Note>
      </Section>

      <Section title="Grundkoncept i djupet">
        <TopicGrid>
          <Topic title="Server-instansen">
            <p>All konfiguration samlas i en fil, ofta lib/auth.ts.</p>
            <Code label="lib/auth.ts">{`import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./db";

export const auth = betterAuth({
  database: prismaAdapter(prisma, { provider: "postgresql" }),
  emailAndPassword: { enabled: true },
  socialProviders: {
    github: {
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    },
  },
});`}</Code>
          </Topic>
          <Topic title="Route handler">
            <p>
              Alla auth-anrop går till en catch-all-route. I Next.js gör{" "}
              <InlineCode>toNextJsHandler</InlineCode> om handlern till GET och
              POST.
            </p>
            <Code label="app/api/auth/[...all]/route.ts">{`import { auth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";

export const { GET, POST } = toNextJsHandler(auth);`}</Code>
          </Topic>
          <Topic title="Klienten">
            <p>
              Klienten anropar route-handlern och ger hooks som{" "}
              <InlineCode>useSession</InlineCode>.
            </p>
            <Code label="lib/auth-client.ts">{`import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient();

// i en komponent:
const { data: session } = authClient.useSession();`}</Code>
          </Topic>
          <Topic title="Databastabeller">
            <p>
              CLI:t skapar tabellerna som behövs: user, session, account och
              verification.
            </p>
            <Code label="terminal">{`npx @better-auth/cli generate  # skapar schema
npx @better-auth/cli migrate   # kör mot databasen`}</Code>
          </Topic>
        </TopicGrid>
      </Section>
    </GamePage>
  );
}
