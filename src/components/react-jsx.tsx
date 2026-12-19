import MemoryGame, { type MemoryPair } from "./memory/memory-game";
import {
  Code,
  Fact,
  FactGrid,
  GamePage,
  InlineCode,
  List,
  Note,
  Section,
  Term,
  Topic,
  TopicGrid,
} from "./memory/content";

const pairs: MemoryPair[] = [
  { term: "{name}", match: "JavaScript-uttryck inuti JSX" },
  { term: 'className="card"', match: "CSS-klass – class är reserverat i JavaScript" },
  { term: '<label htmlFor="email">', match: "Kopplar label till ett fält – for är reserverat" },
  { term: "<>...</>", match: "Fragment – grupperar utan extra element i DOM:en" },
  { term: "<img />", match: "Alla taggar måste stängas, även tomma" },
  { term: "onClick={handleClick}", match: "Event handler i camelCase som får en funktion" },
  { term: "style={{ color: 'red' }}", match: "Inline-stil som ett objekt" },
  { term: "{isOpen && <Menu />}", match: "Visar elementet bara om villkoret är sant" },
  { term: "items.map(i => <li key={i.id}>)", match: "Renderar en lista – varje element behöver key" },
];

export default function ReactJsxGame() {
  return (
    <GamePage
      path="/react/jsx"
      subtitle="Matcha JSX-syntax med vad den gör."
    >
      <MemoryGame
        pairs={pairs}
        instructions="Klicka på två kort som hör ihop: JSX och beskrivning. Matchade par försvinner."
        termLabel="JSX"
        matchLabel="Betydelse"
        termCode
        completionNote="JSX ser ut som HTML men är JavaScript. Varje tagg blir ett funktionsanrop när koden kompileras."
      />

      <Section title="Snabbfakta">
        <FactGrid columns={4}>
          <Fact title="{ }" code>JavaScript-uttryck i JSX.</Fact>
          <Fact title="className" code>CSS-klasser.</Fact>
          <Fact title="<> </>" code>Gruppera utan en extra div.</Fact>
          <Fact title="htmlFor" code>for-attributet på label.</Fact>
        </FactGrid>
        <Note label="Uttryck, inte satser">
          Inom <InlineCode>{"{ }"}</InlineCode> får du skriva uttryck som ger
          ett värde, men inte if eller for. Använd{" "}
          <InlineCode>&&</InlineCode>, <InlineCode>? :</InlineCode> och{" "}
          <InlineCode>.map()</InlineCode> i stället.
        </Note>
      </Section>

      <Section title="JSX i djupet">
        <TopicGrid>
          <Topic title="Uttryck">
            <p>Variabler, beräkningar och funktionsanrop inom klamrar.</p>
            <Code label="tsx">{`const name = "Anna";

return (
  <div>
    <h1>Hej, {name}!</h1>
    <p>2 + 2 = {2 + 2}</p>
    <p>{name.toUpperCase()}</p>
  </div>
);`}</Code>
          </Topic>
          <Topic title="Attribut">
            <p>Attribut skrivs i camelCase och vissa har nya namn.</p>
            <Code label="tsx">{`<label htmlFor="email" className="label">E-post</label>
<input
  id="email"
  type="email"
  onChange={handleChange}
  style={{ marginTop: 8 }}
  aria-describedby="hint"
/>`}</Code>
          </Topic>
          <Topic title="Villkor och listor">
            <p>
              <InlineCode>key</InlineCode> hjälper React att veta vilket
              element som är vilket när listan ändras.
            </p>
            <Code label="tsx">{`{isLoggedIn ? <Profile /> : <LoginButton />}

{error && <p role="alert">{error}</p>}

<ul>
  {todos.map((todo) => (
    <li key={todo.id}>{todo.title}</li>
  ))}
</ul>`}</Code>
          </Topic>
          <Topic title="Fragments">
            <p>
              Den långa formen behövs när fragmentet ska ha en{" "}
              <InlineCode>key</InlineCode>.
            </p>
            <Code label="tsx">{`return (
  <>
    <h1>Titel</h1>
    <p>Text</p>
  </>
);

{rows.map((row) => (
  <Fragment key={row.id}>
    <dt>{row.term}</dt>
    <dd>{row.text}</dd>
  </Fragment>
))}`}</Code>
          </Topic>
          <Topic title="Regler att komma ihåg">
            <List>
              <li>
                <Term>Ett rotelement:</Term> returnera ett element eller ett
                fragment.
              </li>
              <li>
                <Term>Stäng alla taggar:</Term> även{" "}
                <InlineCode>&lt;img /&gt;</InlineCode> och{" "}
                <InlineCode>&lt;br /&gt;</InlineCode>.
              </li>
              <li>
                <Term>camelCase:</Term> onClick, tabIndex, className.
              </li>
              <li>
                <Term>Stor bokstav:</Term> egna komponenter börjar med
                versal, HTML-taggar med gemen.
              </li>
            </List>
          </Topic>
        </TopicGrid>
      </Section>
    </GamePage>
  );
}
