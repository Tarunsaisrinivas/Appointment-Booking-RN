import { useRootNavigationState, useRouter } from "expo-router";
import { useEffect } from "react";
import { useAuth } from "../context/AuthContext";

export default function Index() {
  const router = useRouter();
  const rootNavigationState = useRootNavigationState();
  const { user } = useAuth();

  useEffect(() => {
    if (!rootNavigationState?.key) return;

    const timeout = setTimeout(() => {
      if (user) {
        router.replace("/(tabs)");
      } else {
        router.replace("/login");
      }
    }, 0);

    return () => clearTimeout(timeout);
  }, [user, rootNavigationState]);

  return null;
}
