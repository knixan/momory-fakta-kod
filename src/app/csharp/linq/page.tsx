import { gameMetadata } from "@/components/memory/content";
import CsLinq from "@/components/cs-linq";

export const metadata = gameMetadata("/csharp/linq");

export default function CsLinqPage() {
  return <CsLinq />;
}
