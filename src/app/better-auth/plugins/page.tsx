import { gameMetadata } from "@/components/memory/content";
import BetterAuthPlugins from "@/components/better-auth-plugins";

export const metadata = gameMetadata("/better-auth/plugins");

export default function BetterAuthPluginsPage() {
  return <BetterAuthPlugins />;
}
