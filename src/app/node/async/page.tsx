import { gameMetadata } from "@/components/memory/content";
import NodeAsyncGame from "@/components/node-async";

export const metadata = gameMetadata("/node/async");

export default function NodeAsyncPage() {
  return <NodeAsyncGame />;
}
