import { gameMetadata } from "@/components/memory/content";
import TsTypeNarrowingGame from "@/components/ts-type-narrowing";

export const metadata = gameMetadata("/ts/type-narrowing");

export default function TsTypeNarrowingPage() {
  return <TsTypeNarrowingGame />;
}
