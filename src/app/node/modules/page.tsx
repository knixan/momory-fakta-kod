import { gameMetadata } from "@/components/memory/content";
import NodeModulesGame from "@/components/node-modules";

export const metadata = gameMetadata("/node/modules");

export default function NodeModulesPage() {
  return <NodeModulesGame />;
}
