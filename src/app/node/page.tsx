import { TrackPage, trackMetadata } from "@/components/site/track-page";

export const metadata = trackMetadata("node");

export default function NodeTrackPage() {
  return <TrackPage id="node" />;
}
