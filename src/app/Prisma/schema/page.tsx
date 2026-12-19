import { gameMetadata } from "@/components/memory/content";
import PrismaSchema from "@/components/prisma-schema";

export const metadata = gameMetadata("/Prisma/schema");

export default function PrismaSchemaPage() {
  return <PrismaSchema />;
}
