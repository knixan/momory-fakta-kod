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
  { term: "Row", match: "Lägger barnen bredvid varandra, horisontellt" },
  { term: "Column", match: "Lägger barnen under varandra, vertikalt" },
  {
    term: "Expanded",
    match: "Fyller ut det lediga utrymmet i en Row eller Column",
  },
  { term: "Padding", match: "Lägger luft runt ett enda barn" },
  {
    term: "SizedBox(height: 16)",
    match: "Fast storlek – ofta som mellanrum mellan widgets",
  },
  {
    term: "Container",
    match: "Kombinerar storlek, padding, marginal, färg och ram",
  },
  { term: "Stack", match: "Lägger barnen ovanpå varandra i lager" },
  {
    term: "ListView.builder",
    match: "Scrollbar lista som bara bygger raderna som syns",
  },
  {
    term: "mainAxisAlignment",
    match: "Placering längs huvudaxeln – horisontellt i en Row",
  },
  {
    term: "crossAxisAlignment",
    match: "Placering längs tväraxeln – vertikalt i en Row",
  },
];

export default function FlutterLayoutGame() {
  return (
    <GamePage
      path="/flutter/layout"
      subtitle="Matcha layout-widgets med hur de placerar sina barn."
    >
      <MemoryGame
        pairs={pairs}
        instructions="Klicka på två kort som hör ihop: layout-widget och vad den gör. Matchade par försvinner."
        termLabel="Widget"
        matchLabel="Betydelse"
        termCode
        completionNote="Row och Column är grunden i nästan all layout. Huvudaxeln är den riktning barnen läggs ut i, tväraxeln är den andra."
      />

      <Section title="Snabbfakta">
        <FactGrid>
          <Fact title="Row" code>
            Huvudaxel horisontell, tväraxel vertikal.
          </Fact>
          <Fact title="Column" code>
            Huvudaxel vertikal, tväraxel horisontell.
          </Fact>
          <Fact title="Expanded(flex: 2)" code>
            Tar två delar av det lediga utrymmet när syskonen har flex 1.
          </Fact>
          <Fact title="EdgeInsets.all(16)" code>
            Samma luft på alla sidor. Finns också symmetric och only.
          </Fact>
          <Fact title="Positioned" code>
            Placerar ett barn i en Stack med top, left, right och bottom.
          </Fact>
          <Fact title="SingleChildScrollView" code>
            Gör innehåll som inte får plats scrollbart.
          </Fact>
        </FactGrid>
        <Note label="Regeln att komma ihåg">
          Constraints går nedåt, storlekar går uppåt och föräldern bestämmer
          positionen. En widget får gränser av sin förälder, väljer en storlek
          inom dem och föräldern placerar den.
        </Note>
      </Section>

      <Section title="Layout i djupet">
        <TopicGrid>
          <Topic title="Row och Column">
            <p>
              <InlineCode>mainAxisAlignment</InlineCode> styr fördelningen
              längs huvudaxeln, <InlineCode>crossAxisAlignment</InlineCode>{" "}
              hur barnen linjeras på tvären.
            </p>
            <Code label="dart">{`Row(
  mainAxisAlignment: MainAxisAlignment.spaceBetween,
  crossAxisAlignment: CrossAxisAlignment.center,
  children: const [
    Text('Pris'),
    Text('120 kr'),
  ],
)`}</Code>
          </Topic>
          <Topic title="Expanded och mellanrum">
            <p>
              Utan <InlineCode>Expanded</InlineCode> tar en Text bara så mycket
              plats den behöver. Med den fyller den resten av raden.
            </p>
            <Code label="dart">{`Row(
  children: [
    const Icon(Icons.person),
    const SizedBox(width: 12),
    Expanded(child: Text(user.name)),
    TextButton(onPressed: edit, child: const Text('Ändra')),
  ],
)`}</Code>
          </Topic>
          <Topic title="Stack">
            <p>
              Barnen ritas i ordning, så det sista hamnar överst. Använd{" "}
              <InlineCode>Positioned</InlineCode> för att placera dem.
            </p>
            <Code label="dart">{`Stack(
  children: [
    Image.network(url),
    const Positioned(
      right: 8,
      bottom: 8,
      child: Chip(label: Text('Ny')),
    ),
  ],
)`}</Code>
          </Topic>
          <Topic title="Listor">
            <p>
              <InlineCode>ListView.builder</InlineCode> bygger bara de rader
              som syns, så den klarar långa listor.
            </p>
            <Code label="dart">{`ListView.builder(
  itemCount: todos.length,
  itemBuilder: (context, index) {
    final todo = todos[index];
    return ListTile(
      title: Text(todo.title),
      trailing: Checkbox(value: todo.done, onChanged: null),
    );
  },
)`}</Code>
          </Topic>
        </TopicGrid>
      </Section>
    </GamePage>
  );
}
