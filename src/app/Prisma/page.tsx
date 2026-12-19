import { TrackPage, trackMetadata } from "@/components/site/track-page";

export const metadata = trackMetadata("prisma");

export default function PrismaTrackPage() {
  return <TrackPage id="prisma" />;
}
