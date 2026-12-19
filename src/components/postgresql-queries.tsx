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
  { term: "SELECT name, email FROM users", match: "Hämtar vissa kolumner från en tabell" },
  { term: "WHERE age >= 18", match: "Filtrerar vilka rader som kommer med" },
  { term: "ORDER BY created_at DESC", match: "Sorterar, nyast först" },
  { term: "LIMIT 10 OFFSET 20", match: "Max 10 rader, efter att 20 hoppats över" },
  { term: "INSERT INTO users (...) VALUES (...)", match: "Lägger till en ny rad" },
  { term: "UPDATE users SET name = 'Anna'", match: "Ändrar befintliga rader" },
  { term: "DELETE FROM users WHERE id = 1", match: "Tar bort rader" },
  { term: "RETURNING *", match: "Ger tillbaka raderna som skapades eller ändrades" },
  { term: "GROUP BY city", match: "Samlar rader med samma värde i grupper" },
  { term: "HAVING count(*) > 5", match: "Filtrerar grupper efter GROUP BY" },
];

export default function PostgresqlQueriesGame() {
  return (
    <GamePage
      path="/postgresql/queries"
      subtitle="Matcha SQL-satser med vad de gör."
    >
      <MemoryGame
        pairs={pairs}
        instructions="Klicka på två kort som hör ihop: SQL och beskrivning. Matchade par försvinner."
        termLabel="SQL"
        matchLabel="Betydelse"
        termCode
        completionNote="Glöm aldrig WHERE i UPDATE och DELETE. Utan det ändras eller raderas varje rad i tabellen."
      />

      <Section title="Snabbfakta">
        <FactGrid>
          <Fact title="SELECT" code>Läser data.</Fact>
          <Fact title="INSERT" code>Skapar rader.</Fact>
          <Fact title="UPDATE" code>Ändrar rader.</Fact>
          <Fact title="DELETE" code>Tar bort rader.</Fact>
          <Fact title="Aggregat" code>count, sum, avg, min, max.</Fact>
          <Fact title="Mönster" code>
            {"LIKE 'a%' – och ILIKE som struntar i stora och små bokstäver."}
          </Fact>
        </FactGrid>
        <Note label="Körordning">
          SQL skrivs SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT men
          körs FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT. Därför
          kan WHERE inte använda ett alias från SELECT.
        </Note>
      </Section>

      <Section title="Queries i djupet">
        <TopicGrid>
          <Topic title="Hämta och filtrera">
            <p>
              Strängar skrivs med enkla citattecken. Kombinera villkor med{" "}
              <InlineCode>AND</InlineCode> och <InlineCode>OR</InlineCode>.
            </p>
            <Code label="SQL">{`SELECT id, name, email
FROM users
WHERE age >= 18
  AND city IN ('Malmö', 'Lund')
  AND email ILIKE '%@example.com'
ORDER BY created_at DESC
LIMIT 10;`}</Code>
          </Topic>
          <Topic title="Skapa, ändra och ta bort">
            <p>
              <InlineCode>RETURNING</InlineCode> är PostgreSQL-specifikt och
              sparar en extra query.
            </p>
            <Code label="SQL">{`INSERT INTO users (email, name)
VALUES ('anna@example.com', 'Anna')
RETURNING id;

UPDATE users
SET name = 'Anna Svensson'
WHERE id = 1;

DELETE FROM users
WHERE last_login < now() - interval '2 years';`}</Code>
          </Topic>
          <Topic title="Gruppera">
            <p>
              Varje kolumn i SELECT måste antingen finnas i GROUP BY eller vara
              ett aggregat.
            </p>
            <Code label="SQL">{`SELECT city, count(*) AS users, avg(age) AS avg_age
FROM users
GROUP BY city
HAVING count(*) > 5
ORDER BY users DESC;`}</Code>
          </Topic>
          <Topic title="Upsert">
            <p>Skapa raden, eller uppdatera den om den redan finns.</p>
            <Code label="SQL">{`INSERT INTO users (email, name)
VALUES ('ali@example.com', 'Ali')
ON CONFLICT (email)
DO UPDATE SET name = EXCLUDED.name;`}</Code>
          </Topic>
          <Topic title="Parametrar från kod">
            <p>
              Bygg aldrig SQL genom att klistra ihop strängar med
              användardata. Använd parametrar för att stoppa SQL injection.
            </p>
            <Code label="TypeScript">{`// fel
await sql.query(\`SELECT * FROM users WHERE email = '\${email}'\`);

// rätt
await pool.query("SELECT * FROM users WHERE email = $1", [email]);`}</Code>
          </Topic>
        </TopicGrid>
      </Section>
    </GamePage>
  );
}
