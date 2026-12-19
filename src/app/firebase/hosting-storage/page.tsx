import { gameMetadata } from "@/components/memory/content";
import FirebaseHostingStorageGame from "@/components/firebase-hosting-storage";

export const metadata = gameMetadata("/firebase/hosting-storage");

export default function FirebaseHostingStoragePage() {
  return <FirebaseHostingStorageGame />;
}
