import { gameMetadata } from "@/components/memory/content";
import TsDatatyper from "@/components/ts-datatyper";

export const metadata = gameMetadata("/ts/datatyper");

export default function TsDatatyperPage() {
  return <TsDatatyper />;
}
