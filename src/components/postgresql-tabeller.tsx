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
  { term: "PRIMARY KEY", match: "Unikt id för varje rad – får aldrig vara NULL" },
  { term: "GENERATED ALWAYS AS IDENTITY", match: "Heltal som databasen räknar upp automatiskt" },
  { term: "REFERENCES users(id)", match: "Foreign key – värdet måste finnas i users" },
  { term: "NOT NULL", match: "Kolumnen måste ha ett värde" },
  { term: "UNIQUE", match: "Inga två rader får ha samma värde" },
  { term: "DEFAULT now()", match: "Värdet som används om inget anges" },
  { term: "CHECK (price >= 0)", match: "Egen regel som varje rad måste uppfylla" },
  { term: "CREATE INDEX", match: "Gör sökningar på en kolumn snabbare" },
  { term: "timestamptz", match: "Datum och tid med tidszon" },
  { term: "jsonb", match: "JSON som lagras binärt och går att söka i" },
];

export default function PostgresqlTabellerGame() {
  return (
    <GamePage
      path="/postgresql/tabeller"
      subtitle="Matcha nyckelord för tabeller och constraints i PostgreSQL med vad de gör."
    >
      <MemoryGame
        pairs={pairs}
        instructions="Klicka på två kort som hör ihop: SQL och beskrivning. Matchade par försvinner."
        termLabel="SQL"
        matchLabel="Betydelse"
        termCode
        completionNote="Constraints är regler som databasen själv vaktar. De stoppar felaktig data även om det finns en bugg i appen."
      />

      <Section title="Snabbfakta">
        <FactGrid>
          <Fact title="text" code>Text av valfri längd. Oftast bättre än varchar(n).</Fact>
          <Fact title="integer / bigint" code>Heltal. bigint för id i stora tabeller.</Fact>
          <Fact title="numeric(10, 2)" code>Exakta decimaltal, till exempel pengar.</Fact>
          <Fact title="boolean" code>true, false eller NULL.</Fact>
          <Fact title="timestamptz" code>Tidpunkt med tidszon. Välj den före timestamp.</Fact>
          <Fact title="uuid" code>Globalt unikt id, gen_random_uuid().</Fact>
        </FactGrid>
        <Note label="NULL betyder okänt">
          NULL är inte noll eller tom text. Jämför med{" "}
          <InlineCode>IS NULL</InlineCode>, eftersom{" "}
          <InlineCode>= NULL</InlineCode> aldrig blir sant.
        </Note>
      </Section>

      <Section title="Tabeller i djupet">
        <TopicGrid>
          <Topic title="Skapa en tabell">
            <p>
              Identity-kolumner är det moderna sättet att få automatiska id:n i
              PostgreSQL, i stället för serial.
            </p>
            <Code label="SQL">{`CREATE TABLE users (
  id         bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email      text NOT NULL UNIQUE,
  name       text,
  created_at timestamptz NOT NULL DEFAULT now()
);`}</Code>
          </Topic>
          <Topic title="Foreign keys">
            <p>
              <InlineCode>ON DELETE CASCADE</InlineCode> tar bort inläggen när
              användaren tas bort.
            </p>
            <Code label="SQL">{`CREATE TABLE posts (
  id        bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  author_id bigint NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title     text NOT NULL,
  status    text NOT NULL DEFAULT 'draft'
            CHECK (status IN ('draft', 'published'))
);`}</Code>
          </Topic>
          <Topic title="Index">
            <p>
              PostgreSQL indexerar inte foreign keys automatiskt. Lägg till ett
              index på kolumner du ofta söker eller joinar på.
            </p>
            <Code label="SQL">{`CREATE INDEX posts_author_id_idx ON posts (author_id);

CREATE UNIQUE INDEX users_email_lower_idx
  ON users (lower(email));`}</Code>
          </Topic>
          <Topic title="Ändra en tabell">
            <p>
              <InlineCode>ALTER TABLE</InlineCode> lägger till, byter namn på
              och tar bort kolumner. Det är vad migrationer gör.
            </p>
            <Code label="SQL">{`ALTER TABLE users ADD COLUMN bio text;
ALTER TABLE users RENAME COLUMN name TO full_name;
ALTER TABLE users ALTER COLUMN bio SET DEFAULT '';
ALTER TABLE users DROP COLUMN bio;`}</Code>
          </Topic>
          <Topic title="jsonb">
            <p>
              För data utan fast form. <InlineCode>-&gt;&gt;</InlineCode>{" "}
              hämtar ett fält som text.
            </p>
            <Code label="SQL">{`ALTER TABLE users ADD COLUMN settings jsonb NOT NULL DEFAULT '{}';

SELECT settings ->> 'theme' AS theme
FROM users
WHERE settings @> '{"newsletter": true}';`}</Code>
          </Topic>
        </TopicGrid>
      </Section>
    </GamePage>
  );
}
