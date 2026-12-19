import { gameMetadata } from "@/components/memory/content";
import ReactStateGame from "@/components/react-state";

export const metadata = gameMetadata("/react/state");

export default function ReactStatePage() {
  return <ReactStateGame />;
}
