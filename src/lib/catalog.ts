/*
  En enda källa för alla språk, inriktningar och spel. Startsidan,
  språksidorna och spelsidornas brödsmulor/"nästa spel" läser härifrån,
  så ett nytt spel behöver bara läggas till på ett ställe.
*/

export interface Game {
  href: string;
  title: string;
  description: string;
}

export interface Track {
  id: string;
  /** Mappen under src/app, t.ex. "ts" eller "Prisma". */
  slug: string;
  name: string;
  /** Kort beskrivning som visas på startsidan. */
  summary: string;
  /** Längre ingress på språksidan. */
  intro: string;
  group: GroupId;
  games: Game[];
}

export type GroupId = "sprak" | "frontend" | "backend" | "data";

export const groups: { id: GroupId; name: string }[] = [
  { id: "sprak", name: "Språk" },
  { id: "frontend", name: "Frontend" },
  { id: "backend", name: "Backend & auth" },
  { id: "data", name: "Data & validering" },
];

export const tracks: Track[] = [
  {
    id: "typescript",
    slug: "ts",
    name: "TypeScript",
    summary: "Typer, syntax och tecken från grunden till avancerat.",
    intro:
      "Börja med syntax och datatyper, fortsätt med generics och utility types och avsluta med avancerade typer.",
    group: "sprak",
    games: [
      {
        href: "/ts/huvuddelar",
        title: "Huvuddelar",
        description: "Översikt: syntax, typer, funktioner, klasser och moduler.",
      },
      {
        href: "/ts/syntax-grund",
        title: "Grundläggande syntax",
        description: "Variabler, funktioner, objekt, klasser och enums.",
      },
      {
        href: "/ts/datatyper",
        title: "Datatyper",
        description: "string, number, boolean, arrayer, tuples och fler.",
      },
      {
        href: "/ts/tecken",
        title: "Tecken och symboler",
        description: "Vad ?, !, |, &, => och andra tecken betyder.",
      },
      {
        href: "/ts/inbyggda-objekt",
        title: "Inbyggda objekt",
        description: "Math, String, Array, Date, Set, Map, JSON och fler.",
      },
      {
        href: "/ts/generics",
        title: "Generics",
        description: "Generiska funktioner, klasser och constraints.",
      },
      {
        href: "/ts/utility-types",
        title: "Utility Types",
        description: "Partial, Pick, Omit, Record och fler.",
      },
      {
        href: "/ts/type-narrowing",
        title: "Type Narrowing & Guards",
        description: "typeof, instanceof, in och egna type guards.",
      },
      {
        href: "/ts/avancerade-typer",
        title: "Avancerade typer",
        description: "keyof, conditional types, mapped types och satisfies.",
      },
    ],
  },
  {
    id: "csharp",
    slug: "csharp",
    name: "C# / .NET",
    summary: "Typer, OOP, LINQ och async.",
    intro:
      "Från datatyper och grundsyntax till objektorientering, LINQ, felhantering och asynkron kod. Exemplen följer modern C# på .NET 10, den aktuella LTS-versionen.",
    group: "sprak",
    games: [
      {
        href: "/csharp/datatyper",
        title: "Datatyper",
        description: "int, string, bool, double och fler C#-typer.",
      },
      {
        href: "/csharp/syntax-grund",
        title: "Grundsyntax",
        description: "Matcha syntaxkoncept med kodexempel i C#.",
      },
      {
        href: "/csharp/oop",
        title: "OOP",
        description: "class, interface, abstract, override och mer.",
      },
      {
        href: "/csharp/collections",
        title: "Collections",
        description: "List, Dictionary, HashSet, Queue, Stack och mer.",
      },
      {
        href: "/csharp/linq",
        title: "LINQ",
        description: "Where, Select, GroupBy och fler LINQ-metoder.",
      },
      {
        href: "/csharp/felhantering",
        title: "Felhantering",
        description: "try, catch, finally, throw och vanliga undantag.",
      },
      {
        href: "/csharp/async",
        title: "Async/Await",
        description: "async, await, Task, CancellationToken och mer.",
      },
    ],
  },
  {
    id: "react",
    slug: "react",
    name: "React",
    summary: "Komponenter, JSX, hooks och state.",
    intro:
      "Grunderna i React: hur JSX fungerar, hur komponenter tar emot props och hur hooks och state hänger ihop.",
    group: "frontend",
    games: [
      {
        href: "/react/jsx",
        title: "JSX",
        description: "JSX-syntax och specialtecken.",
      },
      {
        href: "/react/components",
        title: "Components",
        description: "Komponenter, props och children.",
      },
      {
        href: "/react/hooks",
        title: "Hooks",
        description: "useState, useEffect, useContext och mer.",
      },
      {
        href: "/react/state",
        title: "State Management",
        description: "Lokal, lyftad och global state.",
      },
    ],
  },
  {
    id: "nextjs",
    slug: "nextjs",
    name: "Next.js",
    summary: "App Router, datahämtning och server components.",
    intro:
      "Hur filsystemet blir routes, när data hämtas på servern eller klienten och skillnaden mellan server och client components.",
    group: "frontend",
    games: [
      {
        href: "/nextjs/routing",
        title: "Routing",
        description: "Filsystem, layouts och dynamiska segment.",
      },
      {
        href: "/nextjs/datafetch",
        title: "Data Fetching",
        description: "Hämta data med rätt strategi (SSR, SSG, klient).",
      },
      {
        href: "/nextjs/lifecycle",
        title: "Lifecycle",
        description: "Server och client components och hooks.",
      },
    ],
  },
  {
    id: "react-vite",
    slug: "react-vite",
    name: "React + Vite",
    summary: "Dev-server, klientroutning och bygg.",
    intro:
      "Sätt upp ett React-projekt med Vite, lägg till routing med React Router och bygg för produktion.",
    group: "frontend",
    games: [
      {
        href: "/react-vite/setup",
        title: "Setup",
        description: "Dev-server, HMR och vite.config.ts.",
      },
      {
        href: "/react-vite/routing",
        title: "React Router",
        description: "Klientroutning med react-router-dom.",
      },
      {
        href: "/react-vite/build",
        title: "Build & Env",
        description: "Produktionsbygge, code splitting och env-variabler.",
      },
    ],
  },
  {
    id: "react-native",
    slug: "react-native",
    name: "React Native",
    summary: "Mobilkomponenter, navigation och styling.",
    intro:
      "Bygg mobilappar med React: kärnkomponenterna, navigation mellan skärmar och styling med StyleSheet och Flexbox.",
    group: "frontend",
    games: [
      {
        href: "/react-native/components",
        title: "Komponenter",
        description: "View, Text, FlatList och Pressable.",
      },
      {
        href: "/react-native/navigation",
        title: "Navigation",
        description: "Stack, tabs och navigation mellan skärmar.",
      },
      {
        href: "/react-native/styling",
        title: "Styling",
        description: "StyleSheet, Flexbox och Platform-API:er.",
      },
    ],
  },
  {
    id: "flutter",
    slug: "flutter",
    name: "Flutter",
    summary: "Dart, widgets, layout och state.",
    intro:
      "Bygg appar för mobil, webb och desktop från en kodbas: grunderna i Dart, hur allt är widgets, hur layout fungerar och hur state uppdaterar gränssnittet.",
    group: "frontend",
    games: [
      {
        href: "/flutter/dart",
        title: "Dart-grunder",
        description: "var, final, const, null safety och funktioner.",
      },
      {
        href: "/flutter/widgets",
        title: "Widgets",
        description: "StatelessWidget, StatefulWidget och build().",
      },
      {
        href: "/flutter/layout",
        title: "Layout",
        description: "Row, Column, Expanded, Padding och Stack.",
      },
      {
        href: "/flutter/state",
        title: "State & navigation",
        description: "setState, async, FutureBuilder och Navigator.",
      },
    ],
  },
  {
    id: "node",
    slug: "node",
    name: "Node.js",
    summary: "Moduler, event loop, filer och http.",
    intro:
      "JavaScript på servern: modulsystemen, hur event loopen kör asynkron kod och hur du läser filer och startar en server.",
    group: "backend",
    games: [
      {
        href: "/node/modules",
        title: "Moduler",
        description: "CommonJS och ES Modules, require och import.",
      },
      {
        href: "/node/async",
        title: "Event Loop & Async",
        description: "Event loop, promises och async/await.",
      },
      {
        href: "/node/fs-http",
        title: "fs & http",
        description: "Läsa och skriva filer och bygga en enkel server.",
      },
    ],
  },
  {
    id: "better-auth",
    slug: "better-auth",
    name: "Better Auth",
    summary: "Inloggning, sessioner och plugins.",
    intro:
      "Autentisering i TypeScript: grundbegreppen, inloggningsmetoder, sessionshantering och plugins som 2FA och passkeys.",
    group: "backend",
    games: [
      {
        href: "/better-auth/grundkoncept",
        title: "Grundkoncept",
        description: "Grundläggande begrepp i Better Auth.",
      },
      {
        href: "/better-auth/autentisering",
        title: "Autentisering",
        description: "Inloggningsmetoder och deras funktioner.",
      },
      {
        href: "/better-auth/sessions",
        title: "Sessions",
        description: "Sessionshantering och säkerhet.",
      },
      {
        href: "/better-auth/plugins",
        title: "Plugins",
        description: "2FA, passkey, magic link och fler.",
      },
    ],
  },
  {
    id: "firebase",
    slug: "firebase",
    name: "Firebase",
    summary: "Auth, Firestore, Storage och Hosting.",
    intro:
      "Googles backend-plattform: logga in användare, spara data i Firestore och publicera filer och appar.",
    group: "backend",
    games: [
      {
        href: "/firebase/auth",
        title: "Authentication",
        description: "Logga in, lyssna på auth-status och logga ut.",
      },
      {
        href: "/firebase/firestore",
        title: "Firestore",
        description: "Collections, queries och realtidslyssnare.",
      },
      {
        href: "/firebase/hosting-storage",
        title: "Storage & Hosting",
        description: "Ladda upp filer och publicera din app.",
      },
    ],
  },
  {
    id: "postgresql",
    slug: "postgresql",
    name: "PostgreSQL",
    summary: "SQL-queries, JOINs och tabeller.",
    intro:
      "Grunden under Prisma och Drizzle: hämta och ändra data med SQL, koppla ihop tabeller med JOIN och bygg tabeller med nycklar och regler.",
    group: "data",
    games: [
      {
        href: "/postgresql/tabeller",
        title: "Tabeller & constraints",
        description: "CREATE TABLE, datatyper, nycklar och index.",
      },
      {
        href: "/postgresql/queries",
        title: "Queries",
        description: "SELECT, WHERE, INSERT, UPDATE, DELETE och GROUP BY.",
      },
      {
        href: "/postgresql/joins",
        title: "JOINs",
        description: "INNER, LEFT, RIGHT och FULL JOIN.",
      },
    ],
  },
  {
    id: "prisma",
    slug: "Prisma",
    name: "Prisma 7",
    summary: "Schema, relationer och queries.",
    intro:
      "ORM för TypeScript: beskriv databasen i ett schema, koppla ihop modeller med relationer och läs och skriv data med Prisma Client.",
    group: "data",
    games: [
      {
        href: "/Prisma/schema",
        title: "Schema",
        description: "Generator, driver adapters och prisma.config.ts.",
      },
      {
        href: "/Prisma/relationer",
        title: "Relationer",
        description: "1-1, 1-n och n-m mellan modeller.",
      },
      {
        href: "/Prisma/queries",
        title: "Queries",
        description: "CRUD-operationer med Prisma Client.",
      },
    ],
  },
  {
    id: "drizzle",
    slug: "drizzle",
    name: "Drizzle",
    summary: "SQL-nära schema, queries och migrations.",
    intro:
      "En lätt ORM där schemat är TypeScript: definiera tabeller, skriv queries och hantera migrations med drizzle-kit.",
    group: "data",
    games: [
      {
        href: "/drizzle/schema",
        title: "Schema",
        description: "pgTable, kolumner, foreign keys och relations.",
      },
      {
        href: "/drizzle/queries",
        title: "Queries",
        description: "select, insert, update, delete och relational API.",
      },
      {
        href: "/drizzle/migrations",
        title: "Migrations",
        description: "generate, migrate, push och Drizzle Studio.",
      },
    ],
  },
  {
    id: "zod",
    slug: "zod",
    name: "Zod",
    summary: "Scheman, validering och typer.",
    intro:
      "Validera data i runtime och få TypeScript-typer på köpet: primitiver, objekt, parse och safeParse, refine och transform.",
    group: "data",
    games: [
      {
        href: "/zod/basics",
        title: "Schema Basics",
        description: "Primitiver, objekt, arrayer och enum.",
      },
      {
        href: "/zod/validation",
        title: "Validation",
        description: "parse, safeParse, refine och egna felmeddelanden.",
      },
      {
        href: "/zod/types",
        title: "Types & Transform",
        description: "z.infer, optional, transform och union.",
      },
    ],
  },
];

export const totalGames = tracks.reduce((sum, t) => sum + t.games.length, 0);

export function getTrack(id: string): Track {
  const track = tracks.find((t) => t.id === id);
  if (!track) throw new Error(`Okänt språk: ${id}`);
  return track;
}

export function trackHref(track: Track): string {
  return `/${track.slug}`;
}

/** Hitta spelet, dess språk och grannarna i samma inriktning. */
export function findGame(href: string) {
  for (const track of tracks) {
    const index = track.games.findIndex((g) => g.href === href);
    if (index !== -1) {
      return {
        track,
        game: track.games[index],
        index,
        prev: track.games[index - 1],
        next: track.games[index + 1],
      };
    }
  }
  throw new Error(`Okänt spel: ${href}`);
}
