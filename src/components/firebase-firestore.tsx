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
  { term: 'collection(db, "users")', match: "Referens till en samling dokument" },
  { term: 'doc(db, "users", id)', match: "Referens till ett enskilt dokument" },
  { term: "getDocs(q)", match: "Hämtar dokumenten en gång" },
  { term: "onSnapshot(q, callback)", match: "Lyssnar på ändringar i realtid" },
  { term: "addDoc(ref, data)", match: "Skapar ett dokument med automatiskt id" },
  { term: "updateDoc(ref, data)", match: "Ändrar vissa fält i ett befintligt dokument" },
  { term: 'where("published", "==", true)', match: "Filtrerar dokumenten i en query" },
];

export default function FirebaseFirestoreGame() {
  return (
    <GamePage
      path="/firebase/firestore"
      subtitle="Matcha funktioner i Firestore med vad de gör."
    >
      <MemoryGame
        pairs={pairs}
        instructions="Klicka på två kort som hör ihop: funktion och beskrivning. Matchade par försvinner."
        termLabel="Kod"
        matchLabel="Betydelse"
        termCode
        completionNote="Avsluta alltid onSnapshot-lyssnare i useEffects cleanup. Annars fortsätter de lyssna och kosta läsningar."
      />

      <Section title="Snabbfakta">
        <FactGrid>
          <Fact title="Collection">En grupp dokument, till exempel users.</Fact>
          <Fact title="Document">En JSON-lik post med unikt id.</Fact>
          <Fact title="Query">where, orderBy och limit filtrerar data.</Fact>
          <Fact title="Realtid">onSnapshot skickar ändringar direkt.</Fact>
          <Fact title="Offline">Inbyggd cache som synkar när nätet kommer tillbaka.</Fact>
          <Fact title="Subcollections">Samlingar som ligger under ett dokument.</Fact>
        </FactGrid>
        <Note label="Tänk NoSQL">
          Firestore har inga joins. Bygg dokumenten efter hur du läser datan,
          och kopiera hellre lite data än att göra många anrop.
        </Note>
      </Section>

      <Section title="Firestore i djupet">
        <TopicGrid>
          <Topic title="Läsa en collection">
            <p>
              <InlineCode>d.data()</InlineCode> innehåller fälten, men inte id.
            </p>
            <Code label="TypeScript">{`import { collection, getDocs } from "firebase/firestore";

const snap = await getDocs(collection(db, "users"));
const users = snap.docs.map((d) => ({ id: d.id, ...d.data() }));`}</Code>
          </Topic>
          <Topic title="Filtrera med query">
            <p>
              Kombinationer av where och orderBy kan kräva ett index. Firestore
              visar en länk för att skapa det.
            </p>
            <Code label="TypeScript">{`import { collection, limit, orderBy, query, where } from "firebase/firestore";

const q = query(
  collection(db, "posts"),
  where("published", "==", true),
  orderBy("createdAt", "desc"),
  limit(10),
);`}</Code>
          </Topic>
          <Topic title="Realtid">
            <p>Callbacken körs direkt och sedan vid varje ändring.</p>
            <Code label="tsx">{`useEffect(() => {
  const unsubscribe = onSnapshot(q, (snap) => {
    setPosts(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
  });
  return unsubscribe;
}, []);`}</Code>
          </Topic>
          <Topic title="Skriva data">
            <p>
              <InlineCode>setDoc</InlineCode> skriver över hela dokumentet,{" "}
              <InlineCode>updateDoc</InlineCode> ändrar bara angivna fält.
            </p>
            <Code label="TypeScript">{`import { addDoc, doc, serverTimestamp, updateDoc } from "firebase/firestore";

await addDoc(collection(db, "posts"), {
  title: "Hej",
  published: false,
  createdAt: serverTimestamp(),
});

await updateDoc(doc(db, "posts", id), { published: true });`}</Code>
          </Topic>
          <Topic title="Subcollections">
            <p>Sökvägen växlar mellan collection och dokument.</p>
            <Code label="TypeScript">{`// users/{uid}/orders/{orderId}
const orders = collection(db, "users", uid, "orders");
const snap = await getDocs(orders);`}</Code>
          </Topic>
          <Topic title="Offline-cache">
            <p>Data som lästs en gång finns kvar när nätet försvinner.</p>
            <Code label="TypeScript">{`import { initializeFirestore, persistentLocalCache } from "firebase/firestore";

const db = initializeFirestore(app, {
  localCache: persistentLocalCache(),
});`}</Code>
          </Topic>
        </TopicGrid>
      </Section>
    </GamePage>
  );
}
