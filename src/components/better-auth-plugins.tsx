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
  { term: "twoFactor()", match: "Tvåfaktorsinloggning med engångskoder (TOTP)" },
  { term: "passkey()", match: "Lösenordsfri inloggning med passkeys (WebAuthn)" },
  { term: "magicLink()", match: "Inloggning via en länk som skickas med e-post" },
  { term: "username()", match: "Inloggning med användarnamn i stället för e-post" },
  { term: "emailOTP()", match: "Engångskod som skickas med e-post" },
  { term: "multiSession()", match: "Flera inloggade konton i samma webbläsare" },
  { term: "organization()", match: "Organisationer, medlemmar, roller och inbjudningar" },
  { term: "admin()", match: "API för att hantera användare: roller, spärrar och mer" },
  { term: "phoneNumber()", match: "Inloggning med telefonnummer och SMS-kod" },
  { term: "bearer()", match: "Autentisering med bearer token i stället för cookie" },
];

export default function BetterAuthPluginsGame() {
  return (
    <GamePage
      path="/better-auth/plugins"
      subtitle="Matcha plugins med funktionen de lägger till."
    >
      <MemoryGame
        pairs={pairs}
        instructions="Klicka på två kort som hör ihop: plugin och vad det gör. Matchade par försvinner."
        termLabel="Plugin"
        matchLabel="Betydelse"
        termCode
        completionNote="De flesta plugins behöver läggas till på två ställen: i betterAuth() på servern och som client-plugin i createAuthClient()."
      />

      <Section title="Snabbfakta">
        <FactGrid columns={4}>
          <Fact title="Installation">
            Lägg plugins i listan plugins: [ ... ] i auth-konfigurationen.
          </Fact>
          <Fact title="Klienten">
            Lägg till motsvarande client-plugin för att få metoderna i
            webbläsaren.
          </Fact>
          <Fact title="Databas">
            Kör CLI:ts generate igen, plugins kan behöva nya tabeller.
          </Fact>
          <Fact title="Företag">
            SSO och organisationer finns också som plugins.
          </Fact>
        </FactGrid>
        <Note label="Tips">
          Börja med ett enkelt plugin som <InlineCode>username</InlineCode>{" "}
          eller <InlineCode>magicLink</InlineCode> och lägg till mer när du
          behöver det.
        </Note>
      </Section>

      <Section title="Plugins i djupet">
        <TopicGrid>
          <Topic title="Server">
            <p>
              Plugins importeras från <InlineCode>better-auth/plugins</InlineCode>.
              Vissa behöver en funktion som skickar e-post.
            </p>
            <Code label="lib/auth.ts">{`import { betterAuth } from "better-auth";
import { magicLink, twoFactor } from "better-auth/plugins";

export const auth = betterAuth({
  // ...
  plugins: [
    twoFactor(),
    magicLink({
      sendMagicLink: async ({ email, url }) => {
        await sendEmail(email, \`Logga in: \${url}\`);
      },
    }),
  ],
});`}</Code>
          </Topic>
          <Topic title="Klient">
            <p>
              Client-pluginen lägger till nya metoder på{" "}
              <InlineCode>authClient</InlineCode>.
            </p>
            <Code label="lib/auth-client.ts">{`import { createAuthClient } from "better-auth/react";
import {
  magicLinkClient,
  twoFactorClient,
} from "better-auth/client/plugins";

export const authClient = createAuthClient({
  plugins: [twoFactorClient(), magicLinkClient()],
});

await authClient.signIn.magicLink({ email: "anna@example.com" });`}</Code>
          </Topic>
          <Topic title="Organisationer">
            <p>
              För appar där användare jobbar i team, med roller som owner,
              admin och member.
            </p>
            <Code label="TypeScript">{`await authClient.organization.create({
  name: "Kod & Design",
  slug: "kod-och-design",
});

await authClient.organization.inviteMember({
  email: "ali@example.com",
  role: "member",
});`}</Code>
          </Topic>
          <Topic title="Efter installation">
            <p>Uppdatera databasen så att pluginens tabeller och kolumner finns.</p>
            <Code label="terminal">{`npx @better-auth/cli generate
npx @better-auth/cli migrate`}</Code>
          </Topic>
        </TopicGrid>
      </Section>
    </GamePage>
  );
}
