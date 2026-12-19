import { gameMetadata } from "@/components/memory/content";
import NodeFsHttpGame from "@/components/node-fs-http";

export const metadata = gameMetadata("/node/fs-http");

export default function NodeFsHttpPage() {
  return <NodeFsHttpGame />;
}
