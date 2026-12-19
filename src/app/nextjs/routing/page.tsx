import { gameMetadata } from "@/components/memory/content";
import NextjsRoutingGame from "@/components/nextjs-routing";

export const metadata = gameMetadata("/nextjs/routing");

export default function NextjsRoutingPage() {
  return <NextjsRoutingGame />;
}
