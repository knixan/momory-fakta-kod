import { TrackPage, trackMetadata } from "@/components/site/track-page";

export const metadata = trackMetadata("postgresql");

export default function PostgresqlTrackPage() {
  return <TrackPage id="postgresql" />;
}
