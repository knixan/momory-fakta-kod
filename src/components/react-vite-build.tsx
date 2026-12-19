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
  { term: "vite build", match: "Bygger en optimerad version för produktion i dist/" },
  { term: "vite preview", match: "Kör produktionsbygget lokalt innan deploy" },
  { term: 'lazy(() => import("./Page"))', match: "Delar upp koden – sidan laddas först när den behövs" },
  { term: "Tree shaking", match: "Tar bort kod som aldrig importeras" },
  { term: "index-[hash].js", match: "Filnamn med hash så att webbläsaren hämtar nya versioner" },
  { term: ".env.production", match: "Variabler som bara används vid bygge för produktion" },
  { term: "--mode staging", match: "Bygger med variablerna i .env.staging" },
  { term: "import.meta.env.PROD", match: "true när appen körs som produktionsbygge" },
];

export default function ReactViteBuildGame() {
  return (
    <GamePage
      path="/react-vite/build"
      subtitle="Matcha begrepp om bygge och miljöer i Vite med vad de gör."
    >
      <MemoryGame
        pairs={pairs}
        instructions="Klicka på två kort som hör ihop: kod och beskrivning. Matchade par försvinner."
        termLabel="Kod"
        matchLabel="Betydelse"
        termCode
        completionNote="Kör alltid vite preview innan deploy. Då testar du den riktiga produktionskoden och inte dev-servern."
      />

      <Section title="Snabbfakta">
        <FactGrid>
          <Fact title="Bundling">Optimerad bundle i dist/.</Fact>
          <Fact title="Code splitting">Bara koden som behövs laddas.</Fact>
          <Fact title="Tree shaking">Oanvänd kod tas bort.</Fact>
          <Fact title="Lägen">.env, .env.development, .env.production.</Fact>
          <Fact title="Hashade filer">Säker cache för assets.</Fact>
          <Fact title="Preview">Testa bygget lokalt på port 4173.</Fact>
        </FactGrid>
        <Note label="Tips">
          Använd <InlineCode>lazy()</InlineCode> för tunga sidor som inte alla
          besöker, som en admin-panel. Då blir första laddningen mindre.
        </Note>
      </Section>

      <Section title="Bygge i djupet">
        <TopicGrid>
          <Topic title="Bygga och förhandsgranska">
            <p>dist/ är mappen som laddas upp till hostingen.</p>
            <Code label="terminal">{`npm run build
# dist/index.html
# dist/assets/index-a1b2c3.js

npm run preview
# serverar dist/ på http://localhost:4173`}</Code>
          </Topic>
          <Topic title="Code splitting">
            <p>Varje lazy-import blir en egen fil som hämtas vid behov.</p>
            <Code label="tsx">{`import { lazy, Suspense } from "react";

const Dashboard = lazy(() => import("./Dashboard"));

<Suspense fallback={<Spinner />}>
  <Dashboard />
</Suspense>`}</Code>
          </Topic>
          <Topic title="Tree shaking">
            <p>Fungerar bäst med ES-moduler och namngivna importer.</p>
            <Code label="TypeScript">{`// bra: bara debounce kommer med
import { debounce } from "lodash-es";

// sämre: hela biblioteket kommer med
import _ from "lodash";`}</Code>
          </Topic>
          <Topic title="Miljöer">
            <p>Vite väljer .env-fil efter läget.</p>
            <Code label="filer">{`.env                # alla lägen
.env.development    # npm run dev
.env.production     # npm run build
.env.staging        # vite build --mode staging`}</Code>
          </Topic>
          <Topic title="Assets">
            <p>
              Filer i <InlineCode>src/</InlineCode> får hash i namnet, filer i{" "}
              <InlineCode>public/</InlineCode> kopieras som de är.
            </p>
            <Code label="TypeScript">{`import logo from "./assets/logo.png";
// blir /assets/logo-a1b2c3.png

// public/favicon.ico blir /favicon.ico`}</Code>
          </Topic>
          <Topic title="Läge i koden">
            <p>Inbyggda variabler som alltid finns.</p>
            <Code label="TypeScript">{`if (import.meta.env.DEV) {
  console.log("Utvecklingsläge");
}

const mode = import.meta.env.MODE; // "development", "production" ...`}</Code>
          </Topic>
        </TopicGrid>
      </Section>
    </GamePage>
  );
}
