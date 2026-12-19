import { gameMetadata } from "@/components/memory/content";
import TsTecken from "@/components/ts-tecken";

export const metadata = gameMetadata("/ts/tecken");

export default function TsTeckenPage() {
  return <TsTecken />;
}
