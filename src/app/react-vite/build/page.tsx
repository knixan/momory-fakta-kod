import { gameMetadata } from "@/components/memory/content";
import ReactViteBuildGame from "@/components/react-vite-build";

export const metadata = gameMetadata("/react-vite/build");

export default function ReactViteBuildPage() {
  return <ReactViteBuildGame />;
}
