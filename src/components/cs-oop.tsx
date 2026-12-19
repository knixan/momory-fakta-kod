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
  { term: "class", match: "Mall för objekt med egenskaper och metoder" },
  { term: "interface", match: "Kontrakt som säger vad en klass måste implementera" },
  { term: "abstract", match: "Klass som inte kan instansieras – bara ärvas från" },
  { term: "virtual", match: "Metod som får skrivas om i en ärvande klass" },
  { term: "override", match: "Skriver om en virtual- eller abstract-metod" },
  { term: "sealed", match: "Hindrar att klassen ärvs vidare" },
  { term: "public", match: "Synlig för all kod" },
  { term: "private", match: "Synlig bara inuti klassen" },
  { term: "static", match: "Tillhör klassen själv, inte ett enskilt objekt" },
  { term: "konstruktor", match: "Körs när ett objekt skapas med new" },
];

export default function CsOopGame() {
  return (
    <GamePage
      path="/csharp/oop"
      subtitle="Matcha nyckelord för objektorientering med vad de betyder."
    >
      <MemoryGame
        pairs={pairs}
        instructions="Klicka på två kort som hör ihop: nyckelord och beskrivning. Matchade par försvinner."
        termLabel="Nyckelord"
        matchLabel="Betydelse"
        termCode
        completionNote="En klass är ritningen, ett objekt är huset. Arv, inkapsling och interfaces hjälper dig dela upp koden i delar som är lätta att förstå."
      />

      <Section title="De fyra pelarna">
        <FactGrid columns={4}>
          <Fact title="Inkapsling">
            Dölj intern data med private och visa bara det som behövs.
          </Fact>
          <Fact title="Arv">
            En klass ärver kod från en annan med : Basklass.
          </Fact>
          <Fact title="Polymorfism">
            Samma metod, olika beteende med virtual och override.
          </Fact>
          <Fact title="Abstraktion">
            Visa vad, dölj hur, med abstract och interface.
          </Fact>
        </FactGrid>
        <Note label="Abstract class eller interface?">
          En klass kan bara ärva från en basklass men implementera många
          interfaces. Välj interface för en förmåga (till exempel{" "}
          <InlineCode>IComparable</InlineCode>) och abstract class när
          klasserna delar kod.
        </Note>
      </Section>

      <Section title="OOP i djupet">
        <TopicGrid>
          <Topic title="Klass, egenskaper och konstruktor">
            <p>
              Properties med <InlineCode>get</InlineCode> och{" "}
              <InlineCode>set</InlineCode> styr hur data läses och skrivs.
            </p>
            <Code label="C#">{`public class Person
{
    public string Name { get; }
    public int Age { get; private set; }

    public Person(string name, int age)
    {
        Name = name;
        Age = age;
    }

    public void HaveBirthday() => Age++;
}

var anna = new Person("Anna", 25);`}</Code>
          </Topic>
          <Topic title="Arv och override">
            <p>
              <InlineCode>base</InlineCode> anropar basklassens konstruktor
              eller metod.
            </p>
            <Code label="C#">{`public class Animal(string name)
{
    public string Name { get; } = name;
    public virtual string Speak() => "...";
}

public class Dog(string name) : Animal(name)
{
    public override string Speak() => "Voff";
}

Animal pet = new Dog("Rex");
pet.Speak(); // "Voff"`}</Code>
          </Topic>
          <Topic title="Interface">
            <p>
              Interfaces namnges med I först. Klassen lovar att ha alla
              medlemmar.
            </p>
            <Code label="C#">{`public interface IShape
{
    double Area();
}

public class Circle(double r) : IShape
{
    public double Area() => Math.PI * r * r;
}`}</Code>
          </Topic>
          <Topic title="Abstract och static">
            <p>
              En abstract metod saknar kropp och måste skrivas om. Static
              medlemmar anropas via klassnamnet.
            </p>
            <Code label="C#">{`public abstract class Shape
{
    public abstract double Area();
}

public static class Units
{
    public static double CmToM(double cm) => cm / 100;
}

Units.CmToM(150); // 1.5`}</Code>
          </Topic>
        </TopicGrid>
      </Section>
    </GamePage>
  );
}
