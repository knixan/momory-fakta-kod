import { gameMetadata } from "@/components/memory/content";
import FlutterStateGame from "@/components/flutter-state";

export const metadata = gameMetadata("/flutter/state");

export default function FlutterStateGamePage() {
  return <FlutterStateGame />;
}
