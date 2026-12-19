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
  { term: "create({ data })", match: "Skapar en ny rad" },
  { term: "findMany()", match: "Hämtar flera rader" },
  { term: "findUnique({ where: { id } })", match: "Hämtar en rad via id eller ett @unique-fält" },
  { term: "update({ where, data })", match: "Ändrar en befintlig rad" },
  { term: "delete({ where })", match: "Tar bort en rad" },
  { term: "upsert()", match: "Uppdaterar om raden finns, annars skapas den" },
  { term: "{ gte: 18 }", match: "Filter: större än eller lika med" },
  { term: "$transaction([...])", match: "Kör flera queries som en helhet – allt eller inget" },
];

export default function PrismaQueriesGame() {
  return (
    <GamePage
      path="/Prisma/queries"
      subtitle="Matcha metoder i Prisma Client med vad de gör."
    >
      <MemoryGame
        pairs={pairs}
        instructions="Klicka på två kort som hör ihop: metod och beskrivning. Matchade par försvinner."
        termLabel="Kod"
        matchLabel="Betydelse"
        termCode
        completionNote="Alla metoder anropas på en modell, till exempel prisma.user.findMany(). Typerna kommer från ditt schema."
      />

      <Section title="Snabbfakta">
        <FactGrid>
          <Fact title="Create" code>create och createMany.</Fact>
          <Fact title="Read" code>findUnique, findFirst och findMany.</Fact>
          <Fact title="Update" code>update, updateMany och upsert.</Fact>
          <Fact title="Delete" code>delete och deleteMany.</Fact>
          <Fact title="Filter" code>equals, contains, in, gt, gte, lt, lte.</Fact>
          <Fact title="Sortera" code>orderBy, take och skip för sidor.</Fact>
        </FactGrid>
        <Note label="Prisma 7">
          Klienten importeras från din output-mapp, till exempel{" "}
          <InlineCode>generated/prisma/client</InlineCode>, och skapas med en
          driver adapter. Själva queries ser ut som förut.
        </Note>
      </Section>

      <Section title="Queries i djupet">
        <TopicGrid>
          <Topic title="Skapa">
            <p>Returnerar den nya raden med id.</p>
            <Code label="TypeScript">{`const user = await prisma.user.create({
  data: {
    email: "anna@example.com",
    name: "Anna",
  },
});`}</Code>
          </Topic>
          <Topic title="Hämta">
            <p>
              <InlineCode>findUnique</InlineCode> ger{" "}
              <InlineCode>null</InlineCode> om raden inte finns.
            </p>
            <Code label="TypeScript">{`const users = await prisma.user.findMany();

const anna = await prisma.user.findUnique({
  where: { email: "anna@example.com" },
});`}</Code>
          </Topic>
          <Topic title="Filtrera och sortera">
            <p>Villkoren skrivs som objekt.</p>
            <Code label="TypeScript">{`const page = await prisma.user.findMany({
  where: {
    email: { contains: "@example.com" },
    age: { gte: 18 },
  },
  orderBy: { createdAt: "desc" },
  take: 10,
  skip: 20,
});`}</Code>
          </Topic>
          <Topic title="Uppdatera och upsert">
            <p>Både update och upsert behöver ett unikt where.</p>
            <Code label="TypeScript">{`await prisma.user.update({
  where: { id: 1 },
  data: { name: "Anna Svensson" },
});

await prisma.user.upsert({
  where: { email: "ali@example.com" },
  update: { name: "Ali" },
  create: { email: "ali@example.com", name: "Ali" },
});`}</Code>
          </Topic>
          <Topic title="Ta bort">
            <p>deleteMany utan where tömmer hela tabellen.</p>
            <Code label="TypeScript">{`await prisma.user.delete({ where: { id: 1 } });

await prisma.user.deleteMany({
  where: { email: { contains: "test" } },
});`}</Code>
          </Topic>
          <Topic title="Transaktioner">
            <p>Om en query misslyckas rullas alla tillbaka.</p>
            <Code label="TypeScript">{`await prisma.$transaction([
  prisma.account.update({
    where: { id: from },
    data: { balance: { decrement: 100 } },
  }),
  prisma.account.update({
    where: { id: to },
    data: { balance: { increment: 100 } },
  }),
]);`}</Code>
          </Topic>
        </TopicGrid>
      </Section>
    </GamePage>
  );
}
