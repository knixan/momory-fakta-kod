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
  { term: 'ref(storage, "images/a.jpg")', match: "Referens till en fil eller mapp i Storage" },
  { term: "uploadBytes(ref, file)", match: "Laddar upp en fil till Cloud Storage" },
  { term: "uploadBytesResumable(ref, file)", match: "Uppladdning som visar framsteg och kan pausas" },
  { term: "getDownloadURL(ref)", match: "Hämtar en länk till den uppladdade filen" },
  { term: "firebase deploy --only hosting", match: "Publicerar bara frontend till Hosting" },
  { term: "firebase.json", match: "Konfiguration för hosting, rewrites och headers" },
  { term: "request.resource.size", match: "Storleken på filen som laddas upp, i Storage Rules" },
];

export default function FirebaseHostingStorageGame() {
  return (
    <GamePage
      path="/firebase/hosting-storage"
      subtitle="Matcha funktioner och kommandon för Storage och Hosting med vad de gör."
    >
      <MemoryGame
        pairs={pairs}
        instructions="Klicka på två kort som hör ihop: kod och beskrivning. Matchade par försvinner."
        termLabel="Kod"
        matchLabel="Betydelse"
        termCode
        completionNote="Skriv Storage Security Rules innan appen går live. Annars kan vem som helst ladda upp filer på din bekostnad."
      />

      <Section title="Snabbfakta">
        <FactGrid>
          <Fact title="Upload" code>uploadBytes eller uploadBytesResumable.</Fact>
          <Fact title="Download URL" code>En länk som kan visas i en img-tagg.</Fact>
          <Fact title="ref" code>Sökvägsbaserad referens till fil eller mapp.</Fact>
          <Fact title="Hosting">Global CDN för statiska sidor och SPA:er.</Fact>
          <Fact title="App Hosting">För appar med serverrendering, som Next.js.</Fact>
          <Fact title="Storage Rules">Styr vem som får läsa och skriva filer.</Fact>
        </FactGrid>
        <Note label="Tips">
          <InlineCode>firebase deploy --only hosting</InlineCode> går snabbare
          när du bara har ändrat frontend, i stället för att deploya allt.
        </Note>
      </Section>

      <Section title="Storage och Hosting i djupet">
        <TopicGrid>
          <Topic title="Ladda upp en fil">
            <p>Skapa en referens till sökvägen och ladda upp filen dit.</p>
            <Code label="TypeScript">{`import { getStorage, ref, uploadBytes } from "firebase/storage";

const storage = getStorage(app);
const fileRef = ref(storage, \`images/\${uid}/\${file.name}\`);

await uploadBytes(fileRef, file);`}</Code>
          </Topic>
          <Topic title="Visa filen">
            <p>Länken kan sparas i Firestore och visas i appen.</p>
            <Code label="TypeScript">{`import { getDownloadURL } from "firebase/storage";

const url = await getDownloadURL(fileRef);
// <img src={url} alt="" />`}</Code>
          </Topic>
          <Topic title="Uppladdning med framsteg">
            <p>För stora filer där användaren behöver se hur det går.</p>
            <Code label="TypeScript">{`import { uploadBytesResumable } from "firebase/storage";

const task = uploadBytesResumable(fileRef, file);

task.on("state_changed", (snap) => {
  setProgress((snap.bytesTransferred / snap.totalBytes) * 100);
});`}</Code>
          </Topic>
          <Topic title="Storage Rules">
            <p>Bara ägaren får skriva, och filen får vara högst 5 MB.</p>
            <Code label="storage.rules">{`rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /images/{uid}/{file} {
      allow read: if true;
      allow write: if request.auth.uid == uid
        && request.resource.size < 5 * 1024 * 1024;
    }
  }
}`}</Code>
          </Topic>
          <Topic title="firebase.json för en SPA">
            <p>
              Rewriten skickar alla adresser till index.html så att klientens
              router tar över.
            </p>
            <Code label="firebase.json">{`{
  "hosting": {
    "public": "dist",
    "rewrites": [
      { "source": "**", "destination": "/index.html" }
    ]
  }
}`}</Code>
          </Topic>
          <Topic title="Deploy">
            <p>Bygg först och publicera sedan mappen som anges i public.</p>
            <Code label="terminal">{`npm run build
firebase deploy --only hosting`}</Code>
          </Topic>
        </TopicGrid>
      </Section>
    </GamePage>
  );
}
