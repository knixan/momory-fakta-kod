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
  { term: "process.nextTick(fn)", match: "Körs direkt efter aktuell operation, före promises" },
  { term: "setTimeout(fn, 0)", match: "Körs i timers-fasen, efter alla microtasks" },
  { term: "setImmediate(fn)", match: "Körs i check-fasen, efter I/O" },
  { term: "Promise.all([...])", match: "Väntar på alla – avbryts om en misslyckas" },
  { term: "Promise.allSettled([...])", match: "Väntar på alla och rapporterar varje resultat" },
  { term: "async / await", match: "Skriver asynkron kod som läses uppifrån och ned" },
  { term: "fs.readFileSync()", match: "Blockerar hela event loopen tills filen är läst" },
  { term: "EventEmitter", match: "Skickar och lyssnar på namngivna händelser" },
];

export default function NodeAsyncGame() {
  return (
    <GamePage
      path="/node/async"
      subtitle="Matcha begrepp från event loopen och asynkron kod med vad de gör."
    >
      <MemoryGame
        pairs={pairs}
        instructions="Klicka på två kort som hör ihop: kod och beskrivning. Matchade par försvinner."
        termLabel="Kod"
        matchLabel="Betydelse"
        termCode
        completionNote="process.nextTick och promises (microtasks) körs alltid före setTimeout, oavsett fördröjning."
      />

      <Section title="Snabbfakta">
        <FactGrid>
          <Fact title="Event loop">Faser: timers, pending, poll, check, close.</Fact>
          <Fact title="Microtasks">Promises och nextTick töms mellan varje steg.</Fact>
          <Fact title="Macrotasks">setTimeout, setInterval och I/O-callbacks.</Fact>
          <Fact title="Promise">Ett värde som blir klart senare.</Fact>
          <Fact title="async/await">Syntax ovanpå promises.</Fact>
          <Fact title="En tråd">JavaScript körs på en tråd, I/O sköts av libuv.</Fact>
        </FactGrid>
        <Note label="Blockera inte">
          Tunga synkrona operationer fryser hela servern för alla samtidiga
          anrop. Använd asynkrona API:er och flytta tung beräkning till{" "}
          <InlineCode>worker_threads</InlineCode>.
        </Note>
      </Section>

      <Section title="Async i djupet">
        <TopicGrid>
          <Topic title="Körordning">
            <p>
              Synkron kod först, sedan alla microtasks och sist nästa fas i
              event loopen. Ordningen nedan gäller CommonJS. I en ES-modul kan
              promisen hinna före nextTick.
            </p>
            <Code label="order.cjs">{`console.log("1");
setTimeout(() => console.log("2"), 0);
Promise.resolve().then(() => console.log("3"));
process.nextTick(() => console.log("4"));
console.log("5");

// 1, 5, 4, 3, 2`}</Code>
          </Topic>
          <Topic title="async/await">
            <p>Samma sak som en .then-kedja, men lättare att läsa.</p>
            <Code label="JavaScript">{`async function getPosts(id) {
  try {
    const user = await fetchUser(id);
    return await fetchPosts(user.id);
  } catch (err) {
    console.error(err);
    return [];
  }
}`}</Code>
          </Topic>
          <Topic title="Parallellt">
            <p>
              Starta flera anrop samtidigt i stället för att vänta på ett i
              taget.
            </p>
            <Code label="JavaScript">{`// avbryts om ett misslyckas
const [user, posts] = await Promise.all([
  fetchUser(id),
  fetchPosts(id),
]);

// väntar på alla oavsett utfall
const results = await Promise.allSettled([p1, p2]);
// [{ status: "fulfilled", value }, { status: "rejected", reason }]`}</Code>
          </Topic>
          <Topic title="Synkront eller asynkront">
            <p>Synkrona fil-API:er är okej i skript, inte i servrar.</p>
            <Code label="JavaScript">{`import { readFile } from "node:fs/promises";
import { readFileSync } from "node:fs";

// blockerar
const a = readFileSync("big.json", "utf-8");

// släpper tråden medan den väntar
const b = await readFile("big.json", "utf-8");`}</Code>
          </Topic>
          <Topic title="EventEmitter">
            <p>Grunden för streams, servrar och många andra Node-API:er.</p>
            <Code label="JavaScript">{`import { EventEmitter } from "node:events";

const bus = new EventEmitter();

bus.on("order", (id) => console.log("Ny order", id));
bus.emit("order", 42);`}</Code>
          </Topic>
        </TopicGrid>
      </Section>
    </GamePage>
  );
}
