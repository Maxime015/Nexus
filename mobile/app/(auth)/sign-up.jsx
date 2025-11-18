import { useSocialAuth } from "@/hooks/useSocialAuth";
import { useSignUp } from "@clerk/clerk-expo";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { loginStyles } from "../../assets/styles/auth.styles";
import { COLORS } from "../../constants/colors";
import VerifyEmail from "./verify-email";

const SignUpScreen = () => {
  const router = useRouter();
  const { handleSocialAuth, isLoading: isLoadingOAuth } = useSocialAuth();
  const { isLoaded, signUp } = useSignUp();
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [pendingVerification, setPendingVerification] = useState(false);

  const handleSignUp = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }
    if (password.length < 6) {
      Alert.alert("Error", "Password must be at least 6 characters");
      return;
    }

    if (!isLoaded) return;

    setLoading(true);

    try {
      await signUp.create({ emailAddress: email, password });
      await signUp.prepareEmailAddressVerification({ strategy: "email_code" });
      setPendingVerification(true);
    } catch (err) {
      Alert.alert("Error", err.errors?.[0]?.message || "Failed to create account");
      console.warn(JSON.stringify(err, null, 2));
    } finally {
      setLoading(false);
    }
  };

  if (pendingVerification)
    return <VerifyEmail email={email} onBack={() => setPendingVerification(false)} />;

  return (
    <View style={loginStyles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={loginStyles.keyboardView}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 0}
      >
        <ScrollView
          contentContainerStyle={loginStyles.content}
          showsVerticalScrollIndicator={false}
        >
          {/* Image Container */}
          <View style={loginStyles.imageContainer}>
            <Image
              source={require("../../assets/images/auth2.png")}
              style={loginStyles.image}
              resizeMode="contain"
            />
          </View>

          <Text style={loginStyles.title}>Create your account</Text>

          {/* OAUTH BUTTONS */}
          <View style={loginStyles.oauthContainer}>
            {/* GOOGLE SIGNUP BTN */}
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

            {/* APPLE SIGNUP BTN */}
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

            {/* Sign Up Button */}
            <TouchableOpacity
              style={[loginStyles.authButton, loading && loginStyles.buttonDisabled]}
              onPress={handleSignUp}
              disabled={loading}
              activeOpacity={0.8}
            >
              <Text style={loginStyles.authButtonText}>
                {loading ? "Creating Account..." : "Sign Up"}
              </Text>
            </TouchableOpacity>

            {/* Sign In Link */}
            <TouchableOpacity
              style={loginStyles.linkContainer}
              onPress={() => router.push("/(auth)/sign-in")}
            >
              <Text style={loginStyles.linkText}>
                Already have an account? <Text style={loginStyles.link}>Sign in</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

export default SignUpScreen;