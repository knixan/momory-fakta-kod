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
  { term: "Where()", match: "Filtrerar – behåller elementen som matchar villkoret" },
  { term: "Select()", match: "Gör om varje element till något nytt" },
  {
    term: "FirstOrDefault()",
    match: "Första matchande element, eller default (null) om inget finns",
  },
  { term: "OrderBy()", match: "Sorterar i stigande ordning efter en nyckel" },
  { term: "Any()", match: "true om minst ett element matchar villkoret" },
  { term: "Count()", match: "Räknar elementen, eventuellt med ett villkor" },
  { term: "ToList()", match: "Kör frågan och sparar resultatet i en List<T>" },
  { term: "GroupBy()", match: "Grupperar elementen efter en nyckel" },
  { term: "Sum()", match: "Summerar numeriska värden" },
  { term: "Distinct()", match: "Tar bort dubbletter" },
];

export default function CsLinqGame() {
  return (
    <GamePage
      path="/csharp/linq"
      subtitle="Matcha LINQ-metoder med vad de gör med en samling."
    >
      <MemoryGame
        pairs={pairs}
        instructions="Klicka på två kort som hör ihop: LINQ-metod och beskrivning. Matchade par försvinner."
        termLabel="Metod"
        matchLabel="Betydelse"
        termCode
        completionNote="LINQ (Language Integrated Query) låter dig filtrera, sortera och gruppera data direkt i C#, ungefär som SQL fast i koden."
      />

      <Section title="Snabbfakta">
        <FactGrid columns={4}>
          <Fact title="Filtrera">Where, First, Single.</Fact>
          <Fact title="Transformera">Select, SelectMany.</Fact>
          <Fact title="Aggregera">Count, Sum, Min, Max, Average.</Fact>
          <Fact title="Ordna">OrderBy, GroupBy, Distinct.</Fact>
        </FactGrid>
        <Note label="Fördröjd körning">
          En LINQ-fråga körs inte när du skriver den utan när du läser
          resultatet, till exempel med <InlineCode>foreach</InlineCode>,{" "}
          <InlineCode>ToList()</InlineCode> eller{" "}
          <InlineCode>Count()</InlineCode>.
        </Note>
      </Section>

      <Section title="LINQ i djupet">
        <TopicGrid>
          <Topic title="Filtrera och transformera">
            <p>
              Metoderna kedjas. Varje steg tar emot resultatet från steget
              före.
            </p>
            <Code label="C#">{`var adults = people
    .Where(p => p.Age >= 18)
    .OrderBy(p => p.Name)
    .Select(p => p.Name)
    .ToList();`}</Code>
          </Topic>
          <Topic title="Gruppera och räkna">
            <p>
              <InlineCode>GroupBy</InlineCode> ger grupper med en{" "}
              <InlineCode>Key</InlineCode> och elementen som hör till den.
            </p>
            <Code label="C#">{`var perCity = orders
    .GroupBy(o => o.City)
    .Select(g => new
    {
        City = g.Key,
        Count = g.Count(),
        Total = g.Sum(o => o.Amount),
    });`}</Code>
          </Topic>
          <Topic title="First, Single och OrDefault">
            <p>
              <InlineCode>First</InlineCode> kastar undantag om inget finns.{" "}
              <InlineCode>Single</InlineCode> kastar också om det finns fler än
              ett. OrDefault-varianterna ger default i stället.
            </p>
            <Code label="C#">{`var anna = people.FirstOrDefault(p => p.Name == "Anna");
var byId = people.Single(p => p.Id == 7);

bool anyKids = people.Any(p => p.Age < 18);
bool allAdults = people.All(p => p.Age >= 18);`}</Code>
          </Topic>
          <Topic title="Query syntax">
            <p>
              Samma fråga kan skrivas i en SQL-lik form. Den kompileras till
              samma metodanrop.
            </p>
            <Code label="C#">{`var names =
    from p in people
    where p.Age >= 18
    orderby p.Name
    select p.Name;`}</Code>
          </Topic>
        </TopicGrid>
      </Section>
    </GamePage>
  );
}
