import { Stack } from "expo-router";
import { MatchProvider } from "../context/MatchContext";
import { ProfileProvider } from "../context/ProfileContext";

export default function RootLayout() {
  return (
    <ProfileProvider>
      <MatchProvider>
        <Stack screenOptions={{ headerShown: false }} />
      </MatchProvider>
    </ProfileProvider>
  );
}