import { gameMetadata } from "@/components/memory/content";
import ZodBasicsGame from "@/components/zod-basics";

export const metadata = gameMetadata("/zod/basics");

export default function ZodBasicsPage() {
  return <ZodBasicsGame />;
}
