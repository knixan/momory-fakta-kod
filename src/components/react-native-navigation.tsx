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
  { term: "createNativeStackNavigator()", match: "Skärmar som läggs ovanpå varandra, med tillbaka" },
  { term: "createBottomTabNavigator()", match: "Flikmeny längst ned i appen" },
  { term: "createDrawerNavigator()", match: "Sidomeny som glider in från kanten" },
  { term: 'navigation.navigate("Profile")', match: "Går till en annan skärm" },
  { term: "navigation.goBack()", match: "Går tillbaka till föregående skärm" },
  { term: "route.params", match: "Data som skickades med till skärmen" },
  { term: "useNavigation()", match: "Hook för att navigera från vilken komponent som helst" },
  { term: "linking", match: "Öppnar rätt skärm från en länk (deep linking)" },
];

export default function ReactNativeNavigationGame() {
  return (
    <GamePage
      path="/react-native/navigation"
      subtitle="Matcha delar av React Navigation med vad de gör."
    >
      <MemoryGame
        pairs={pairs}
        instructions="Klicka på två kort som hör ihop: kod och beskrivning. Matchade par försvinner."
        termLabel="Kod"
        matchLabel="Betydelse"
        termCode
        completionNote="Ett vanligt upplägg är en tab-navigator i botten där varje flik har en egen stack med skärmar."
      />

      <Section title="Snabbfakta">
        <FactGrid>
          <Fact title="Stack">Skärmar staplas och får en tillbaka-knapp.</Fact>
          <Fact title="Tabs">Flikmeny, oftast längst ned.</Fact>
          <Fact title="Drawer">Sidomeny som glider in.</Fact>
          <Fact title="Params">Skicka data mellan skärmar.</Fact>
          <Fact title="useNavigation">Navigera utan navigation-prop.</Fact>
          <Fact title="Expo Router">Filbaserad routing byggd på React Navigation.</Fact>
        </FactGrid>
        <Note label="Tips">
          Typa dina route params med TypeScript. Då får du fel direkt om du
          skickar fel data till en skärm.
        </Note>
      </Section>

      <Section title="Navigation i djupet">
        <TopicGrid>
          <Topic title="Stack">
            <p>Den första skärmen i listan visas först.</p>
            <Code label="tsx">{`import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Profile" component={ProfileScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}`}</Code>
          </Topic>
          <Topic title="Tabs">
            <p>Varje flik är en egen skärm eller en egen stack.</p>
            <Code label="tsx">{`import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

const Tab = createBottomTabNavigator();

<Tab.Navigator>
  <Tab.Screen name="Feed" component={FeedStack} />
  <Tab.Screen name="Settings" component={SettingsScreen} />
</Tab.Navigator>`}</Code>
          </Topic>
          <Topic title="Typade params">
            <p>
              <InlineCode>undefined</InlineCode> betyder att skärmen inte tar
              några params.
            </p>
            <Code label="TypeScript">{`type RootStackParamList = {
  Home: undefined;
  Profile: { userId: number };
};

type Props = NativeStackScreenProps<RootStackParamList, "Profile">;

function ProfileScreen({ route }: Props) {
  const { userId } = route.params;
  // ...
}

navigation.navigate("Profile", { userId: 42 });`}</Code>
          </Topic>
          <Topic title="useNavigation">
            <p>För komponenter som inte själva är en skärm.</p>
            <Code label="tsx">{`import { useNavigation } from "@react-navigation/native";

function BackButton() {
  const navigation = useNavigation();
  return <Button title="Tillbaka" onPress={() => navigation.goBack()} />;
}`}</Code>
          </Topic>
          <Topic title="Deep linking">
            <p>Länken myapp://user/42 öppnar Profile med userId 42.</p>
            <Code label="TypeScript">{`const linking = {
  prefixes: ["myapp://"],
  config: {
    screens: {
      Profile: "user/:userId",
    },
  },
};

<NavigationContainer linking={linking}>...</NavigationContainer>`}</Code>
          </Topic>
        </TopicGrid>
      </Section>
    </GamePage>
  );
}
