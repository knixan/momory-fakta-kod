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
  { term: "useState", match: "Lokal state som gör att komponenten renderas om" },
  { term: "useEffect", match: "Synkar med något utanför React efter render" },
  { term: "useContext", match: "Läser ett värde från Context utan prop drilling" },
  { term: "useRef", match: "Värde som överlever renders utan att trigga omrendering" },
  { term: "useMemo", match: "Cachar ett beräknat värde mellan renders" },
  { term: "useCallback", match: "Cachar en funktion så att referensen blir densamma" },
  { term: "useReducer", match: "State som uppdateras via actions och en reducer" },
  { term: "use(promise)", match: "Läser värdet från ett Promise eller en Context (React 19)" },
];

export default function ReactHooksGame() {
  return (
    <GamePage
      path="/react/hooks"
      subtitle="Matcha Reacts hooks med vad de används till."
    >
      <MemoryGame
        pairs={pairs}
        instructions="Klicka på två kort som hör ihop: hook och beskrivning. Matchade par försvinner."
        termLabel="Hook"
        matchLabel="Betydelse"
        termCode
        completionNote="Hooks låter funktionskomponenter ha state och reagera på förändringar. De måste alltid anropas i samma ordning."
      />

      <Section title="Snabbfakta">
        <FactGrid>
          <Fact title="useState" code>State som visas i UI:t.</Fact>
          <Fact title="useEffect" code>Prenumerationer, timers och DOM-API:er.</Fact>
          <Fact title="useContext" code>Delade värden som tema eller användare.</Fact>
          <Fact title="useRef" code>DOM-element och värden som inte ska rendera om.</Fact>
          <Fact title="useMemo" code>Tunga beräkningar.</Fact>
          <Fact title="useCallback" code>Stabila funktioner till memo-komponenter.</Fact>
        </FactGrid>
        <Note label="Reglerna för hooks">
          Anropa hooks bara på toppnivån i en komponent eller egen hook. Aldrig
          i loopar, villkor eller nästlade funktioner. Egna hooks börjar med{" "}
          <InlineCode>use</InlineCode>.
        </Note>
      </Section>

      <Section title="Hooks i djupet">
        <TopicGrid>
          <Topic title="useState">
            <p>
              Använd funktionsformen när nytt värde beror på det gamla.
            </p>
            <Code label="tsx">{`const [count, setCount] = useState(0);

setCount(count + 1);          // ok
setCount((prev) => prev + 1); // säkrare vid flera uppdateringar`}</Code>
          </Topic>
          <Topic title="useEffect">
            <p>
              Listan med beroenden styr när effekten körs. Funktionen som
              returneras städar upp.
            </p>
            <Code label="tsx">{`useEffect(() => {
  const id = setInterval(() => setSeconds((s) => s + 1), 1000);
  return () => clearInterval(id);
}, []); // [] = bara när komponenten visas första gången`}</Code>
          </Topic>
          <Topic title="useContext">
            <p>
              I React 19 kan Context användas direkt som provider.
            </p>
            <Code label="tsx">{`const ThemeContext = createContext("light");

function App() {
  return (
    <ThemeContext value="dark">
      <Toolbar />
    </ThemeContext>
  );
}

function Toolbar() {
  const theme = useContext(ThemeContext);
  return <div className={theme}>...</div>;
}`}</Code>
          </Topic>
          <Topic title="useRef">
            <p>
              <InlineCode>ref.current</InlineCode> kan ändras utan att
              komponenten renderas om.
            </p>
            <Code label="tsx">{`const inputRef = useRef<HTMLInputElement>(null);

function focusInput() {
  inputRef.current?.focus();
}

return <input ref={inputRef} />;`}</Code>
          </Topic>
          <Topic title="useMemo och useCallback">
            <p>
              Optimeringar. Med React Compiler behövs de sällan att skriva för
              hand.
            </p>
            <Code label="tsx">{`const sorted = useMemo(
  () => [...items].sort(byName),
  [items],
);

const handleSelect = useCallback(
  (id: string) => setSelected(id),
  [],
);`}</Code>
          </Topic>
          <Topic title="Egen hook">
            <p>Samla logik som flera komponenter behöver.</p>
            <Code label="tsx">{`function useOnline() {
  const [online, setOnline] = useState(true);

  useEffect(() => {
    const update = () => setOnline(navigator.onLine);
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);

  return online;
}`}</Code>
          </Topic>
        </TopicGrid>
      </Section>
    </GamePage>
  );
}
