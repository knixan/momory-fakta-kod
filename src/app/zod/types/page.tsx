import { gameMetadata } from "@/components/memory/content";
import ZodTypesGame from "@/components/zod-types";

export const metadata = gameMetadata("/zod/types");

export default function ZodTypesPage() {
  return <ZodTypesGame />;
}
