import { useSocialAuth } from "@/hooks/useSocialAuth";
import { useSignIn } from "@clerk/clerk-expo";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { loginStyles } from "../../assets/styles/auth.styles";
import { COLORS } from "../../constants/colors";

export default function Login() {
  const router = useRouter();
  const { handleSocialAuth, isLoading: isLoadingOAuth } = useSocialAuth();
  const { signIn, setActive, isLoaded } = useSignIn();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loadingEmail, setLoadingEmail] = useState(false);

  const handleEmailSignIn = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    if (!isLoaded) return;

    setLoadingEmail(true);

    try {
      const signInAttempt = await signIn.create({
        identifier: email,
        password,
      });

      if (signInAttempt.status === "complete") {
        await setActive({ session: signInAttempt.createdSessionId });
      } else {
        Alert.alert("Error", "Sign in failed. Please try again.");
        console.warn(JSON.stringify(signInAttempt, null, 2));
      }
    } catch (err) {
      Alert.alert("Error", err.errors?.[0]?.message || "Sign in failed");
      console.warn(JSON.stringify(err, null, 2));
    } finally {
      setLoadingEmail(false);
    }
  };

  return (
    <View style={loginStyles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={loginStyles.keyboardView}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 0}
      >
        <View style={loginStyles.content}>
          {/* DEMO IMAGE */}
          <View style={loginStyles.imageContainer}>
            <Image
              source={require("../../assets/images/auth1.png")}
              style={loginStyles.image}
              resizeMode="contain"
            />
          </View>

          <Text style={loginStyles.title}>Sign in to your account</Text>

          {/* OAUTH BUTTONS - Côte à côte */}
          <View style={loginStyles.oauthContainer}>
            {/* GOOGLE SIGNIN BTN */}
            <TouchableOpacity
              style={loginStyles.oauthButton}
              onPress={() => handleSocialAuth("oauth_google")}
              disabled={isLoadingOAuth}
            >
              {isLoadingOAuth ? (
                <ActivityIndicator size="small" color="#4285F4" />
              ) : (
                <Image
                  source={require("../../assets/images/google.png")}
                  style={loginStyles.googleIcon}
                  resizeMode="contain"
                />
              )}
            </TouchableOpacity>

            {/* APPLE SIGNIN BTN */}
            <TouchableOpacity
              style={loginStyles.oauthButton}
              onPress={() => handleSocialAuth("oauth_apple")}
              disabled={isLoadingOAuth}
            >
              {isLoadingOAuth ? (
                <ActivityIndicator size="small" color="#000" />
              ) : (
                <Image
                  source={require("../../assets/images/apple.png")}
                  style={loginStyles.appleIcon}
                  resizeMode="contain"
                />
              )}
            </TouchableOpacity>


            {/* FACEBOOK SIGNIN BTN */}
            <TouchableOpacity
              style={loginStyles.oauthButton}
              onPress={() => handleSocialAuth("oauth_facebook")}
              disabled={isLoadingOAuth}
            >
              {isLoadingOAuth ? (
                <ActivityIndicator size="small" color="#000" />
              ) : (
                <Image
                  source={require("../../assets/images/facebook.png")}
                  style={loginStyles.facebookIcon}
                  resizeMode="contain"
                />
              )}
            </TouchableOpacity>            
          </View>

          {/* SEPARATOR */}
          <View style={loginStyles.separatorContainer}>
            <View style={loginStyles.separatorLine} />
            <Text style={loginStyles.separatorText}>Or continue with email</Text>
            <View style={loginStyles.separatorLine} />
          </View>

          {/* EMAIL/PASSWORD FORM */}
          <View style={loginStyles.formContainer}>
            {/* Email Input */}
            <View style={loginStyles.inputContainer}>
              <TextInput
                style={loginStyles.textInput}
                placeholder="Enter email"
                placeholderTextColor={COLORS.textLight}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            {/* Password Input */}
            <View style={loginStyles.inputContainer}>
              <TextInput
                style={loginStyles.textInput}
                placeholder="Enter password"
                placeholderTextColor={COLORS.textLight}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
              />
              <TouchableOpacity
                style={loginStyles.eyeButton}
                onPress={() => setShowPassword(!showPassword)}
              >
                <Ionicons
                  name={showPassword ? "eye-outline" : "eye-off-outline"}
                  size={20}
                  color={COLORS.textLight}
                />
              </TouchableOpacity>
            </View>

            {/* Sign In Button */}
            <TouchableOpacity
              style={[loginStyles.authButton, loadingEmail && loginStyles.buttonDisabled]}
              onPress={handleEmailSignIn}
              disabled={loadingEmail}
              activeOpacity={0.8}
            >
              <Text style={loginStyles.authButtonText}>
                {loadingEmail ? "Signing In..." : "Sign In"}
              </Text>
            </TouchableOpacity>

            {/* Sign Up Link */}
            <TouchableOpacity
              style={loginStyles.linkContainer}
              onPress={() => router.push("/(auth)/sign-up")}
            >
              <Text style={loginStyles.linkText}>
                Don't have an account? <Text style={loginStyles.link}>Sign up</Text>
              </Text>
            </TouchableOpacity>
          </View>

         </View>

      </KeyboardAvoidingView>
    </View>
  );
}