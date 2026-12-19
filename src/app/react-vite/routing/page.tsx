import { gameMetadata } from "@/components/memory/content";
import ReactViteRoutingGame from "@/components/react-vite-routing";

export const metadata = gameMetadata("/react-vite/routing");

export default function ReactViteRoutingPage() {
  return <ReactViteRoutingGame />;
}
