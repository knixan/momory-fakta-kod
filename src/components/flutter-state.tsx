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
  { term: "setState", match: "Lokal state i en StatefulWidget" },
  {
    term: "initState()",
    match: "Körs en gång när State-objektet skapas",
  },
  {
    term: "dispose()",
    match: "Körs när widgeten tas bort – städa controllers här",
  },
  { term: "Future<T>", match: "Ett värde som blir klart senare" },
  {
    term: "await fetchUser()",
    match: "Väntar på en Future utan att låsa gränssnittet",
  },
  {
    term: "FutureBuilder",
    match: "Bygger UI efter en Futures status: laddar, fel eller data",
  },
  {
    term: "Navigator.push(context, route)",
    match: "Öppnar en ny skärm ovanpå den nuvarande",
  },
  {
    term: "Navigator.pop(context)",
    match: "Går tillbaka till föregående skärm",
  },
  {
    term: "TextEditingController",
    match: "Läser och styr texten i ett TextField",
  },
  {
    term: "notifyListeners()",
    match: "Säger till alla som lyssnar på en ChangeNotifier att något ändrats",
  },
];

export default function FlutterStateGame() {
  return (
    <GamePage
      path="/flutter/state"
      subtitle="Matcha begrepp för state, asynkron kod och navigation med vad de gör."
    >
      <MemoryGame
        pairs={pairs}
        instructions="Klicka på två kort som hör ihop: begrepp och förklaring. Matchade par försvinner."
        termLabel="Kod"
        matchLabel="Betydelse"
        termCode
        completionNote="Skapa en Future i initState och inte i build. Annars startar hämtningen om varje gång widgeten byggs."
      />

      <Section title="Snabbfakta">
        <FactGrid>
          <Fact title="initState" code>
            Starta hämtningar och skapa controllers här.
          </Fact>
          <Fact title="dispose" code>
            Stäng controllers, streams och lyssnare för att undvika läckor.
          </Fact>
          <Fact title="mounted" code>
            Kontrollera att widgeten finns kvar innan du använder context efter
            en await.
          </Fact>
          <Fact title="ConnectionState" code>
            waiting, active eller done i FutureBuilder och StreamBuilder.
          </Fact>
          <Fact title="ChangeNotifier" code>
            Enkel delad state. Paket som provider och Riverpod bygger vidare
            på idén.
          </Fact>
          <Fact title="await Navigator.push" code>
            Ger tillbaka värdet som nästa skärm skickar med pop.
          </Fact>
        </FactGrid>
        <Note label="Var ska state ligga?">
          Håll state så lokalt som möjligt. Flytta upp den till en gemensam
          förälder, eller till en ChangeNotifier, först när flera widgets
          behöver samma data.
        </Note>
      </Section>

      <Section title="State i djupet">
        <TopicGrid>
          <Topic title="Livscykeln">
            <p>
              <InlineCode>initState</InlineCode> körs en gång,{" "}
              <InlineCode>build</InlineCode> många gånger och{" "}
              <InlineCode>dispose</InlineCode> en gång i slutet.
            </p>
            <Code label="dart">{`class _SearchState extends State<Search> {
  final controller = TextEditingController();

  @override
  void initState() {
    super.initState();
    controller.addListener(() => print(controller.text));
  }

  @override
  void dispose() {
    controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return TextField(controller: controller);
  }
}`}</Code>
          </Topic>
          <Topic title="FutureBuilder">
            <p>
              Spara Futuren i ett fält så att den bara skapas en gång. Builder
              körs igen när statusen ändras.
            </p>
            <Code label="dart">{`late final Future<String> _name = fetchName();

@override
Widget build(BuildContext context) {
  return FutureBuilder<String>(
    future: _name,
    builder: (context, snapshot) {
      if (snapshot.connectionState == ConnectionState.waiting) {
        return const CircularProgressIndicator();
      }
      if (snapshot.hasError) {
        return Text('Fel: \${snapshot.error}');
      }
      return Text('Hej \${snapshot.data}');
    },
  );
}`}</Code>
          </Topic>
          <Topic title="Navigation">
            <p>
              Navigator är en stack av skärmar.{" "}
              <InlineCode>push</InlineCode> lägger till en,{" "}
              <InlineCode>pop</InlineCode> tar bort den översta och kan skicka
              med ett värde.
            </p>
            <Code label="dart">{`final picked = await Navigator.push<String>(
  context,
  MaterialPageRoute(builder: (_) => const ColorPicker()),
);

// inne i ColorPicker:
Navigator.pop(context, 'violett');`}</Code>
          </Topic>
          <Topic title="Delad state med ChangeNotifier">
            <p>
              Klassen håller data och anropar{" "}
              <InlineCode>notifyListeners</InlineCode>.{" "}
              <InlineCode>ListenableBuilder</InlineCode> bygger om bara den
              delen av trädet.
            </p>
            <Code label="dart">{`class Cart extends ChangeNotifier {
  final items = <String>[];

  void add(String item) {
    items.add(item);
    notifyListeners();
  }
}

ListenableBuilder(
  listenable: cart,
  builder: (context, _) => Text('\${cart.items.length} varor'),
)`}</Code>
          </Topic>
        </TopicGrid>
      </Section>
    </GamePage>
  );
}
