// app/_layout.tsx
import SafeScreen from "@/components/SafeScreen";
import { useUserSync } from "@/hooks/useUserSync"; // Import le hook
import { ClerkProvider } from "@clerk/clerk-expo";
import { tokenCache } from "@clerk/clerk-expo/token-cache";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack, useSegments } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { ReactNode } from "react";
import 'react-native-gesture-handler';
import { GestureHandlerRootView } from "react-native-gesture-handler";

function useShouldUseSafeScreen() {
  const segments = useSegments() as string[];
  // Ne pas appliquer SafeScreen sur les pages d'auth ni (public)
  return !(segments.includes('(tabs)') || segments.includes('(public)'));
}
const queryClient = new QueryClient();

// Composant pour gérer la synchronisation
interface SyncWrapperProps {
  children: ReactNode;
}

function SyncWrapper({ children }: SyncWrapperProps) {
  useUserSync(); // Active la synchronisation automatique
  return children;
}

export default function RootLayout() {
  const useSafeScreen = useShouldUseSafeScreen();

  const content = (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(public)" options={{ headerShown: false }} />
      <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ClerkProvider tokenCache={tokenCache}>
        <QueryClientProvider client={queryClient}>
          <SyncWrapper>
            {useSafeScreen ? (
              <SafeScreen>
                {content}
              </SafeScreen>
            ) : (
              content
            )}
            <StatusBar style="inverted" />
          </SyncWrapper>
        </QueryClientProvider>
      </ClerkProvider>
    </GestureHandlerRootView>
  );
}