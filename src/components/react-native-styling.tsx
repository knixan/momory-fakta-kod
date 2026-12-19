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
  { term: "StyleSheet.create({ ... })", match: "Samlar stilar i JavaScript-objekt, inte CSS" },
  { term: 'flexDirection: "row"', match: "Lägger barnen bredvid varandra – standard är column" },
  { term: "Platform.OS", match: 'Ger "ios" eller "android"' },
  { term: "Platform.select({ ios, android })", match: "Väljer ett värde beroende på plattform" },
  { term: "useWindowDimensions()", match: "Skärmens bredd och höjd, uppdateras vid rotation" },
  { term: "<SafeAreaView>", match: "Håller innehållet borta från notch och statusrad" },
  { term: "useColorScheme()", match: 'Ger "light" eller "dark" från systemet' },
  { term: "padding: 16", match: "Mått utan enhet – density-independent pixels" },
];

export default function ReactNativeStylingGame() {
  return (
    <GamePage
      path="/react-native/styling"
      subtitle="Matcha styling och plattforms-API:er i React Native med vad de gör."
    >
      <MemoryGame
        pairs={pairs}
        instructions="Klicka på två kort som hör ihop: kod och beskrivning. Matchade par försvinner."
        termLabel="Kod"
        matchLabel="Betydelse"
        termCode
        completionNote="Flexbox i React Native har column som standard, till skillnad från webben där det är row."
      />

      <Section title="Snabbfakta">
        <FactGrid>
          <Fact title="StyleSheet" code>JavaScript-objekt, inte riktig CSS.</Fact>
          <Fact title="Flexbox" code>column är standard för flexDirection.</Fact>
          <Fact title="Platform" code>Platform.OS och Platform.select().</Fact>
          <Fact title="Mått" code>Siffror utan enhet, i dp.</Fact>
          <Fact title="SafeAreaView" code>Från react-native-safe-area-context.</Fact>
          <Fact title="Inget arv" code>Stilar ärvs inte, utom text i nästlad Text.</Fact>
        </FactGrid>
        <Note label="Ingen CSS">
          Det finns inga klasser, ingen cascade och inga media queries. Använd{" "}
          <InlineCode>useWindowDimensions</InlineCode> och{" "}
          <InlineCode>Platform.select</InlineCode> för att anpassa layouten.
        </Note>
      </Section>

      <Section title="Styling i djupet">
        <TopicGrid>
          <Topic title="StyleSheet">
            <p>Egenskaperna skrivs i camelCase och värdena utan px.</p>
            <Code label="tsx">{`const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: "#fff",
  },
});

<View style={[styles.card, isActive && styles.active]} />`}</Code>
          </Topic>
          <Topic title="Flexbox">
            <p>Samma egenskaper som på webben, men annan standardriktning.</p>
            <Code label="TypeScript">{`row: {
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  gap: 8,
},
fill: {
  flex: 1, // fyller resten av utrymmet
},`}</Code>
          </Topic>
          <Topic title="Plattformsspecifikt">
            <p>Skugga skrivs olika på iOS och Android.</p>
            <Code label="TypeScript">{`import { Platform } from "react-native";

const shadow = Platform.select({
  ios: { shadowOpacity: 0.15, shadowRadius: 8 },
  android: { elevation: 4 },
});

if (Platform.OS === "ios") {
  // ...
}`}</Code>
          </Topic>
          <Topic title="Responsiv layout">
            <p>
              Hooken uppdateras när skärmen roteras, till skillnad från{" "}
              <InlineCode>Dimensions.get</InlineCode>.
            </p>
            <Code label="tsx">{`import { useWindowDimensions } from "react-native";

function Grid() {
  const { width } = useWindowDimensions();
  const columns = width > 600 ? 3 : 2;
  // ...
}`}</Code>
          </Topic>
          <Topic title="Safe area">
            <p>Håller innehållet borta från notch och hemindikator.</p>
            <Code label="tsx">{`import { SafeAreaView } from "react-native-safe-area-context";

<SafeAreaView style={{ flex: 1 }}>
  <App />
</SafeAreaView>`}</Code>
          </Topic>
          <Topic title="Mörkt läge">
            <p>Följ systemets inställning.</p>
            <Code label="tsx">{`import { useColorScheme } from "react-native";

const scheme = useColorScheme(); // "light" | "dark"
const background = scheme === "dark" ? "#222222" : "#ffffff";`}</Code>
          </Topic>
        </TopicGrid>
      </Section>
    </GamePage>
  );
}
