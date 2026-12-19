import { gameMetadata } from "@/components/memory/content";
import FirebaseAuthGame from "@/components/firebase-auth";

export const metadata = gameMetadata("/firebase/auth");

export default function FirebaseAuthPage() {
  return <FirebaseAuthGame />;
}
