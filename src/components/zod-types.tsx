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
  { term: "z.infer<typeof schema>", match: "Härleder en TypeScript-typ från schemat" },
  { term: ".optional()", match: "Fältet får saknas (undefined)" },
  { term: ".nullable()", match: "Fältet får vara null" },
  { term: '.default("user")', match: "Värdet som används om fältet saknas" },
  { term: ".transform(fn)", match: "Gör om värdet efter att det validerats" },
  { term: "z.union([a, b])", match: "Värdet ska matcha ett av flera scheman" },
  { term: ".partial()", match: "Gör alla fält i ett objekt valfria" },
  { term: ".extend({ ... })", match: "Nytt objektschema med fler fält" },
];

export default function ZodTypesGame() {
  return (
    <GamePage
      path="/zod/types"
      subtitle="Matcha metoder för typer och omvandling i Zod med vad de gör."
    >
      <MemoryGame
        pairs={pairs}
        instructions="Klicka på två kort som hör ihop: kod och beskrivning. Matchade par försvinner."
        termLabel="Kod"
        matchLabel="Betydelse"
        termCode
        completionNote="z.infer ger dig TypeScript-typen gratis. Du slipper skriva och underhålla ett separat interface."
      />

      <Section title="Snabbfakta">
        <FactGrid>
          <Fact title="z.infer" code>TypeScript-typen från schemat.</Fact>
          <Fact title="optional" code>Fältet kan saknas.</Fact>
          <Fact title="nullable" code>Fältet kan vara null.</Fact>
          <Fact title="transform" code>Ändrar värdet efter validering.</Fact>
          <Fact title="union" code>Matchar ett av flera scheman.</Fact>
          <Fact title="default" code>Fyller i ett värde som saknas.</Fact>
        </FactGrid>
        <Note label="optional eller nullable?">
          De betyder olika saker. Använd <InlineCode>.nullish()</InlineCode>{" "}
          om fältet både får saknas och vara null.
        </Note>
      </Section>

      <Section title="Typer i djupet">
        <TopicGrid>
          <Topic title="Härled typer">
            <p>Ett schema, en sanning. Typ och validering hålls i synk.</p>
            <Code label="TypeScript">{`const User = z.object({
  name: z.string(),
  age: z.number(),
});

type User = z.infer<typeof User>;
// { name: string; age: number }`}</Code>
          </Topic>
          <Topic title="Tomma värden">
            <p>Styr exakt vilka tomma värden som är tillåtna.</p>
            <Code label="TypeScript">{`z.string().optional(); // string | undefined
z.string().nullable(); // string | null
z.string().nullish();  // string | null | undefined`}</Code>
          </Topic>
          <Topic title="Default och transform">
            <p>
              Med transform kan typen ut skilja sig från typen in. Då ger{" "}
              <InlineCode>z.input</InlineCode> och{" "}
              <InlineCode>z.output</InlineCode> respektive typ.
            </p>
            <Code label="TypeScript">{`const Settings = z.object({
  role: z.enum(["admin", "user"]).default("user"),
  joined: z.string().transform((s) => new Date(s)),
});

Settings.parse({ joined: "2026-01-15" });
// { role: "user", joined: Date }`}</Code>
          </Topic>
          <Topic title="Unioner">
            <p>
              När alla alternativ har ett gemensamt fält är{" "}
              <InlineCode>discriminatedUnion</InlineCode> snabbare och ger
              tydligare fel.
            </p>
            <Code label="TypeScript">{`const Id = z.union([z.string(), z.number()]);

const Result = z.discriminatedUnion("ok", [
  z.object({ ok: z.literal(true), data: z.string() }),
  z.object({ ok: z.literal(false), error: z.string() }),
]);`}</Code>
          </Topic>
          <Topic title="Återanvänd scheman">
            <p>Bygg nya scheman från befintliga utan att upprepa fält.</p>
            <Code label="TypeScript">{`const UpdateUser = User.partial();   // alla fält valfria
const Admin = User.extend({ isAdmin: z.boolean() });
const PublicUser = User.pick({ name: true });
const NoAge = User.omit({ age: true });`}</Code>
          </Topic>
        </TopicGrid>
      </Section>
    </GamePage>
  );
}
