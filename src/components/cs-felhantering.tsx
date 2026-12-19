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
  { term: "try", match: "Omsluter kod som kan kasta ett undantag" },
  { term: "catch", match: "Fångar och hanterar ett undantag" },
  {
    term: "finally",
    match: "Körs alltid – oavsett om ett undantag kastades eller inte",
  },
  { term: "throw", match: "Kastar ett undantag och avbryter metoden" },
  { term: "Exception", match: "Basklassen för alla undantag i .NET" },
  {
    term: "ArgumentNullException",
    match: "Kastas när ett argument är null fast det inte får vara det",
  },
  {
    term: "NullReferenceException",
    match: "Kastas när du använder en referens som är null",
  },
  {
    term: "IndexOutOfRangeException",
    match: "Kastas när ett index ligger utanför arrayens gränser",
  },
  {
    term: "InvalidOperationException",
    match: "Kastas när åtgärden inte är tillåten i objektets nuvarande läge",
  },
  {
    term: "catch (...) when (...)",
    match: "Exception filter – fångar bara om villkoret är sant",
  },
];

export default function CsFelhanteringGame() {
  return (
    <GamePage
      path="/csharp/felhantering"
      subtitle="Matcha nyckelord och vanliga undantag med vad de betyder."
    >
      <MemoryGame
        pairs={pairs}
        instructions="Klicka på två kort som hör ihop: nyckelord eller undantag och förklaring. Matchade par försvinner."
        termLabel="Kod"
        matchLabel="Betydelse"
        termCode
        completionNote="Fånga specifika undantag före generella, och använd undantag för oväntade situationer – inte för vanlig flödeskontroll."
      />

      <Section title="Snabbfakta">
        <FactGrid columns={4}>
          <Fact title="Grundstruktur">try, catch, finally och throw.</Fact>
          <Fact title="Vanliga undantag">
            NullReference, ArgumentNull och IndexOutOfRange.
          </Fact>
          <Fact title="Bra praxis">
            Fånga specifika undantag, logga felet och kasta vidare vid behov.
          </Fact>
          <Fact title="Undvik">
            Tomma catch-block och att fånga Exception utan anledning.
          </Fact>
        </FactGrid>
        <Note label="throw eller throw ex?">
          Skriv <InlineCode>throw;</InlineCode> för att kasta vidare ett
          fångat undantag. <InlineCode>throw ex;</InlineCode> nollställer
          stack trace och gör felet svårare att hitta.
        </Note>
      </Section>

      <Section title="Felhantering i djupet">
        <TopicGrid>
          <Topic title="try, catch och finally">
            <p>
              Catch-block prövas uppifrån och ned, så lägg det mest specifika
              först. Finally används för att städa upp.
            </p>
            <Code label="C#">{`try
{
    var text = File.ReadAllText(path);
}
catch (FileNotFoundException ex)
{
    logger.LogWarning(ex, "Filen saknas");
}
catch (IOException ex)
{
    logger.LogError(ex, "Kunde inte läsa filen");
}
finally
{
    Console.WriteLine("Klart");
}`}</Code>
          </Topic>
          <Topic title="Exception filters">
            <p>
              <InlineCode>when</InlineCode> låter dig fånga ett undantag bara
              när ett villkor stämmer.
            </p>
            <Code label="C#">{`try
{
    await client.GetAsync(url);
}
catch (HttpRequestException ex)
    when (ex.StatusCode == HttpStatusCode.NotFound)
{
    return null;
}`}</Code>
          </Topic>
          <Topic title="Validera argument">
            <p>
              Moderna .NET har hjälpmetoder som kastar rätt undantag med rätt
              parameternamn.
            </p>
            <Code label="C#">{`public void Register(string email, int age)
{
    ArgumentNullException.ThrowIfNull(email);
    ArgumentOutOfRangeException.ThrowIfNegative(age);

    // ...
}`}</Code>
          </Topic>
          <Topic title="Egna undantag">
            <p>
              Ärv från <InlineCode>Exception</InlineCode> när ett fel betyder
              något särskilt i din domän.
            </p>
            <Code label="C#">{`public class InsufficientFundsException(decimal missing)
    : Exception($"Saknas {missing} kr")
{
    public decimal Missing { get; } = missing;
}

throw new InsufficientFundsException(250m);`}</Code>
          </Topic>
        </TopicGrid>
      </Section>
    </GamePage>
  );
}
