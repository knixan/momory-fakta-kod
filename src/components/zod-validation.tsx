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
  { term: "schema.parse(data)", match: "Validerar och kastar ZodError om datan är fel" },
  { term: "schema.safeParse(data)", match: "Validerar och returnerar { success, data } eller { success, error }" },
  { term: ".refine(fn, { error })", match: "Egen valideringsregel med eget felmeddelande" },
  { term: ".min(3).max(20)", match: "Gränser för längd på strängar eller storlek på tal" },
  { term: "z.url()", match: "Sträng som måste vara en giltig URL" },
  { term: ".regex(/^\\d{5}$/)", match: "Strängen måste matcha ett reguljärt uttryck" },
  { term: "error.issues", match: "Lista med varje fel: path och meddelande" },
  { term: "schema.parseAsync(data)", match: "Validering när schemat har asynkrona regler" },
];

export default function ZodValidationGame() {
  return (
    <GamePage
      path="/zod/validation"
      subtitle="Matcha valideringsmetoder i Zod med vad de gör. Exemplen följer Zod 4."
    >
      <MemoryGame
        pairs={pairs}
        instructions="Klicka på två kort som hör ihop: kod och beskrivning. Matchade par försvinner."
        termLabel="Kod"
        matchLabel="Betydelse"
        termCode
        completionNote="Använd safeParse när du inte vill skriva try/catch, till exempel i en API-route där ett fel ska ge svar 400."
      />

      <Section title="Snabbfakta">
        <FactGrid>
          <Fact title="parse" code>Kastar ZodError vid ogiltig data.</Fact>
          <Fact title="safeParse" code>Returnerar ett resultatobjekt.</Fact>
          <Fact title="refine" code>Egna regler utöver de inbyggda.</Fact>
          <Fact title="min / max" code>Längd på strängar och listor, storlek på tal.</Fact>
          <Fact title="Format" code>z.email(), z.url(), z.uuid()</Fact>
          <Fact title="issues" code>Detaljerad lista över vad som gick fel.</Fact>
        </FactGrid>
        <Note label="Tips">
          Skriv egna felmeddelanden med <InlineCode>error</InlineCode>. Zods
          standardtexter är på engelska och ofta för tekniska för användare.
        </Note>
      </Section>

      <Section title="Validering i djupet">
        <TopicGrid>
          <Topic title="parse kastar vid fel">
            <p>Passar när du redan har try/catch runt koden.</p>
            <Code label="TypeScript">{`try {
  const user = User.parse(input);
} catch (err) {
  if (err instanceof z.ZodError) {
    console.log(err.issues);
  }
}`}</Code>
          </Topic>
          <Topic title="safeParse ger ett resultat">
            <p>
              Kontrollera <InlineCode>success</InlineCode>. TypeScript vet då
              om du har <InlineCode>data</InlineCode> eller{" "}
              <InlineCode>error</InlineCode>.
            </p>
            <Code label="TypeScript">{`const result = User.safeParse(body);

if (!result.success) {
  return Response.json(result.error.issues, { status: 400 });
}

const user = result.data;`}</Code>
          </Topic>
          <Topic title="Egen regel med refine">
            <p>
              <InlineCode>path</InlineCode> talar om vilket fält felet hör
              till.
            </p>
            <Code label="TypeScript">{`const Signup = z
  .object({
    password: z.string().min(8),
    confirm: z.string(),
  })
  .refine((d) => d.password === d.confirm, {
    error: "Lösenorden matchar inte",
    path: ["confirm"],
  });`}</Code>
          </Topic>
          <Topic title="Gränser och format">
            <p>Vanliga regler direkt på fälten.</p>
            <Code label="TypeScript">{`const Profile = z.object({
  username: z.string().min(3).max(20),
  age: z.number().int().min(18, { error: "Minst 18 år" }),
  bio: z.string().max(280).optional(),
  website: z.url(),
  zip: z.string().regex(/^\\d{5}$/),
});`}</Code>
          </Topic>
          <Topic title="Läsa felen">
            <p>Varje issue har en path och ett meddelande.</p>
            <Code label="TypeScript">{`result.error.issues.forEach((issue) => {
  console.log(issue.path.join("."), issue.message);
});

// eller som träd per fält:
const tree = z.treeifyError(result.error);`}</Code>
          </Topic>
        </TopicGrid>
      </Section>
    </GamePage>
  );
}
