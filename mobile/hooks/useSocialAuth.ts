import { useSSO } from "@clerk/clerk-expo";
import { useState } from "react";
import { Alert } from "react-native";

type AuthStrategy = "oauth_google" | "oauth_apple" | "oauth_facebook";

export const useSocialAuth = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { startSSOFlow } = useSSO();

  const handleSocialAuth = async (strategy: AuthStrategy) => {
    setIsLoading(true);
    try {
      const { createdSessionId, setActive } = await startSSOFlow({ strategy });

      if (createdSessionId && setActive) {
        await setActive({ session: createdSessionId });
      } else {
        console.warn("Session not created or setActive not available.");
      }
    } catch (err) {
      console.error("Error in social auth:", err);

      // Détermination du fournisseur pour un message plus précis
      const provider =
        strategy === "oauth_google"
          ? "Google"
          : strategy === "oauth_apple"
          ? "Apple"
          : "Facebook";

      Alert.alert("Erreur", `Échec de la connexion avec ${provider}. Veuillez réessayer.`);
    } finally {
      setIsLoading(false);
    }
  };

  return { isLoading, handleSocialAuth };
};
