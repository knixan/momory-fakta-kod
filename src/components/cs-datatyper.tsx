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
  { term: "int", match: "Heltal, 32 bitar – t.ex. 42, -10, 0" },
  { term: "long", match: "Stort heltal, 64 bitar – suffix L, t.ex. 9999L" },
  { term: "byte", match: "Litet heltal utan tecken – 0 till 255" },
  { term: "double", match: "Decimaltal, 64 bitar – standard för decimaler" },
  { term: "float", match: "Decimaltal, 32 bitar – kräver suffix f, t.ex. 3.14f" },
  { term: "decimal", match: "Exakt decimaltal för pengar – suffix m, t.ex. 9.99m" },
  { term: "bool", match: "Sant eller falskt – true eller false" },
  { term: "char", match: "Ett enda tecken med enkelfnuttar – 'A'" },
  { term: "string", match: "Text med dubbelfnuttar – \"hej\"" },
  { term: "object", match: "Basklassen som alla typer ärver från" },
];

export default function CsDatatyperGame() {
  return (
    <GamePage
      path="/csharp/datatyper"
      subtitle="Matcha C#:s inbyggda datatyper med vad de lagrar."
    >
      <MemoryGame
        pairs={pairs}
        instructions="Klicka på två kort som hör ihop: datatyp och beskrivning. Matchade par försvinner."
        termLabel="Typ"
        matchLabel="Betydelse"
        termCode
        completionNote="C# är statiskt typat: varje variabel har en typ som kompilatorn känner till, så många fel hittas innan programmet ens körs."
      />

      <Section title="Snabbfakta">
        <FactGrid columns={4}>
          <Fact title="Heltal">byte, short, int och long.</Fact>
          <Fact title="Decimaltal">float, double och decimal.</Fact>
          <Fact title="Text">char för ett tecken, string för text.</Fact>
          <Fact title="Övrigt">bool för sant/falskt, object för allt.</Fact>
        </FactGrid>
        <Note label="double eller decimal?">
          <InlineCode>double</InlineCode> är snabb men kan avrunda:{" "}
          <InlineCode>0.1 + 0.2</InlineCode> blir inte exakt 0.3. Använd{" "}
          <InlineCode>decimal</InlineCode> för pengar.
        </Note>
      </Section>

      <Section title="Datatyper i djupet">
        <TopicGrid>
          <Topic title="Deklarera variabler">
            <p>
              Skriv typen eller låt kompilatorn härleda den med{" "}
              <InlineCode>var</InlineCode>. Typen är lika fast i båda fallen.
            </p>
            <Code label="C#">{`int age = 25;
double height = 1.72;
decimal price = 199.90m;
float ratio = 0.5f;
long population = 10_500_000L;

var name = "Anna";   // string
var done = false;    // bool`}</Code>
          </Topic>
          <Topic title="Strängar">
            <p>
              <InlineCode>$</InlineCode> ger interpolering,{" "}
              <InlineCode>@</InlineCode> gör att backslash inte tolkas och tre
              citattecken ger en rå sträng över flera rader.
            </p>
            <Code label="C#">{`string name = "Lisa";
string hello = $"Hej {name}!";
string path = @"C:\\Users\\lisa";

string json = """
    { "name": "Lisa" }
    """;`}</Code>
          </Topic>
          <Topic title="Värdetyper och referenstyper">
            <p>
              Talen, bool, char och structs är värdetyper och kopieras.
              string, arrayer och klasser är referenstyper.
            </p>
            <Code label="C#">{`int a = 5;
int b = a;   // kopia
b = 10;      // a är fortfarande 5

int[] x = [1, 2];
int[] y = x; // samma array
y[0] = 99;   // x[0] är också 99`}</Code>
          </Topic>
          <Topic title="Nullable och konvertering">
            <p>
              Lägg till <InlineCode>?</InlineCode> för att tillåta null.
              Konvertera text till tal med <InlineCode>TryParse</InlineCode>.
            </p>
            <Code label="C#">{`int? score = null;
int value = score ?? 0;

if (int.TryParse("42", out var n))
{
    Console.WriteLine(n + 1); // 43
}

double d = 9.7;
int i = (int)d;  // 9, decimalerna kapas`}</Code>
          </Topic>
        </TopicGrid>
      </Section>
    </GamePage>
  );
}
