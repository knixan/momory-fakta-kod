import { gameMetadata } from "@/components/memory/content";
import PostgresqlTabellerGame from "@/components/postgresql-tabeller";

export const metadata = gameMetadata("/postgresql/tabeller");

export default function PostgresqlTabellerGamePage() {
  return <PostgresqlTabellerGame />;
}
