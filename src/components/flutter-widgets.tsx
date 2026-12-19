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
    term: "StatelessWidget",
    match: "Widget utan eget state – visar bara det den får in",
  },
  {
    term: "StatefulWidget",
    match: "Widget med ett State-objekt som kan ändras över tid",
  },
  {
    term: "Widget build(BuildContext context)",
    match: "Beskriver hur widgeten ska se ut just nu",
  },
  {
    term: "setState(() { count++; })",
    match: "Ändrar state och gör att build körs igen",
  },
  {
    term: "runApp(const MyApp())",
    match: "Startar appen med rot-widgeten",
  },
  {
    term: "MaterialApp",
    match: "Rot-widget med tema, titel och navigation",
  },
  {
    term: "Scaffold",
    match: "Grundstruktur för en skärm: appBar, body och knappar",
  },
  {
    term: "ElevatedButton(onPressed: null, ...)",
    match: "Inaktiverad knapp – onPressed: null stänger av den",
  },
  {
    term: "const Text('Hej')",
    match: "Widget som byggs en gång och återanvänds",
  },
  {
    term: "BuildContext",
    match: "Widgetens plats i trädet – används för att hitta tema och navigation",
  },
];

export default function FlutterWidgetsGame() {
  return (
    <GamePage
      path="/flutter/widgets"
      subtitle="Matcha Flutters grundläggande widgets och begrepp med vad de gör."
    >
      <MemoryGame
        pairs={pairs}
        instructions="Klicka på två kort som hör ihop: widget eller kod och förklaring. Matchade par försvinner."
        termLabel="Widget"
        matchLabel="Betydelse"
        termCode
        completionNote="I Flutter är allt widgets. En skärm är ett träd av små widgets som var och en beskriver en liten del av gränssnittet."
      />

      <Section title="Snabbfakta">
        <FactGrid>
          <Fact title="Allt är widgets">
            Text, knappar, marginaler och hela skärmar är widgets som byggs in
            i varandra.
          </Fact>
          <Fact title="Oföränderliga">
            En widget ändras aldrig. Flutter bygger en ny när något ska se
            annorlunda ut.
          </Fact>
          <Fact title="build()" code>
            Kan köras ofta. Gör inga tunga beräkningar eller nätverksanrop här.
          </Fact>
          <Fact title="setState" code>
            Finns bara i State-klassen till en StatefulWidget.
          </Fact>
          <Fact title="const" code>
            Låter Flutter hoppa över att bygga om widgeten.
          </Fact>
          <Fact title="Hot reload">
            Uppdaterar appen direkt när du sparar och behåller state.
          </Fact>
        </FactGrid>
        <Note label="Stateless eller stateful?">
          Börja alltid med <InlineCode>StatelessWidget</InlineCode>. Byt till{" "}
          <InlineCode>StatefulWidget</InlineCode> först när widgeten själv
          behöver komma ihåg något som ändras, till exempel en räknare eller
          vad som står i ett textfält.
        </Note>
      </Section>

      <Section title="Widgets i djupet">
        <TopicGrid>
          <Topic title="En minimal app">
            <p>
              <InlineCode>main</InlineCode> anropar{" "}
              <InlineCode>runApp</InlineCode> med rot-widgeten.{" "}
              <InlineCode>MaterialApp</InlineCode> ger tema och navigation,{" "}
              <InlineCode>Scaffold</InlineCode> ger skärmens struktur.
            </p>
            <Code label="main.dart">{`void main() => runApp(const MyApp());

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      home: Scaffold(
        appBar: AppBar(title: const Text('Hem')),
        body: const Center(child: Text('Hej!')),
      ),
    );
  }
}`}</Code>
          </Topic>
          <Topic title="StatefulWidget">
            <p>
              Widgeten och dess state är två klasser. State-objektet lever kvar
              när widgeten byggs om, och <InlineCode>setState</InlineCode>{" "}
              säger åt Flutter att köra <InlineCode>build</InlineCode> igen.
            </p>
            <Code label="counter.dart">{`class Counter extends StatefulWidget {
  const Counter({super.key});

  @override
  State<Counter> createState() => _CounterState();
}

class _CounterState extends State<Counter> {
  int count = 0;

  @override
  Widget build(BuildContext context) {
    return ElevatedButton(
      onPressed: () => setState(() => count++),
      child: Text('Klick: $count'),
    );
  }
}`}</Code>
          </Topic>
          <Topic title="Props via konstruktorn">
            <p>
              Data skickas in genom konstruktorn och sparas i{" "}
              <InlineCode>final</InlineCode>-fält, ungefär som props i React.
            </p>
            <Code label="dart">{`class Greeting extends StatelessWidget {
  const Greeting({super.key, required this.name});

  final String name;

  @override
  Widget build(BuildContext context) {
    return Text('Hej $name');
  }
}

const Greeting(name: 'Anna');`}</Code>
          </Topic>
          <Topic title="Callbacks">
            <p>
              Händelser skickas upp till föräldern med funktioner, ofta av typen{" "}
              <InlineCode>VoidCallback</InlineCode>.
            </p>
            <Code label="dart">{`class SaveButton extends StatelessWidget {
  const SaveButton({super.key, required this.onSave});

  final VoidCallback onSave;

  @override
  Widget build(BuildContext context) {
    return FilledButton(
      onPressed: onSave,
      child: const Text('Spara'),
    );
  }
}`}</Code>
          </Topic>
        </TopicGrid>
      </Section>
    </GamePage>
  );
}
