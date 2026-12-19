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
  { term: "createBrowserRouter([...])", match: "Definierar alla routes och använder webbläsarens historik" },
  { term: "<RouterProvider router={router}>", match: "Kopplar routern till appen" },
  { term: '<Link to="/about">', match: "Navigerar utan att ladda om sidan" },
  { term: "<NavLink>", match: "Länk som vet om den är aktiv" },
  { term: "<Outlet />", match: "Platsen i en layout där barn-routen visas" },
  { term: "useParams()", match: "Läser dynamiska segment som :id" },
  { term: "useNavigate()", match: "Navigerar från kod, t.ex. efter inloggning" },
  { term: "useSearchParams()", match: "Läser och ändrar ?sok=... i URL:en" },
];

export default function ReactViteRoutingGame() {
  return (
    <GamePage
      path="/react-vite/routing"
      subtitle="Matcha delar av React Router med vad de gör."
    >
      <MemoryGame
        pairs={pairs}
        instructions="Klicka på två kort som hör ihop: kod och beskrivning. Matchade par försvinner."
        termLabel="Kod"
        matchLabel="Betydelse"
        termCode
        completionNote="Vite har ingen inbyggd router som Next.js. React Router sköter navigeringen helt i webbläsaren."
      />

      <Section title="Snabbfakta">
        <FactGrid>
          <Fact title="createBrowserRouter" code>Alla routes i en lista.</Fact>
          <Fact title="Link" code>Klientnavigering utan omladdning.</Fact>
          <Fact title="Outlet" code>Barn-routen i en layout.</Fact>
          <Fact title="useParams" code>Dynamiska segment som :id.</Fact>
          <Fact title="useNavigate" code>Navigering från kod.</Fact>
          <Fact title="react-router" code>Paketet i v7. react-router-dom finns kvar för äldre kod.</Fact>
        </FactGrid>
        <Note label="Glöm inte servern">
          Hostingen måste skicka index.html för alla adresser. Annars ger en
          omladdning på till exempel <InlineCode>/users/3</InlineCode> ett
          404-fel.
        </Note>
      </Section>

      <Section title="Routing i djupet">
        <TopicGrid>
          <Topic title="Definiera routes">
            <p>Varje objekt kopplar en path till en komponent.</p>
            <Code label="main.tsx">{`import { createBrowserRouter, RouterProvider } from "react-router";

const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/about", element: <About /> },
  { path: "/users/:id", element: <User /> },
  { path: "*", element: <NotFound /> },
]);

createRoot(root).render(<RouterProvider router={router} />);`}</Code>
          </Topic>
          <Topic title="Layouts med Outlet">
            <p>
              <InlineCode>index: true</InlineCode> visas på förälderns egen
              adress.
            </p>
            <Code label="TypeScript">{`{
  path: "/",
  element: <Layout />,
  children: [
    { index: true, element: <Home /> },
    { path: "settings", element: <Settings /> },
  ],
}

function Layout() {
  return (
    <>
      <Nav />
      <Outlet />
    </>
  );
}`}</Code>
          </Topic>
          <Topic title="Länkar">
            <p>
              <InlineCode>NavLink</InlineCode> får{" "}
              <InlineCode>isActive</InlineCode> för att markera aktuell sida.
            </p>
            <Code label="tsx">{`import { Link, NavLink } from "react-router";

<Link to="/about">Om oss</Link>

<NavLink
  to="/"
  className={({ isActive }) => (isActive ? "active" : "")}
>
  Hem
</NavLink>`}</Code>
          </Topic>
          <Topic title="Läsa URL:en">
            <p>Både segment och query-strängen är strängar.</p>
            <Code label="tsx">{`function User() {
  const { id } = useParams();
  const [params, setParams] = useSearchParams();
  const tab = params.get("tab") ?? "info";

  return <h1>Användare {id}, flik {tab}</h1>;
}`}</Code>
          </Topic>
          <Topic title="Navigera från kod">
            <p>
              <InlineCode>replace</InlineCode> gör att tillbaka-knappen inte
              går till inloggningen igen.
            </p>
            <Code label="tsx">{`const navigate = useNavigate();

async function onSubmit() {
  await login();
  navigate("/dashboard", { replace: true });
}`}</Code>
          </Topic>
        </TopicGrid>
      </Section>
    </GamePage>
  );
}
