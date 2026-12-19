import { gameMetadata } from "@/components/memory/content";
import TsAvanceradeTyperGame from "@/components/ts-avancerade-typer";

export const metadata = gameMetadata("/ts/avancerade-typer");

export default function TsAvanceradeTyperPage() {
  return <TsAvanceradeTyperGame />;
}
