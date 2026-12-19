import { gameMetadata } from "@/components/memory/content";
import FirebaseFirestoreGame from "@/components/firebase-firestore";

export const metadata = gameMetadata("/firebase/firestore");

export default function FirebaseFirestorePage() {
  return <FirebaseFirestoreGame />;
}
