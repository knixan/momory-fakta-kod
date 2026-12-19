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
  { term: "z.string()", match: "Schema som kräver en sträng" },
  { term: "z.number()", match: "Schema som kräver ett tal" },
  { term: "z.boolean()", match: "Schema som kräver true eller false" },
  { term: "z.object({ ... })", match: "Schema för ett objekt med namngivna fält" },
  { term: "z.array(z.string())", match: "Schema för en lista med strängar" },
  { term: 'z.enum(["admin", "user"])', match: "Bara ett av de uppräknade värdena är tillåtet" },
  { term: 'z.literal("draft")', match: "Exakt det här värdet och inget annat" },
  { term: "z.email()", match: "Sträng som måste vara en giltig e-postadress" },
];

export default function ZodBasicsGame() {
  return (
    <GamePage
      path="/zod/basics"
      subtitle="Matcha Zods grundscheman med vad de godkänner. Exemplen följer Zod 4."
    >
      <MemoryGame
        pairs={pairs}
        instructions="Klicka på två kort som hör ihop: schema och beskrivning. Matchade par försvinner."
        termLabel="Schema"
        matchLabel="Godkänner"
        termCode
        completionNote="Zod-scheman är byggstenar. Kombinera objekt, listor och unioner för att beskriva vilken datastruktur som helst."
      />

      <Section title="Snabbfakta">
        <FactGrid>
          <Fact title="Primitiver">string, number, boolean, date.</Fact>
          <Fact title="Object">Beskriver formen på ett objekt.</Fact>
          <Fact title="Array">z.array() för en lista av ett schema.</Fact>
          <Fact title="Enum">En begränsad mängd tillåtna värden.</Fact>
          <Fact title="Kombinerbart">Scheman kan nästlas i varandra.</Fact>
          <Fact title="Runtime">Valideringen sker när koden körs.</Fact>
        </FactGrid>
        <Note label="Varför Zod?">
          TypeScript-typer försvinner när koden körs. Zod ger samma säkerhet i
          runtime, till exempel när data kommer från ett API eller ett
          formulär.
        </Note>
      </Section>

      <Section title="Scheman i djupet">
        <TopicGrid>
          <Topic title="Primitiva scheman">
            <p>Grundbyggstenarna för validering.</p>
            <Code label="TypeScript">{`import { z } from "zod";

const name = z.string();
const age = z.number();
const active = z.boolean();
const born = z.date();`}</Code>
          </Topic>
          <Topic title="Objekt">
            <p>
              Okända fält tas bort som standard. Använd{" "}
              <InlineCode>z.strictObject</InlineCode> för att i stället ge fel.
            </p>
            <Code label="TypeScript">{`const User = z.object({
  name: z.string(),
  age: z.number(),
  email: z.email(),
});`}</Code>
          </Topic>
          <Topic title="Listor, enum och literal">
            <p>Varje element i listan valideras mot samma schema.</p>
            <Code label="TypeScript">{`const Tags = z.array(z.string());
const Users = z.array(User);

const Role = z.enum(["admin", "user", "guest"]);
const Draft = z.literal("draft");`}</Code>
          </Topic>
          <Topic title="Nästlade scheman">
            <p>Bygg stora strukturer av små, återanvändbara delar.</p>
            <Code label="TypeScript">{`const Address = z.object({
  city: z.string(),
  zip: z.string(),
});

const Customer = z.object({
  name: z.string(),
  address: Address,
});`}</Code>
          </Topic>
          <Topic title="När behövs runtime-validering?">
            <List>
              <li>
                <Term>API-svar:</Term> extern data kan se annorlunda ut än du
                tror.
              </li>
              <li>
                <Term>Formulär:</Term> användarens inmatning måste alltid
                kontrolleras.
              </li>
              <li>
                <Term>Miljövariabler:</Term> säkerställ att de finns och har
                rätt format.
              </li>
            </List>
          </Topic>
        </TopicGrid>
      </Section>
    </GamePage>
  );
}
