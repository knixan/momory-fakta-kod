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
  { term: "createUserWithEmailAndPassword", match: "Skapar ett nytt konto med e-post och lösenord" },
  { term: "signInWithEmailAndPassword", match: "Loggar in med e-post och lösenord" },
  { term: "signInWithPopup", match: "Loggar in via Google, GitHub m.fl. i en popup" },
  { term: "onAuthStateChanged", match: "Lyssnar på när användaren loggar in eller ut" },
  { term: "signOut(auth)", match: "Loggar ut den inloggade användaren" },
  { term: "auth.currentUser", match: "Inloggad användare just nu, eller null" },
  { term: "getIdToken()", match: "Hämtar en JWT som bevisar vem användaren är" },
  { term: "request.auth", match: "Den inloggade användaren i Security Rules" },
];

export default function FirebaseAuthGame() {
  return (
    <GamePage
      path="/firebase/auth"
      subtitle="Matcha funktioner i Firebase Authentication med vad de gör."
    >
      <MemoryGame
        pairs={pairs}
        instructions="Klicka på två kort som hör ihop: funktion och beskrivning. Matchade par försvinner."
        termLabel="Kod"
        matchLabel="Betydelse"
        termCode
        completionNote="Lyssna på onAuthStateChanged i stället för att läsa currentUser en gång när sidan laddas. Den är null tills Firebase har kollat sessionen."
      />

      <Section title="Snabbfakta">
        <FactGrid>
          <Fact title="E-post och lösenord">createUser- och signIn-metoderna.</Fact>
          <Fact title="OAuth">Google, GitHub, Apple, Microsoft och fler.</Fact>
          <Fact title="ID-token">En JWT som verifierar användaren mot servern.</Fact>
          <Fact title="Auth state">onAuthStateChanged håller UI:t i synk.</Fact>
          <Fact title="Security Rules">request.auth styr åtkomst till data och filer.</Fact>
          <Fact title="Custom claims">Roller som admin, satta på servern.</Fact>
        </FactGrid>
        <Note label="Tips">
          Visa inte skyddat innehåll förrän{" "}
          <InlineCode>onAuthStateChanged</InlineCode> har svarat en gång. Annars
          blinkar gränssnittet mellan utloggad och inloggad.
        </Note>
      </Section>

      <Section title="Authentication i djupet">
        <TopicGrid>
          <Topic title="E-post och lösenord">
            <p>
              Alla funktioner tar <InlineCode>auth</InlineCode> som första
              argument.
            </p>
            <Code label="TypeScript">{`import {
  createUserWithEmailAndPassword,
  getAuth,
  signInWithEmailAndPassword,
} from "firebase/auth";

const auth = getAuth(app);

await createUserWithEmailAndPassword(auth, email, password);
await signInWithEmailAndPassword(auth, email, password);`}</Code>
          </Topic>
          <Topic title="Inloggning med Google">
            <p>Skapa en provider och öppna en popup.</p>
            <Code label="TypeScript">{`import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";

const provider = new GoogleAuthProvider();
const result = await signInWithPopup(auth, provider);
const user = result.user;`}</Code>
          </Topic>
          <Topic title="Lyssna på inloggning">
            <p>
              Funktionen returnerar en avregistrering som ska köras när
              komponenten försvinner.
            </p>
            <Code label="tsx">{`useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, (user) => {
    setUser(user);
    setLoading(false);
  });
  return unsubscribe;
}, []);`}</Code>
          </Topic>
          <Topic title="Security Rules">
            <p>Varje användare får bara läsa och skriva sitt eget dokument.</p>
            <Code label="firestore.rules">{`rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid} {
      allow read, write: if request.auth != null
        && request.auth.uid == uid;
    }
  }
}`}</Code>
          </Topic>
          <Topic title="Roller med custom claims">
            <p>
              Sätts med Admin SDK på servern och läses från token på klienten.
            </p>
            <Code label="TypeScript">{`// server
import { getAuth } from "firebase-admin/auth";
await getAuth().setCustomUserClaims(uid, { admin: true });

// klient
const token = await user.getIdTokenResult();
if (token.claims.admin) {
  showAdminPanel();
}`}</Code>
          </Topic>
          <Topic title="Logga ut">
            <p>
              onAuthStateChanged anropas igen med <InlineCode>null</InlineCode>.
            </p>
            <Code label="TypeScript">{`import { signOut } from "firebase/auth";

await signOut(auth);`}</Code>
          </Topic>
        </TopicGrid>
      </Section>
    </GamePage>
  );
}
