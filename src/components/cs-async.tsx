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
  {
    term: "async",
    match: "Markerar en metod som asynkron så att await kan användas i den",
  },
  {
    term: "await",
    match: "Väntar på en asynkron operation utan att blockera tråden",
  },
  { term: "Task", match: "Asynkron operation som inte returnerar något värde" },
  { term: "Task<T>", match: "Asynkron operation som returnerar ett värde av typ T" },
  {
    term: "async void",
    match: "Kan inte awaitas och fel når inte anroparen – bara för event handlers",
  },
  { term: "Task.Run()", match: "Kör CPU-tung kod på en tråd i trådpoolen" },
  {
    term: "CancellationToken",
    match: "Låter anroparen avbryta en asynkron operation på ett kontrollerat sätt",
  },
  {
    term: "ValueTask<T>",
    match: "Lättare Task-variant – effektiv när resultatet ofta redan finns",
  },
  {
    term: "Task.WhenAll()",
    match: "Väntar på att flera tasks blir klara samtidigt",
  },
  {
    term: ".Result / .Wait()",
    match: "Blockerar tråden medan den väntar – kan ge deadlock",
  },
];

export default function CsAsyncGame() {
  return (
    <GamePage
      path="/csharp/async"
      subtitle="Matcha nyckelord och typer för asynkron C# med vad de gör."
    >
      <MemoryGame
        pairs={pairs}
        instructions="Klicka på två kort som hör ihop: nyckelord och förklaring. Matchade par försvinner."
        termLabel="Kod"
        matchLabel="Betydelse"
        termCode
        completionNote="Asynkron kod frigör tråden medan den väntar på nätverk, filer eller databas. Det är det som gör .NET-appar responsiva och skalbara."
      />

      <Section title="Snabbfakta">
        <FactGrid>
          <Fact title="Async hela vägen">
            Använd await uppifrån och ned i anropskedjan i stället för att
            blanda med synkron kod.
          </Fact>
          <Fact title="Async-suffix">
            Asynkrona metoder namnges med Async på slutet, till exempel
            GetUserAsync().
          </Fact>
          <Fact title="Undvik .Result">
            .Result och .Wait() blockerar tråden och kan låsa appen.
          </Fact>
          <Fact title="I/O eller CPU?">
            await räcker för I/O. Task.Run behövs bara för tunga beräkningar.
          </Fact>
          <Fact title="Avbrytning">
            Skicka CancellationToken vidare till alla anrop som tar emot en.
          </Fact>
          <Fact title="async Main">
            Programmets startpunkt kan vara async Task Main().
          </Fact>
        </FactGrid>
        <Note label="Tänk så här">
          await betyder &ldquo;fortsätt härifrån när svaret kommer&rdquo;. Under
          tiden kan tråden göra annat, till exempel svara på nästa anrop.
        </Note>
      </Section>

      <Section title="Async i djupet">
        <TopicGrid>
          <Topic title="Grundmönstret">
            <p>
              Metoden returnerar <InlineCode>Task&lt;T&gt;</InlineCode> och
              anroparen använder <InlineCode>await</InlineCode> för att få
              värdet.
            </p>
            <Code label="C#">{`public async Task<string> GetDataAsync(
    int id, CancellationToken ct = default)
{
    var json = await httpClient
        .GetStringAsync($"/api/items/{id}", ct);
    return json;
}

var data = await GetDataAsync(42);`}</Code>
          </Topic>
          <Topic title="Flera anrop samtidigt">
            <p>
              Starta alla tasks först och vänta sedan på dem tillsammans. Det
              går snabbare än att awaita en i taget.
            </p>
            <Code label="C#">{`var userTask = GetUserAsync(id);
var ordersTask = GetOrdersAsync(id);

await Task.WhenAll(userTask, ordersTask);

var user = userTask.Result;     // redan klar här
var orders = ordersTask.Result;`}</Code>
          </Topic>
          <Topic title="Avbrytning">
            <p>
              En <InlineCode>CancellationTokenSource</InlineCode> skapar
              token. När den avbryts kastas{" "}
              <InlineCode>OperationCanceledException</InlineCode>.
            </p>
            <Code label="C#">{`using var cts = new CancellationTokenSource(
    TimeSpan.FromSeconds(5));

try
{
    await DownloadAsync(url, cts.Token);
}
catch (OperationCanceledException)
{
    Console.WriteLine("Tog för lång tid");
}`}</Code>
          </Topic>
          <Topic title="Vanliga misstag">
            <p>
              Blockera inte på asynkron kod och använd inte{" "}
              <InlineCode>async void</InlineCode> utanför event handlers.
            </p>
            <Code label="C#">{`// Fel: blockerar och kan ge deadlock
var data = GetDataAsync(1).Result;

// Fel: undantag kan inte fångas av anroparen
async void Save() { ... }

// Rätt
var data = await GetDataAsync(1);
async Task SaveAsync() { ... }`}</Code>
          </Topic>
        </TopicGrid>
      </Section>
    </GamePage>
  );
}
