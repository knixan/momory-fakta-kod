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
  { term: "Lokal state", match: "State som bara en komponent använder" },
  { term: "Lyfta state", match: "Flytta state till närmaste gemensamma förälder" },
  { term: "Prop drilling", match: "Skicka props genom många nivåer som inte använder dem" },
  { term: "Context", match: "Dela värden med hela trädet utan prop drilling" },
  { term: "Härledd state", match: "Räknas ut från annan state i stället för att sparas" },
  { term: "Oföränderlig uppdatering", match: "Skapa ett nytt objekt i stället för att ändra det gamla" },
  { term: "Zustand", match: "Litet bibliotek för global state med en hook" },
  { term: "Server state", match: "Data från API:et – hanteras bäst med t.ex. TanStack Query" },
];

export default function ReactStateGame() {
  return (
    <GamePage
      path="/react/state"
      subtitle="Matcha begrepp om state i React med vad de betyder."
    >
      <MemoryGame
        pairs={pairs}
        instructions="Klicka på två kort som hör ihop: begrepp och förklaring. Matchade par försvinner."
        termLabel="Begrepp"
        matchLabel="Betydelse"
        completionNote="Börja med lokal state. Lyft den när två komponenter behöver den, och ta till Context eller ett bibliotek först när det blir krångligt."
      />

      <Section title="Snabbfakta">
        <FactGrid>
          <Fact title="Lokal">useState i komponenten.</Fact>
          <Fact title="Lyft upp">Delas mellan syskon via föräldern.</Fact>
          <Fact title="Context">Tema, språk och inloggad användare.</Fact>
          <Fact title="Zustand">Enkel global store.</Fact>
          <Fact title="Redux Toolkit">Stora appar med många som ändrar samma data.</Fact>
          <Fact title="TanStack Query">Cache och synk för data från servern.</Fact>
        </FactGrid>
        <Note label="Spara inte det du kan räkna ut">
          Om ett värde kan räknas fram från props eller annan state, räkna ut
          det under render i stället för att lägga det i{" "}
          <InlineCode>useState</InlineCode>. Då kan de aldrig hamna ur synk.
        </Note>
      </Section>

      <Section title="State i djupet">
        <TopicGrid>
          <Topic title="Lyfta state">
            <p>
              Föräldern äger state och skickar ned värdet och en funktion för
              att ändra det.
            </p>
            <Code label="tsx">{`function Filters() {
  const [query, setQuery] = useState("");

  return (
    <>
      <SearchInput value={query} onChange={setQuery} />
      <Results query={query} />
    </>
  );
}`}</Code>
          </Topic>
          <Topic title="Oföränderliga uppdateringar">
            <p>
              React jämför referenser. Ändrar du objektet direkt märks ingen
              förändring.
            </p>
            <Code label="tsx">{`// fel
todos.push(newTodo);
setTodos(todos);

// rätt
setTodos([...todos, newTodo]);
setUser({ ...user, name: "Anna" });
setTodos(todos.filter((t) => t.id !== id));`}</Code>
          </Topic>
          <Topic title="Context för delad state">
            <p>Kombinera Context med useState för enkel global state.</p>
            <Code label="tsx">{`const ThemeContext = createContext<{
  theme: string;
  toggle: () => void;
} | null>(null);

function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState("light");
  const toggle = () => setTheme((t) => (t === "light" ? "dark" : "light"));

  return <ThemeContext value={{ theme, toggle }}>{children}</ThemeContext>;
}`}</Code>
          </Topic>
          <Topic title="Zustand">
            <p>En store är en hook som vilken komponent som helst kan använda.</p>
            <Code label="TypeScript">{`import { create } from "zustand";

const useCart = create<{
  items: string[];
  add: (item: string) => void;
}>((set) => ({
  items: [],
  add: (item) => set((s) => ({ items: [...s.items, item] })),
}));

const count = useCart((s) => s.items.length);`}</Code>
          </Topic>
        </TopicGrid>
      </Section>
    </GamePage>
  );
}
