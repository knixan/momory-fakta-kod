import { gameMetadata } from "@/components/memory/content";
import DrizzleMigrationsGame from "@/components/drizzle-migrations";

export const metadata = gameMetadata("/drizzle/migrations");

export default function DrizzleMigrationsPage() {
  return <DrizzleMigrationsGame />;
}
