import { gameMetadata } from "@/components/memory/content";
import ReactViteSetupGame from "@/components/react-vite-setup";

export const metadata = gameMetadata("/react-vite/setup");

export default function ReactViteSetupPage() {
  return <ReactViteSetupGame />;
}
