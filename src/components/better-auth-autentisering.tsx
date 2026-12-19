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
  { term: "signUp.email()", match: "Registrerar en ny användare med e-post och lösenord" },
  { term: "signIn.email()", match: "Loggar in med e-post och lösenord" },
  { term: "signIn.social()", match: "Loggar in via en OAuth-provider som GitHub" },
  { term: "signOut()", match: "Loggar ut och avslutar sessionen" },
  { term: "useSession()", match: "Hook som ger aktuell session i en komponent" },
  { term: "getSession()", match: "Hämtar sessionen på klienten utan hook" },
  {
    term: "auth.api.getSession()",
    match: "Hämtar sessionen på servern med request-headers",
  },
  { term: "callbackURL", match: "Dit användaren skickas efter inloggning" },
  { term: "rememberMe", match: "Behåller sessionen när webbläsaren stängs" },
  { term: "autoSignIn", match: "Loggar in direkt efter registrering" },
];

export default function BetterAuthAutentiseringGame() {
  return (
    <GamePage
      path="/better-auth/autentisering"
      subtitle="Matcha metoder och inställningar för inloggning med vad de gör."
    >
      <MemoryGame
        pairs={pairs}
        instructions="Klicka på två kort som hör ihop: metod eller inställning och förklaring. Matchade par försvinner."
        termLabel="Kod"
        matchLabel="Betydelse"
        termCode
        completionNote="På klienten anropar du authClient.signIn och signUp. På servern läser du sessionen med auth.api.getSession."
      />

      <Section title="Snabbfakta">
        <FactGrid columns={4}>
          <Fact title="E-post och lösenord">
            Slås på med emailAndPassword: {"{ enabled: true }"}.
          </Fact>
          <Fact title="Social inloggning">
            GitHub, Google, Apple, Discord och fler.
          </Fact>
          <Fact title="Sessioner">
            Läses både på klienten och på servern.
          </Fact>
          <Fact title="Fler metoder">
            Passkey, magic link, e-post-OTP och användarnamn via plugins.
          </Fact>
        </FactGrid>
        <Note label="Tips">
          Alla klientmetoder tar emot callbacks som{" "}
          <InlineCode>onRequest</InlineCode>,{" "}
          <InlineCode>onSuccess</InlineCode> och{" "}
          <InlineCode>onError</InlineCode>. Använd dem för laddningsläge och
          felmeddelanden.
        </Note>
      </Section>

      <Section title="Autentisering i djupet">
        <TopicGrid>
          <Topic title="Registrera och logga in">
            <p>Metoderna returnerar data eller error, inget kastas.</p>
            <Code label="TypeScript">{`const { data, error } = await authClient.signUp.email({
  name: "Anna",
  email: "anna@example.com",
  password: "ett-langt-losenord",
});

await authClient.signIn.email({
  email: "anna@example.com",
  password: "ett-langt-losenord",
  callbackURL: "/dashboard",
  rememberMe: true,
});`}</Code>
          </Topic>
          <Topic title="Social inloggning">
            <p>
              Användaren skickas till providern och tillbaka till{" "}
              <InlineCode>callbackURL</InlineCode>.
            </p>
            <Code label="TypeScript">{`await authClient.signIn.social({
  provider: "github",
  callbackURL: "/dashboard",
});`}</Code>
          </Topic>
          <Topic title="Session i en komponent">
            <p>
              <InlineCode>isPending</InlineCode> är sant medan sessionen
              hämtas.
            </p>
            <Code label="tsx">{`"use client";

export function UserMenu() {
  const { data: session, isPending } = authClient.useSession();

  if (isPending) return <p>Laddar...</p>;
  if (!session) return <a href="/login">Logga in</a>;

  return (
    <button onClick={() => authClient.signOut()}>
      Logga ut {session.user.name}
    </button>
  );
}`}</Code>
          </Topic>
          <Topic title="Session på servern">
            <p>
              Skicka med request-headers så att Better Auth kan läsa
              session-cookien.
            </p>
            <Code label="app/dashboard/page.tsx">{`import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

export default async function Dashboard() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) redirect("/login");

  return <h1>Hej {session.user.name}</h1>;
}`}</Code>
          </Topic>
        </TopicGrid>
      </Section>
    </GamePage>
  );
}
