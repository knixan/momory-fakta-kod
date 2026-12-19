import { gameMetadata } from "@/components/memory/content";
import PrismaQueries from "@/components/prisma-queries";

export const metadata = gameMetadata("/Prisma/queries");

export default function PrismaQueriesPage() {
  return <PrismaQueries />;
}
