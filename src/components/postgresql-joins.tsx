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
  { term: "INNER JOIN", match: "Bara rader som har en match i båda tabellerna" },
  { term: "LEFT JOIN", match: "Alla rader från vänster, NULL där höger saknas" },
  { term: "RIGHT JOIN", match: "Alla rader från höger, NULL där vänster saknas" },
  { term: "FULL JOIN", match: "Alla rader från båda, NULL där match saknas" },
  { term: "ON p.author_id = u.id", match: "Villkoret som kopplar ihop raderna" },
  { term: "FROM users u", match: "Alias – ett kort namn på tabellen" },
  { term: "WHERE p.id IS NULL", match: "Efter LEFT JOIN: hittar rader utan match" },
  { term: "CROSS JOIN", match: "Varje rad kombineras med varje rad i den andra tabellen" },
];

export default function PostgresqlJoinsGame() {
  return (
    <GamePage
      path="/postgresql/joins"
      subtitle="Matcha olika JOINs med vilka rader de ger."
    >
      <MemoryGame
        pairs={pairs}
        instructions="Klicka på två kort som hör ihop: SQL och beskrivning. Matchade par försvinner."
        termLabel="SQL"
        matchLabel="Betydelse"
        termCode
        completionNote="INNER JOIN och LEFT JOIN räcker för det mesta. Fråga dig: ska rader utan match vara med eller inte?"
      />

      <Section title="Snabbfakta">
        <FactGrid columns={4}>
          <Fact title="INNER" code>Snittet: bara matchande rader.</Fact>
          <Fact title="LEFT" code>Allt från vänster tabell.</Fact>
          <Fact title="RIGHT" code>Allt från höger tabell.</Fact>
          <Fact title="FULL" code>Allt från båda tabellerna.</Fact>
        </FactGrid>
        <Note label="JOIN = INNER JOIN">
          Skriver du bara <InlineCode>JOIN</InlineCode> blir det en INNER
          JOIN. En RIGHT JOIN kan alltid skrivas om som en LEFT JOIN med
          tabellerna i omvänd ordning, vilket ofta är lättare att läsa.
        </Note>
      </Section>

      <Section title="JOINs i djupet">
        <TopicGrid>
          <Topic title="INNER JOIN">
            <p>Användare som har skrivit minst ett inlägg, med titeln.</p>
            <Code label="SQL">{`SELECT u.name, p.title
FROM users u
INNER JOIN posts p ON p.author_id = u.id
ORDER BY u.name;`}</Code>
          </Topic>
          <Topic title="LEFT JOIN">
            <p>
              Alla användare, även de utan inlägg. Då blir{" "}
              <InlineCode>p.title</InlineCode> NULL.
            </p>
            <Code label="SQL">{`SELECT u.name, p.title
FROM users u
LEFT JOIN posts p ON p.author_id = u.id;`}</Code>
          </Topic>
          <Topic title="Hitta det som saknas">
            <p>
              LEFT JOIN plus <InlineCode>IS NULL</InlineCode> ger raderna som
              inte har någon match.
            </p>
            <Code label="SQL">{`-- användare som aldrig skrivit något
SELECT u.name
FROM users u
LEFT JOIN posts p ON p.author_id = u.id
WHERE p.id IS NULL;`}</Code>
          </Topic>
          <Topic title="JOIN och GROUP BY">
            <p>
              Räkna med <InlineCode>count(p.id)</InlineCode>, inte{" "}
              <InlineCode>count(*)</InlineCode>, så att användare utan inlägg
              får 0.
            </p>
            <Code label="SQL">{`SELECT u.name, count(p.id) AS post_count
FROM users u
LEFT JOIN posts p ON p.author_id = u.id
GROUP BY u.id, u.name
ORDER BY post_count DESC;`}</Code>
          </Topic>
          <Topic title="Flera tabeller">
            <p>
              Många-till-många går via en kopplingstabell med två JOINs.
            </p>
            <Code label="SQL">{`SELECT s.name AS student, c.title AS course
FROM students s
JOIN enrollments e ON e.student_id = s.id
JOIN courses c     ON c.id = e.course_id
WHERE c.title = 'Databaser';`}</Code>
          </Topic>
          <Topic title="Samma sak i en ORM">
            <p>
              Drizzles <InlineCode>innerJoin</InlineCode> blir en JOIN.
              Prismas <InlineCode>include</InlineCode> hämtar samma data,
              ibland med en JOIN och ibland med flera queries.
            </p>
            <Code label="TypeScript">{`// Drizzle
db.select().from(posts).innerJoin(users, eq(posts.authorId, users.id));

// Prisma
prisma.user.findMany({ include: { posts: true } });`}</Code>
          </Topic>
        </TopicGrid>
      </Section>
    </GamePage>
  );
}
