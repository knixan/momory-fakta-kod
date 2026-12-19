import { gameMetadata } from "@/components/memory/content";
import PostgresqlJoinsGame from "@/components/postgresql-joins";

export const metadata = gameMetadata("/postgresql/joins");

export default function PostgresqlJoinsGamePage() {
  return <PostgresqlJoinsGame />;
}
