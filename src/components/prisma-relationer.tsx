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
  { term: "profile Profile?", match: "1–1: användaren har högst en profil" },
  { term: "posts Post[]", match: "1–n: användaren kan ha många inlägg" },
  { term: "@relation(fields: [authorId])", match: "Fältet som håller foreign key" },
  { term: "references: [id]", match: "Fältet i den andra modellen som pekas på" },
  { term: "userId Int @unique", match: "Unik foreign key – gör relationen 1–1" },
  { term: "@@id([studentId, courseId])", match: "Sammansatt primärnyckel i en kopplingstabell" },
  { term: "onDelete: Cascade", match: "Raderar relaterade rader automatiskt" },
  { term: "include: { posts: true }", match: "Hämtar relaterad data i samma query" },
];

export default function PrismaRelationerGame() {
  return (
    <GamePage
      path="/Prisma/relationer"
      subtitle="Matcha relationssyntax i Prisma med vad den betyder."
    >
      <MemoryGame
        pairs={pairs}
        instructions="Klicka på två kort som hör ihop: schemasyntax och beskrivning. Matchade par försvinner."
        termLabel="Schema"
        matchLabel="Betydelse"
        termCode
        completionNote="En relation har alltid två sidor: fältet med foreign key och @relation, och listan eller det valfria fältet på andra sidan."
      />

      <Section title="Snabbfakta">
        <FactGrid>
          <Fact title="1–1" code>Profile? på ena sidan, @unique foreign key på andra.</Fact>
          <Fact title="1–n" code>Post[] på ena sidan, foreign key på andra.</Fact>
          <Fact title="n–m" code>Listor på båda sidor eller en egen kopplingstabell.</Fact>
          <Fact title="fields" code>Fälten i den här modellen som håller nyckeln.</Fact>
          <Fact title="references" code>Fälten i den andra modellen.</Fact>
          <Fact title="onDelete" code>Cascade, SetNull, Restrict eller NoAction.</Fact>
        </FactGrid>
        <Note label="Var hamnar @relation?">
          På den sida som har foreign key-kolumnen. Den andra sidan har bara en
          lista eller ett valfritt fält och finns inte i databasen.
        </Note>
      </Section>

      <Section title="Relationer i djupet">
        <TopicGrid>
          <Topic title="En-till-en">
            <p>
              <InlineCode>@unique</InlineCode> på userId gör att varje användare
              bara kan ha en profil.
            </p>
            <Code label="schema.prisma">{`model User {
  id      Int      @id @default(autoincrement())
  profile Profile?
}

model Profile {
  id     Int    @id @default(autoincrement())
  bio    String
  userId Int    @unique
  user   User   @relation(fields: [userId], references: [id])
}`}</Code>
          </Topic>
          <Topic title="En-till-många">
            <p>Den vanligaste relationen.</p>
            <Code label="schema.prisma">{`model User {
  id    Int    @id @default(autoincrement())
  posts Post[]
}

model Post {
  id       Int  @id @default(autoincrement())
  authorId Int
  author   User @relation(fields: [authorId], references: [id], onDelete: Cascade)
}`}</Code>
          </Topic>
          <Topic title="Många-till-många">
            <p>
              Med en egen kopplingstabell kan du spara extra data, som datum
              för registreringen.
            </p>
            <Code label="schema.prisma">{`model Student {
  id      Int          @id @default(autoincrement())
  courses Enrollment[]
}

model Course {
  id       Int          @id @default(autoincrement())
  students Enrollment[]
}

model Enrollment {
  studentId  Int
  courseId   Int
  enrolledAt DateTime @default(now())
  student    Student  @relation(fields: [studentId], references: [id])
  course     Course   @relation(fields: [courseId], references: [id])

  @@id([studentId, courseId])
}`}</Code>
          </Topic>
          <Topic title="Hämta relationer">
            <p>
              <InlineCode>include</InlineCode> tar med hela relationen,{" "}
              <InlineCode>select</InlineCode> bara de fält du väljer.
            </p>
            <Code label="TypeScript">{`const user = await prisma.user.findUnique({
  where: { id: 1 },
  include: { posts: true, profile: true },
});

const authors = await prisma.user.findMany({
  select: {
    name: true,
    posts: { select: { title: true } },
  },
});`}</Code>
          </Topic>
        </TopicGrid>
      </Section>
    </GamePage>
  );
}
