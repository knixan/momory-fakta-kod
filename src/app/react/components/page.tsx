import { gameMetadata } from "@/components/memory/content";
import ReactComponentsGame from "@/components/react-components";

export const metadata = gameMetadata("/react/components");

export default function ReactComponentsPage() {
  return <ReactComponentsGame />;
}
