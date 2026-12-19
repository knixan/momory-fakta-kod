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
  { term: 'require("./math")', match: "Importerar en modul med CommonJS" },
  { term: "module.exports = { add }", match: "Exporterar värden från en CommonJS-modul" },
  { term: 'import { add } from "./math.js"', match: "Importerar med ES Modules" },
  { term: "export function add() {}", match: "Namngiven export i ES Modules" },
  { term: '"type": "module"', match: "Gör .js-filer till ES Modules i package.json" },
  { term: ".mjs / .cjs", match: "Filändelser som tvingar ESM respektive CommonJS" },
  { term: 'await import("./feature.js")', match: "Laddar en modul först när den behövs" },
  { term: "import.meta.dirname", match: "Mappen för aktuell fil i ESM – ersätter __dirname" },
];

export default function NodeModulesGame() {
  return (
    <GamePage
      path="/node/modules"
      subtitle="Matcha syntax för CommonJS och ES Modules med vad den gör."
    >
      <MemoryGame
        pairs={pairs}
        instructions="Klicka på två kort som hör ihop: kod och beskrivning. Matchade par försvinner."
        termLabel="Kod"
        matchLabel="Betydelse"
        termCode
        completionNote="Filändelsen (.mjs/.cjs) eller fältet type i package.json avgör vilket modulsystem en fil använder."
      />

      <Section title="Snabbfakta">
        <FactGrid>
          <Fact title="CommonJS" code>require och module.exports, Nodes ursprungliga system.</Fact>
          <Fact title="ES Modules" code>import och export, standarden i JavaScript.</Fact>
          <Fact title='"type": "module"' code>Gör ESM till standard i paketet.</Fact>
          <Fact title=".mjs / .cjs" code>Tvingar ett modulsystem för en enskild fil.</Fact>
          <Fact title="__dirname" code>Finns bara i CommonJS. I ESM: import.meta.dirname.</Fact>
          <Fact title="import()" code>Dynamisk import som fungerar i båda systemen.</Fact>
        </FactGrid>
        <Note label="Välj ESM">
          Nya projekt bör använda ES Modules. Samma syntax fungerar i
          webbläsaren, och verktyg kan analysera importerna och ta bort kod som
          inte används (tree shaking).
        </Note>
      </Section>

      <Section title="Moduler i djupet">
        <TopicGrid>
          <Topic title="CommonJS">
            <p>Synkront och kan anropas var som helst i koden.</p>
            <Code label="math.cjs / app.cjs">{`// math.cjs
function add(a, b) {
  return a + b;
}
module.exports = { add };

// app.cjs
const { add } = require("./math.cjs");
console.log(add(2, 3));`}</Code>
          </Topic>
          <Topic title="ES Modules">
            <p>
              Importer står överst och analyseras innan koden körs. Filändelsen
              måste skrivas ut.
            </p>
            <Code label="math.js / app.js">{`// math.js
export function add(a, b) {
  return a + b;
}

// app.js
import { add } from "./math.js";
console.log(add(2, 3));`}</Code>
          </Topic>
          <Topic title="Aktivera ESM">
            <p>
              Med <InlineCode>&quot;type&quot;: &quot;module&quot;</InlineCode>{" "}
              tolkas alla .js-filer i paketet som ES Modules.
            </p>
            <Code label="package.json">{`{
  "name": "my-app",
  "type": "module"
}`}</Code>
          </Topic>
          <Topic title="Sökvägar i ESM">
            <p>
              <InlineCode>import.meta.dirname</InlineCode> och{" "}
              <InlineCode>import.meta.filename</InlineCode> ersätter
              CommonJS-variablerna.
            </p>
            <Code label="TypeScript">{`import path from "node:path";

const dataFile = path.join(import.meta.dirname, "data.json");`}</Code>
          </Topic>
          <Topic title="Dynamisk import">
            <p>Ladda en modul villkorligt eller först när den behövs.</p>
            <Code label="JavaScript">{`if (needsChart) {
  const { drawChart } = await import("./chart.js");
  drawChart();
}`}</Code>
          </Topic>
          <Topic title="Blanda systemen">
            <p>
              ESM kan importera CommonJS. Sedan Node 22 kan även{" "}
              <InlineCode>require()</InlineCode> ladda ES-moduler, så länge de
              inte använder top-level await.
            </p>
            <Code label="JavaScript">{`// ESM som läser ett CommonJS-paket
import express from "express";

// CommonJS som läser en ES-modul (Node 22+)
const { add } = require("./math.mjs");`}</Code>
          </Topic>
        </TopicGrid>
      </Section>
    </GamePage>
  );
}
