import { gameMetadata } from "@/components/memory/content";
import PostgresqlQueriesGame from "@/components/postgresql-queries";

export const metadata = gameMetadata("/postgresql/queries");

export default function PostgresqlQueriesGamePage() {
  return <PostgresqlQueriesGame />;
}
