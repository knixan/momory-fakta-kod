import { gameMetadata } from "@/components/memory/content";
import PrismaRelationer from "@/components/prisma-relationer";

export const metadata = gameMetadata("/Prisma/relationer");

export default function PrismaRelationerPage() {
  return <PrismaRelationer />;
}
