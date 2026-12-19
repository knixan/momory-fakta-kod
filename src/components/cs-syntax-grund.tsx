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
    term: "Deklarera variabel",
    match: 'int age = 25;\nstring name = "Anna";',
  },
  {
    term: "if-sats",
    match: 'if (x > 0)\n{\n    Console.WriteLine("Positiv");\n}',
  },
  { term: "for-loop", match: "for (int i = 0; i < 10; i++)\n{\n    // kod\n}" },
  {
    term: "foreach-loop",
    match: "foreach (var item in list)\n{\n    Console.WriteLine(item);\n}",
  },
  { term: "while-loop", match: "while (running)\n{\n    // upprepa\n}" },
  {
    term: "Metod utan returvärde",
    match: 'void SayHi(string name)\n{\n    Console.WriteLine($"Hej {name}!");\n}',
  },
  { term: "Metod med returvärde", match: "int Add(int a, int b)\n{\n    return a + b;\n}" },
  {
    term: "switch expression",
    match: 'var text = day switch\n{\n    1 => "Måndag",\n    _ => "Annan dag",\n};',
  },
  { term: "Skapa lista", match: 'var list = new List<string>();\nlist.Add("hej");' },
  { term: "Stränginterpolering", match: 'string name = "Lisa";\nConsole.WriteLine($"Hej {name}!");' },
];

export default function CsSyntaxGrundGame() {
  return (
    <GamePage
      path="/csharp/syntax-grund"
      subtitle="Matcha grundläggande C#-begrepp med rätt kodexempel."
    >
      <MemoryGame
        pairs={pairs}
        instructions="Klicka på två kort som hör ihop: begrepp och kodexempel. Matchade par försvinner."
        termLabel="Begrepp"
        matchLabel="Kod"
        matchCode
        completionNote="C# liknar Java och TypeScript i syntax. När du kan ett av språken känner du igen mycket i de andra."
      />

      <Section title="Snabbfakta">
        <FactGrid columns={4}>
          <Fact title="Variabler">int, var, const och readonly.</Fact>
          <Fact title="Loopar">for, foreach, while och do-while.</Fact>
          <Fact title="Villkor">if/else, switch och ternary ? :</Fact>
          <Fact title="Metoder">void, return, params, ref och out.</Fact>
        </FactGrid>
        <Note label="Semikolon och klammerparenteser">
          Varje sats avslutas med <InlineCode>;</InlineCode> och kodblock står
          inom <InlineCode>{"{ }"}</InlineCode>. I C# står den öppnande
          klammern oftast på en egen rad.
        </Note>
      </Section>

      <Section title="Syntax i djupet">
        <TopicGrid>
          <Topic title="Ett minimalt program">
            <p>
              Med top-level statements behövs ingen Main-metod. Koden i
              Program.cs körs uppifrån och ned.
            </p>
            <Code label="Program.cs">{`Console.Write("Vad heter du? ");
var name = Console.ReadLine();

Console.WriteLine($"Hej {name}!");`}</Code>
          </Topic>
          <Topic title="Villkor">
            <p>
              <InlineCode>switch</InlineCode>-uttryck ger ett värde direkt och
              ersätter ofta långa if/else-kedjor.
            </p>
            <Code label="C#">{`if (age >= 18)
{
    Console.WriteLine("Vuxen");
}
else
{
    Console.WriteLine("Barn");
}

var label = age >= 18 ? "Vuxen" : "Barn";

var grade = score switch
{
    >= 90 => "A",
    >= 70 => "C",
    _ => "F",
};`}</Code>
          </Topic>
          <Topic title="Loopar">
            <p>
              Använd <InlineCode>foreach</InlineCode> när du går igenom en
              samling och <InlineCode>for</InlineCode> när du behöver index.
            </p>
            <Code label="C#">{`for (int i = 0; i < 3; i++)
{
    Console.WriteLine(i); // 0, 1, 2
}

foreach (var fruit in fruits)
{
    Console.WriteLine(fruit);
}

do
{
    input = Console.ReadLine();
} while (input != "q");`}</Code>
          </Topic>
          <Topic title="Metoder">
            <p>
              Korta metoder kan skrivas med <InlineCode>=&gt;</InlineCode>.
              Parametrar kan ha standardvärden.
            </p>
            <Code label="C#">{`int Add(int a, int b) => a + b;

void Greet(string name, string greeting = "Hej")
{
    Console.WriteLine($"{greeting} {name}");
}

Greet("Anna");              // Hej Anna
Greet("Ali", "Välkommen");  // Välkommen Ali`}</Code>
          </Topic>
        </TopicGrid>
      </Section>
    </GamePage>
  );
}
