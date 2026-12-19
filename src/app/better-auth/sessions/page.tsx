import { gameMetadata } from "@/components/memory/content";
import BetterAuthSessions from "@/components/better-auth-sessions";

export const metadata = gameMetadata("/better-auth/sessions");

export default function BetterAuthSessionsPage() {
  return <BetterAuthSessions />;
}
