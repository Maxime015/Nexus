// hooks/useUserSync.ts
import { useAuth } from "@clerk/clerk-expo";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { Alert } from "react-native";
import { useApiClient, userApi } from "../utils/api";

export const useUserSync = () => {
  const { isSignedIn, userId, getToken } = useAuth();
  const api = useApiClient();
  const queryClient = useQueryClient();
  const [hasAttemptedSync, setHasAttemptedSync] = useState(false);
  const [syncCount, setSyncCount] = useState(0);

  const syncUserMutation = useMutation({
    mutationFn: () => userApi.syncUser(api),
    onSuccess: (response: any) => {
      console.log("✅ User synced successfully:", response.data.user);
      // Invalider et rafraîchir les données utilisateur
      queryClient.invalidateQueries({ queryKey: ['currentUser'] });
      queryClient.invalidateQueries({ queryKey: ['user', userId] });
      setHasAttemptedSync(true);
      setSyncCount(0); // Reset counter on success
    },
    onError: (error: any) => {
      console.warn("❌ User sync failed:", error);
      
      // Afficher une alerte après plusieurs tentatives échouées
      if (syncCount >= 2) {
        Alert.alert(
          "Synchronisation Error",
          "Unable to sync user data. Please check your connection and try again.",
          [{ text: "OK", onPress: () => setSyncCount(0) }]
        );
      }
      
      // Réessayer après un délai en cas d'échec
      if (syncCount < 3) {
        setTimeout(() => {
          setSyncCount(prev => prev + 1);
          syncUserMutation.mutate();
        }, 2000);
      }
    },
    retry: 1,
  });

  // Synchronisation automatique lors de la connexion
  useEffect(() => {
    if (isSignedIn && userId && !hasAttemptedSync && !syncUserMutation.isPending && syncCount === 0) {
      console.log("🔄 Attempting user sync for user:", userId);
      setSyncCount(1);
      syncUserMutation.mutate();
    }
  }, [isSignedIn, userId, hasAttemptedSync, syncUserMutation.isPending, syncCount]);

  // Réinitialiser hasAttemptedSync lors de la déconnexion
  useEffect(() => {
    if (!isSignedIn) {
      setHasAttemptedSync(false);
      setSyncCount(0);
      console.log("🔄 Reset sync attempt flag");
    }
  }, [isSignedIn]);

  return { 
    isSyncing: syncUserMutation.isPending,
    syncError: syncUserMutation.error,
    retrySync: () => {
      setSyncCount(1);
      syncUserMutation.mutate();
    }
  };
};