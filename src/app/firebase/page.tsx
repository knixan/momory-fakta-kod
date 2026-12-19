import { TrackPage, trackMetadata } from "@/components/site/track-page";

export const metadata = trackMetadata("firebase");

export default function FirebaseTrackPage() {
  return <TrackPage id="firebase" />;
}
