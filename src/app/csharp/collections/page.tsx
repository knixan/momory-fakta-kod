import { gameMetadata } from "@/components/memory/content";
import CsCollections from "@/components/cs-collections";

export const metadata = gameMetadata("/csharp/collections");

export default function CsCollectionsPage() {
  return <CsCollections />;
}
