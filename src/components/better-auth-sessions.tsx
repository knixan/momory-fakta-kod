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
  { term: "Session-cookie", match: "Sparar sessionens token i webbläsaren" },
  { term: "HttpOnly", match: "Cookien kan inte läsas av JavaScript – skydd mot XSS" },
  { term: "Secure", match: "Cookien skickas bara över HTTPS" },
  { term: "CSRF-skydd", match: "Stoppar anrop som kommer från andra webbplatser" },
  { term: "expiresIn", match: "Hur länge en session lever – standard 7 dagar" },
  { term: "updateAge", match: "Hur ofta utgångstiden förlängs när sessionen används" },
  { term: "cookieCache", match: "Sparar sessionen i en signerad cookie för färre databasanrop" },
  { term: "Rate limiting", match: "Begränsar antalet försök – skydd mot brute force" },
];

export default function BetterAuthSessionsGame() {
  return (
    <GamePage
      path="/better-auth/sessions"
      subtitle="Matcha begrepp för sessioner och säkerhet med vad de betyder."
    >
      <MemoryGame
        pairs={pairs}
        instructions="Klicka på två kort som hör ihop: begrepp och förklaring. Matchade par försvinner."
        termLabel="Begrepp"
        matchLabel="Betydelse"
        completionNote="En session sparas i databasen och identifieras med en cookie. HttpOnly och Secure gör cookien svår att stjäla."
      />

      <Section title="Snabbfakta">
        <FactGrid columns={4}>
          <Fact title="Säkra cookies">
            HttpOnly och Secure skyddar mot XSS och avlyssning.
          </Fact>
          <Fact title="CSRF">
            Origin-headern kontrolleras mot betrodda adresser.
          </Fact>
          <Fact title="Livslängd">
            Konfigureras med expiresIn och updateAge.
          </Fact>
          <Fact title="Rate limiting">
            Inbyggt och påslaget i produktion.
          </Fact>
        </FactGrid>
        <Note label="Tänk på">
          Lägg till alla domäner som ska få anropa auth i{" "}
          <InlineCode>trustedOrigins</InlineCode>, annars stoppas anropen av
          CSRF-skyddet.
        </Note>
      </Section>

      <Section title="Sessioner i djupet">
        <TopicGrid>
          <Topic title="Konfigurera livslängd">
            <p>Tiderna anges i sekunder.</p>
            <Code label="lib/auth.ts">{`export const auth = betterAuth({
  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 dagar
    updateAge: 60 * 60 * 24,     // förläng max en gång per dag
    cookieCache: {
      enabled: true,
      maxAge: 5 * 60,            // 5 minuter
    },
  },
});`}</Code>
          </Topic>
          <Topic title="Lista och avsluta sessioner">
            <p>
              Användaren kan se var den är inloggad och logga ut andra enheter.
            </p>
            <Code label="TypeScript">{`const { data: sessions } = await authClient.listSessions();

await authClient.revokeSession({ token: sessions[0].token });
await authClient.revokeOtherSessions();`}</Code>
          </Topic>
          <Topic title="Skydda en sida">
            <p>
              Kontrollera sessionen på servern innan sidan renderas.
            </p>
            <Code label="TypeScript">{`const session = await auth.api.getSession({
  headers: await headers(),
});

if (!session) redirect("/login");`}</Code>
          </Topic>
          <Topic title="Betrodda adresser">
            <p>
              Behövs när frontend och backend ligger på olika domäner.
            </p>
            <Code label="lib/auth.ts">{`export const auth = betterAuth({
  trustedOrigins: [
    "http://localhost:3000",
    "https://app.example.com",
  ],
});`}</Code>
          </Topic>
        </TopicGrid>
      </Section>
    </GamePage>
  );
}
