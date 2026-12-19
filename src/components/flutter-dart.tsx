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
    term: "var name = 'Anna';",
    match: "Variabel där typen härleds från värdet (här String)",
  },
  {
    term: "final now = DateTime.now();",
    match: "Tilldelas en gång – värdet bestäms när koden körs",
  },
  {
    term: "const pi = 3.14;",
    match: "Kompileringstidskonstant – värdet måste vara känt redan vid kompilering",
  },
  {
    term: "String? email;",
    match: "Nullable typ – kan vara en String eller null",
  },
  {
    term: "email ?? 'saknas'",
    match: "Ger högerledet om vänsterledet är null",
  },
  {
    term: "email!.length",
    match: "Null assertion – lovar att värdet inte är null, kraschar annars",
  },
  {
    term: "int add(int a, int b) => a + b;",
    match: "Funktion med pilsyntax för ett enda uttryck",
  },
  {
    term: "void greet({required String name})",
    match: "Namngiven parameter som måste skickas med",
  },
  {
    term: "'Hej $name, snart ${age + 1}'",
    match: "Stränginterpolering – variabel med $ och uttryck med ${ }",
  },
  {
    term: "List<String> fruits = ['äpple'];",
    match: "Lista med generisk typ",
  },
];

export default function FlutterDartGame() {
  return (
    <GamePage
      path="/flutter/dart"
      subtitle="Matcha Dart-syntax med vad den betyder. Dart är språket som Flutter-appar skrivs i."
    >
      <MemoryGame
        pairs={pairs}
        instructions="Klicka på två kort som hör ihop: Dart-kod och förklaring. Matchade par försvinner."
        termLabel="Dart"
        matchLabel="Betydelse"
        termCode
        completionNote="final och const ser lika ut men skiljer sig i när värdet bestäms: final när koden körs, const redan vid kompilering."
      />

      <Section title="Snabbfakta">
        <FactGrid>
          <Fact title="var" code>
            Typen härleds från värdet och kan sedan inte ändras.
          </Fact>
          <Fact title="final" code>
            Kan bara tilldelas en gång. Värdet kan räknas ut när appen körs.
          </Fact>
          <Fact title="const" code>
            Måste vara känt vid kompilering. Delas i minnet och ger snabbare
            Flutter-appar.
          </Fact>
          <Fact title="String?" code>
            Frågetecknet gör typen nullable. Utan det får värdet aldrig vara
            null.
          </Fact>
          <Fact title="late" code>
            Variabeln får ett värde senare, men innan den läses första gången.
          </Fact>
          <Fact title="dynamic" code>
            Stänger av typkontrollen. Undvik när du kan.
          </Fact>
        </FactGrid>
        <Note label="Tips">
          Skriv <InlineCode>final</InlineCode> som standard och byt bara till{" "}
          <InlineCode>var</InlineCode> när variabeln faktiskt behöver ändras.
          Det gör koden lättare att följa.
        </Note>
      </Section>

      <Section title="Dart i djupet">
        <TopicGrid>
          <Topic title="Null safety">
            <p>
              Dart skiljer på typer som kan vara null och typer som inte kan
              det. Kompilatorn tvingar dig att hantera null innan du använder
              värdet.
            </p>
            <Code label="dart">{`String? email;

print(email?.length);     // null om email är null
print(email ?? 'saknas'); // reservvärde

if (email != null) {
  print(email.length);    // säkert här inne
}`}</Code>
          </Topic>
          <Topic title="Funktioner och parametrar">
            <p>
              Positionella parametrar skickas i ordning. Namngivna parametrar
              står inom <InlineCode>{"{ }"}</InlineCode> och används överallt i
              Flutter.
            </p>
            <Code label="dart">{`int add(int a, int b) => a + b;

void greet({required String name, int times = 1}) {
  for (var i = 0; i < times; i++) {
    print('Hej $name');
  }
}

greet(name: 'Anna', times: 2);`}</Code>
          </Topic>
          <Topic title="Klasser">
            <p>
              <InlineCode>this.name</InlineCode> i konstruktorn tilldelar fältet
              direkt. En <InlineCode>const</InlineCode>-konstruktor kräver att
              alla fält är <InlineCode>final</InlineCode>.
            </p>
            <Code label="dart">{`class User {
  final String name;
  final int age;

  const User({required this.name, required this.age});

  String get greeting => 'Hej $name';
}

final anna = User(name: 'Anna', age: 25);`}</Code>
          </Topic>
          <Topic title="Listor och Map">
            <p>
              Samlingar är generiska. Metoder som <InlineCode>map</InlineCode>{" "}
              och <InlineCode>where</InlineCode> returnerar en Iterable, så
              avsluta med <InlineCode>toList()</InlineCode> när du behöver en
              lista.
            </p>
            <Code label="dart">{`final prices = [120, 80, 45];
final cheap = prices.where((p) => p < 100).toList();

final ages = <String, int>{'Anna': 25, 'Ali': 31};
print(ages['Anna']); // 25`}</Code>
          </Topic>
        </TopicGrid>
      </Section>
    </GamePage>
  );
}
