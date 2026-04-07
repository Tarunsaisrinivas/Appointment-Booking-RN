import { Stack } from "expo-router";
import { AuthProvider } from "../context/AuthContext";
import { BookingProvider } from "../context/BookingContext";

export default function RootLayout() {
  return (
    <AuthProvider>
      <BookingProvider>
        <Stack screenOptions={{ headerShown: false }} />
      </BookingProvider>
    </AuthProvider>
  );
}
