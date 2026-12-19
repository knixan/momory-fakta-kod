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
  { term: "npm create vite@latest", match: "Skapar ett nytt projekt från en mall" },
  { term: "npm run dev", match: "Startar utvecklingsservern" },
  { term: "HMR", match: "Byter ut ändrad kod i webbläsaren utan omladdning" },
  { term: "vite.config.ts", match: "Konfiguration för plugins, alias och server" },
  { term: "@vitejs/plugin-react", match: "Plugin som ger JSX-stöd och Fast Refresh" },
  { term: "index.html", match: "Startpunkten – ligger i projektroten, inte i public/" },
  { term: "import.meta.env.VITE_API_URL", match: "Miljövariabel som når klientkoden" },
  { term: "resolve.alias", match: "Korta importvägar som @/components" },
];

export default function ReactViteSetupGame() {
  return (
    <GamePage
      path="/react-vite/setup"
      subtitle="Matcha begrepp och filer i ett Vite-projekt med vad de gör."
    >
      <MemoryGame
        pairs={pairs}
        instructions="Klicka på två kort som hör ihop: kod och beskrivning. Matchade par försvinner."
        termLabel="Kod"
        matchLabel="Betydelse"
        termCode
        completionNote="Vite serverar källkoden som ES-moduler under utveckling. Därför startar servern direkt oavsett hur stort projektet är."
      />

      <Section title="Snabbfakta">
        <FactGrid>
          <Fact title="Dev-server">Native ES-moduler, ingen bundling under utveckling.</Fact>
          <Fact title="HMR">Uppdaterar direkt och behåller state.</Fact>
          <Fact title="Bygge">Optimerad bundle för produktion.</Fact>
          <Fact title="Plugins">@vitejs/plugin-react och många fler.</Fact>
          <Fact title="Miljövariabler">import.meta.env.VITE_*</Fact>
          <Fact title="Alias">resolve.alias för korta importvägar.</Fact>
        </FactGrid>
        <Note label="Bara VITE_ når klienten">
          Variabler utan prefixet <InlineCode>VITE_</InlineCode> skickas inte
          till webbläsaren. Lägg ändå aldrig hemligheter där, allt i
          klientkoden kan läsas av vem som helst.
        </Note>
      </Section>

      <Section title="Setup i djupet">
        <TopicGrid>
          <Topic title="Skapa ett projekt">
            <p>Mallen react-ts ger React med TypeScript.</p>
            <Code label="terminal">{`npm create vite@latest my-app -- --template react-ts
cd my-app
npm install
npm run dev`}</Code>
          </Topic>
          <Topic title="Projektstruktur">
            <p>index.html laddar main.tsx som monterar appen.</p>
            <Code label="filstruktur">{`index.html       startpunkt
public/          kopieras som de är
src/
  main.tsx       monterar React
  App.tsx
vite.config.ts`}</Code>
          </Topic>
          <Topic title="vite.config.ts">
            <p>Plugins och alias. Kom ihåg att lägga samma alias i tsconfig.</p>
            <Code label="vite.config.ts">{`import { fileURLToPath, URL } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  server: { port: 3000 },
});`}</Code>
          </Topic>
          <Topic title="Miljövariabler">
            <p>Läses från .env-filer i projektroten.</p>
            <Code label=".env / TypeScript">{`# .env
VITE_API_URL=https://api.example.com

// i koden
const url = import.meta.env.VITE_API_URL;`}</Code>
          </Topic>
          <Topic title="Proxy till ett API">
            <p>Undvik CORS-problem under utveckling.</p>
            <Code label="vite.config.ts">{`server: {
  proxy: {
    "/api": "http://localhost:8080",
  },
},`}</Code>
          </Topic>
        </TopicGrid>
      </Section>
    </GamePage>
  );
}
