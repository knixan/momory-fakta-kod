import { gameMetadata } from "@/components/memory/content";
import DrizzleQueriesGame from "@/components/drizzle-queries";

export const metadata = gameMetadata("/drizzle/queries");

export default function DrizzleQueriesPage() {
  return <DrizzleQueriesGame />;
}
