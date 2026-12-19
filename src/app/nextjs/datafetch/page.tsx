import { gameMetadata } from "@/components/memory/content";
import NextjsDataFetchGame from "@/components/nextjs-datafetch";

export const metadata = gameMetadata("/nextjs/datafetch");

export default function NextjsDataFetchPage() {
  return <NextjsDataFetchGame />;
}
