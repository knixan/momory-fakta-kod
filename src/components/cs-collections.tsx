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
    term: "List<T>",
    match: "Dynamisk lista med index – lägg till och ta bort fritt",
  },
  {
    term: "Dictionary<TKey, TValue>",
    match: "Nyckel-värde-par med snabb uppslagning på unik nyckel",
  },
  { term: "HashSet<T>", match: "Samling av unika värden – dubbletter ignoreras" },
  {
    term: "Queue<T>",
    match: "Kö, först in först ut – Enqueue lägger till, Dequeue tar ut",
  },
  {
    term: "Stack<T>",
    match: "Stapel, sist in först ut – Push lägger till, Pop tar ut",
  },
  { term: "T[]", match: "Array med fast storlek och snabb indexåtkomst" },
  {
    term: "IEnumerable<T>",
    match: "Grundinterface som gör att samlingen fungerar med foreach och LINQ",
  },
  {
    term: "LinkedList<T>",
    match: "Länkad lista – snabb insättning och borttagning mitt i",
  },
  {
    term: "SortedDictionary<TKey, TValue>",
    match: "Dictionary som alltid hålls sorterad efter nyckel",
  },
  {
    term: "ConcurrentDictionary<TKey, TValue>",
    match: "Trådsäker Dictionary för flera trådar samtidigt",
  },
];

export default function CsCollectionsGame() {
  return (
    <GamePage
      path="/csharp/collections"
      subtitle="Matcha samlingstyper i .NET med när de används."
    >
      <MemoryGame
        pairs={pairs}
        instructions="Klicka på två kort som hör ihop: samlingstyp och beskrivning. Matchade par försvinner."
        termLabel="Typ"
        matchLabel="Betydelse"
        termCode
        completionNote="Rätt samling gör stor skillnad: List för ordnad data, Dictionary för uppslagning och HashSet för unika värden."
      />

      <Section title="Snabbfakta">
        <FactGrid columns={4}>
          <Fact title="Vanligast">List, Dictionary och arrayer.</Fact>
          <Fact title="Unika värden">HashSet och SortedSet.</Fact>
          <Fact title="Ordning in och ut">
            Queue är först in först ut, Stack är sist in först ut.
          </Fact>
          <Fact title="Trådsäkert">ConcurrentDictionary och ConcurrentQueue.</Fact>
        </FactGrid>
        <Note label="Välj rätt">
          Söka på nyckel ger Dictionary. Bara unika värden ger HashSet. En
          ordnad lista som växer ger List. Uppslagning i en Dictionary tar
          ungefär lika lång tid oavsett storlek, medan sökning i en List växer
          med antalet element.
        </Note>
      </Section>

      <Section title="Collections i djupet">
        <TopicGrid>
          <Topic title="List och array">
            <p>
              En array har fast längd. En <InlineCode>List&lt;T&gt;</InlineCode>{" "}
              växer automatiskt och har metoder som Add och Remove.
            </p>
            <Code label="C#">{`int[] scores = new int[3];   // [0, 0, 0]
int[] primes = [2, 3, 5, 7]; // collection expression

List<string> names = ["Anna", "Ali"];
names.Add("Sara");
names.Remove("Ali");
Console.WriteLine(names.Count); // 2`}</Code>
          </Topic>
          <Topic title="Dictionary">
            <p>
              Använd <InlineCode>TryGetValue</InlineCode> för att slippa
              undantag när nyckeln saknas.
            </p>
            <Code label="C#">{`var ages = new Dictionary<string, int>
{
    ["Anna"] = 25,
    ["Ali"] = 31,
};

ages["Sara"] = 28;

if (ages.TryGetValue("Anna", out var age))
{
    Console.WriteLine(age); // 25
}`}</Code>
          </Topic>
          <Topic title="HashSet">
            <p>
              Snabb kontroll av om ett värde finns och mängdoperationer som
              union och snitt.
            </p>
            <Code label="C#">{`var tags = new HashSet<string> { "c#", "dotnet" };
tags.Add("c#");             // ignoreras, finns redan

var other = new HashSet<string> { "dotnet", "linq" };
tags.IntersectWith(other);  // { "dotnet" }`}</Code>
          </Topic>
          <Topic title="Queue och Stack">
            <p>
              En kö hanterar saker i den ordning de kom. En stack ger alltid
              tillbaka det senaste först, som ångra-historik.
            </p>
            <Code label="C#">{`var queue = new Queue<string>();
queue.Enqueue("första");
queue.Enqueue("andra");
queue.Dequeue(); // "första"

var undo = new Stack<string>();
undo.Push("skrev a");
undo.Push("skrev b");
undo.Pop();      // "skrev b"`}</Code>
          </Topic>
        </TopicGrid>
      </Section>
    </GamePage>
  );
}
