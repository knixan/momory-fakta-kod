import { gameMetadata } from "@/components/memory/content";
import NextjsLifecycleGame from "@/components/nextjs-lifecycle";

export const metadata = gameMetadata("/nextjs/lifecycle");

export default function NextjsLifecyclePage() {
  return <NextjsLifecycleGame />;
}
