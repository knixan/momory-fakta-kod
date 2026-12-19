import { gameMetadata } from "@/components/memory/content";
import CsAsync from "@/components/cs-async";

export const metadata = gameMetadata("/csharp/async");

export default function CsAsyncPage() {
  return <CsAsync />;
}
