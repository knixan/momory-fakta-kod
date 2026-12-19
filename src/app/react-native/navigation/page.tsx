import { gameMetadata } from "@/components/memory/content";
import ReactNativeNavigationGame from "@/components/react-native-navigation";

export const metadata = gameMetadata("/react-native/navigation");

export default function ReactNativeNavigationPage() {
  return <ReactNativeNavigationGame />;
}
