import { gameMetadata } from "@/components/memory/content";
import TsInbyggdaObjektGame from "@/components/ts-inbyggda-objekt";

export const metadata = gameMetadata("/ts/inbyggda-objekt");

export default function TsInbyggdaObjektPage() {
  return <TsInbyggdaObjektGame />;
}
