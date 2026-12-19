import { gameMetadata } from "@/components/memory/content";
import DrizzleSchemaGame from "@/components/drizzle-schema";

export const metadata = gameMetadata("/drizzle/schema");

export default function DrizzleSchemaPage() {
  return <DrizzleSchemaGame />;
}
