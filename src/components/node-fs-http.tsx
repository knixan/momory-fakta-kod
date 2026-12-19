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
  { term: 'await readFile(path, "utf-8")', match: "Läser en fil utan att blockera" },
  { term: "readFileSync(path)", match: "Läser en fil och blockerar tills den är klar" },
  { term: "await writeFile(path, data)", match: "Skriver en fil och ersätter innehållet" },
  { term: "await appendFile(path, data)", match: "Lägger till text i slutet av en fil" },
  { term: "createServer((req, res) => {})", match: "Skapar en HTTP-server med Nodes inbyggda modul" },
  { term: "res.writeHead(200, headers)", match: "Sätter statuskod och headers i svaret" },
  { term: "res.end(body)", match: "Skickar svaret och avslutar det" },
  { term: "path.join(a, b)", match: "Sätter ihop sökvägar på ett sätt som fungerar på alla system" },
];

export default function NodeFsHttpGame() {
  return (
    <GamePage
      path="/node/fs-http"
      subtitle="Matcha funktioner för filer och HTTP i Node med vad de gör."
    >
      <MemoryGame
        pairs={pairs}
        instructions="Klicka på två kort som hör ihop: kod och beskrivning. Matchade par försvinner."
        termLabel="Kod"
        matchLabel="Betydelse"
        termCode
        completionNote="Använd node:fs/promises med async/await i stället för callback-versionerna. Koden blir kortare och lättare att felsöka."
      />

      <Section title="Snabbfakta">
        <FactGrid>
          <Fact title="node:fs" code>Läs och skriv filer, synkront eller asynkront.</Fact>
          <Fact title="node:http" code>Inbyggd server utan beroenden.</Fact>
          <Fact title="node:path" code>join, resolve och extname för sökvägar.</Fact>
          <Fact title="Streams" code>Läs och skriv stora filer bit för bit.</Fact>
          <Fact title="req / res" code>IncomingMessage och ServerResponse.</Fact>
          <Fact title="node: prefix" code>Visar tydligt att modulen är inbyggd.</Fact>
        </FactGrid>
        <Note label="I praktiken">
          Riktiga API:er byggs oftast med Express, Fastify eller Hono ovanpå
          http-modulen. Det är ändå bra att förstå grunden först.
        </Note>
      </Section>

      <Section title="fs och http i djupet">
        <TopicGrid>
          <Topic title="Läsa och skriva filer">
            <p>
              <InlineCode>writeFile</InlineCode> ersätter innehållet,{" "}
              <InlineCode>appendFile</InlineCode> lägger till.
            </p>
            <Code label="JavaScript">{`import { appendFile, readFile, writeFile } from "node:fs/promises";

const text = await readFile("data.json", "utf-8");
const data = JSON.parse(text);

await writeFile("log.txt", "Start\\n");
await appendFile("log.txt", "Ny rad\\n");`}</Code>
          </Topic>
          <Topic title="Sökvägar">
            <p>
              Skriv aldrig ihop sökvägar med + och /. Windows använder
              backslash.
            </p>
            <Code label="JavaScript">{`import path from "node:path";

const file = path.join(import.meta.dirname, "data", "users.json");

path.extname("photo.jpg");   // ".jpg"
path.basename("/a/b/c.txt"); // "c.txt"`}</Code>
          </Topic>
          <Topic title="En enkel HTTP-server">
            <p>Grunden som ramverk som Express bygger på.</p>
            <Code label="server.js">{`import { createServer } from "node:http";

const server = createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ ok: true }));
    return;
  }
  res.writeHead(404);
  res.end("Hittades inte");
});

server.listen(3000);`}</Code>
          </Topic>
          <Topic title="Läsa request-body">
            <p>
              <InlineCode>req</InlineCode> är en ström som går att loopa över
              med <InlineCode>for await</InlineCode>.
            </p>
            <Code label="JavaScript">{`let body = "";
for await (const chunk of req) {
  body += chunk;
}
const data = JSON.parse(body);`}</Code>
          </Topic>
          <Topic title="Streams för stora filer">
            <p>Filen skickas bit för bit i stället för att läsas in i minnet.</p>
            <Code label="JavaScript">{`import { createReadStream } from "node:fs";

createReadStream("video.mp4").pipe(res);`}</Code>
          </Topic>
        </TopicGrid>
      </Section>
    </GamePage>
  );
}
