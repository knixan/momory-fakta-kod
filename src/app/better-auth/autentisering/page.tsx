import { gameMetadata } from "@/components/memory/content";
import BetterAuthAutentisering from "@/components/better-auth-autentisering";

export const metadata = gameMetadata("/better-auth/autentisering");

export default function BetterAuthAutentiseringPage() {
  return <BetterAuthAutentisering />;
}
