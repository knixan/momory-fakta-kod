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
  { term: "Komponent", match: "En funktion som returnerar JSX" },
  { term: "Props", match: "Data som skickas från förälder till barn" },
  { term: "children", match: "Innehållet mellan komponentens taggar" },
  { term: "memo()", match: "Hoppar över omrendering om props inte ändrats" },
  { term: "Kontrollerad komponent", match: "Formulärfält vars värde styrs av state" },
  { term: "Okontrollerad komponent", match: "Formulärfältet håller sitt eget värde i DOM:en" },
  { term: "ref som prop", match: "Ger föräldern åtkomst till ett DOM-element (React 19)" },
  { term: "Komposition", match: "Bygga stora komponenter av små i stället för arv" },
];

export default function ReactComponentsGame() {
  return (
    <GamePage
      path="/react/components"
      subtitle="Matcha begrepp om komponenter med vad de betyder."
    >
      <MemoryGame
        pairs={pairs}
        instructions="Klicka på två kort som hör ihop: begrepp och förklaring. Matchade par försvinner."
        termLabel="Begrepp"
        matchLabel="Betydelse"
        completionNote="Komponenter är byggstenarna i React. Små komponenter som gör en sak är lättare att testa, förstå och återanvända."
      />

      <Section title="Snabbfakta">
        <FactGrid>
          <Fact title="Funktioner">Komponenter är vanliga funktioner.</Fact>
          <Fact title="Props">Skrivskyddade. Ändra dem aldrig i barnet.</Fact>
          <Fact title="children">Gör komponenter till omslag.</Fact>
          <Fact title="memo">Optimering för tunga komponenter.</Fact>
          <Fact title="Kontrollerad">value + onChange styr fältet.</Fact>
          <Fact title="Livscykel">Mount, update och unmount.</Fact>
        </FactGrid>
        <Note label="Tips">
          Data flödar nedåt via props och händelser flödar uppåt via
          callbacks, till exempel <InlineCode>onSave</InlineCode>.
        </Note>
      </Section>

      <Section title="Komponenter i djupet">
        <TopicGrid>
          <Topic title="Komponent med props">
            <p>Props tas emot som ett objekt, ofta destrukturerat.</p>
            <Code label="tsx">{`type UserCardProps = {
  name: string;
  age: number;
  isActive?: boolean;
};

function UserCard({ name, age, isActive = false }: UserCardProps) {
  return (
    <div>
      {name}, {age} {isActive && "(aktiv)"}
    </div>
  );
}

<UserCard name="Anna" age={25} isActive />`}</Code>
          </Topic>
          <Topic title="children">
            <p>Allt mellan taggarna skickas som children.</p>
            <Code label="tsx">{`function Card({ children }: { children: React.ReactNode }) {
  return <div className="card">{children}</div>;
}

<Card>
  <h2>Titel</h2>
  <p>Innehåll</p>
</Card>`}</Code>
          </Topic>
          <Topic title="Kontrollerade fält">
            <p>React är den enda källan till fältets värde.</p>
            <Code label="tsx">{`function SearchBox() {
  const [query, setQuery] = useState("");

  return (
    <input
      value={query}
      onChange={(e) => setQuery(e.target.value)}
    />
  );
}`}</Code>
          </Topic>
          <Topic title="Callbacks uppåt">
            <p>Barnet säger till, föräldern bestämmer.</p>
            <Code label="tsx">{`function DeleteButton({ onDelete }: { onDelete: () => void }) {
  return <button onClick={onDelete}>Ta bort</button>;
}

<DeleteButton onDelete={() => removeTodo(todo.id)} />`}</Code>
          </Topic>
          <Topic title="ref som prop">
            <p>
              I React 19 är <InlineCode>ref</InlineCode> en vanlig prop.{" "}
              <InlineCode>forwardRef</InlineCode> behövs inte längre.
            </p>
            <Code label="tsx">{`function TextInput({ ref, ...props }: React.ComponentProps<"input">) {
  return <input ref={ref} {...props} />;
}

const inputRef = useRef<HTMLInputElement>(null);
<TextInput ref={inputRef} />`}</Code>
          </Topic>
          <Topic title="memo">
            <p>
              Använd när en komponent är tung och ofta får samma props. Med
              React Compiler sker mycket av detta automatiskt.
            </p>
            <Code label="tsx">{`import { memo } from "react";

const Chart = memo(function Chart({ data }: { data: Point[] }) {
  return <svg>{/* ... */}</svg>;
});`}</Code>
          </Topic>
        </TopicGrid>
      </Section>
    </GamePage>
  );
}
