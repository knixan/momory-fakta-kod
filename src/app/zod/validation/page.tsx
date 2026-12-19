import { gameMetadata } from "@/components/memory/content";
import ZodValidationGame from "@/components/zod-validation";

export const metadata = gameMetadata("/zod/validation");

export default function ZodValidationPage() {
  return <ZodValidationGame />;
}
