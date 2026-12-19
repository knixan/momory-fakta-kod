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
  { term: "<View>", match: "Grundläggande behållare, som div på webben" },
  { term: "<Text>", match: "Enda komponenten som kan visa text" },
  { term: "<FlatList>", match: "Lång lista som bara renderar raderna som syns" },
  { term: "<ScrollView>", match: "Scrollbar behållare som renderar allt direkt" },
  { term: "<Pressable>", match: "Hanterar tryck och ger pressed-läge för feedback" },
  { term: "<Image>", match: "Visar en bild – kräver width och height för nätverksbilder" },
  { term: "<TextInput>", match: "Textfält där användaren kan skriva" },
  { term: "<SectionList>", match: "Lista uppdelad i grupper med rubriker" },
];

export default function ReactNativeComponentsGame() {
  return (
    <GamePage
      path="/react-native/components"
      subtitle="Matcha React Natives kärnkomponenter med vad de gör."
    >
      <MemoryGame
        pairs={pairs}
        instructions="Klicka på två kort som hör ihop: komponent och beskrivning. Matchade par försvinner."
        termLabel="Komponent"
        matchLabel="Betydelse"
        termCode
        completionNote="All text i React Native måste ligga i en <Text>. Text direkt i en <View> ger ett fel."
      />

      <Section title="Snabbfakta">
        <FactGrid>
          <Fact title="View" code>Flexbox-layout som standard.</Fact>
          <Fact title="Text" code>All text måste ligga här.</Fact>
          <Fact title="ScrollView" code>För få, kända element.</Fact>
          <Fact title="FlatList" code>Virtualiserad lista för bra prestanda.</Fact>
          <Fact title="Pressable" code>Modern tryckhantering.</Fact>
          <Fact title="Image" code>Lokala bilder med require, andra med uri.</Fact>
        </FactGrid>
        <Note label="FlatList i stället för map">
          En ScrollView med <InlineCode>.map()</InlineCode> renderar alla rader
          på en gång och blir långsam. FlatList renderar bara det som syns.
        </Note>
      </Section>

      <Section title="Komponenter i djupet">
        <TopicGrid>
          <Topic title="View och Text">
            <p>Text kan nästlas för att blanda stilar i samma rad.</p>
            <Code label="tsx">{`import { StyleSheet, Text, View } from "react-native";

function Card() {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>
        Hej <Text style={{ fontWeight: "bold" }}>Elin</Text>!
      </Text>
    </View>
  );
}`}</Code>
          </Topic>
          <Topic title="FlatList">
            <p>
              <InlineCode>keyExtractor</InlineCode> ger varje rad en unik
              nyckel.
            </p>
            <Code label="tsx">{`<FlatList
  data={users}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => <Text>{item.name}</Text>}
  ItemSeparatorComponent={Divider}
/>`}</Code>
          </Topic>
          <Topic title="Pressable">
            <p>
              <InlineCode>style</InlineCode> kan vara en funktion som får
              pressed-läget.
            </p>
            <Code label="tsx">{`<Pressable
  onPress={() => setLiked(!liked)}
  style={({ pressed }) => [
    styles.button,
    pressed && { opacity: 0.6 },
  ]}
>
  <Text>Gilla</Text>
</Pressable>`}</Code>
          </Topic>
          <Topic title="Image">
            <p>Nätverksbilder vet inte sin storlek i förväg.</p>
            <Code label="tsx">{`<Image source={require("./logo.png")} />

<Image
  source={{ uri: "https://example.com/avatar.png" }}
  style={{ width: 64, height: 64, borderRadius: 32 }}
/>`}</Code>
          </Topic>
          <Topic title="TextInput">
            <p>Fungerar som ett kontrollerat fält i React.</p>
            <Code label="tsx">{`const [email, setEmail] = useState("");

<TextInput
  value={email}
  onChangeText={setEmail}
  placeholder="E-post"
  keyboardType="email-address"
  autoCapitalize="none"
/>`}</Code>
          </Topic>
          <Topic title="Vilken lista?">
            <List>
              <li>
                <Term>ScrollView:</Term> få element, till exempel ett formulär.
              </li>
              <li>
                <Term>FlatList:</Term> långa eller dynamiska listor.
              </li>
              <li>
                <Term>SectionList:</Term> listor med rubriker och grupper.
              </li>
            </List>
          </Topic>
        </TopicGrid>
      </Section>
    </GamePage>
  );
}
