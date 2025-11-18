import { StyleSheet } from "react-native";
import { COLORS } from "../../constants/colors";

export const loginStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: "center",
  },

  keyboardView: {
    flex: 1,
    justifyContent: "center",
  },

  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },

  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 40,
    position: "relative",
    alignItems: "center",
    top: 80,
  },

  imageContainer: {
    alignItems: "center",
    marginBottom: -80,
    marginTop: -80,
    position: "relative",
    bottom: 30,
  },

  image: {
    width: 400,
    height: 400,
    resizeMode: "contain",
  },

  title: {
    fontSize: 24,
    fontWeight: "600",
    color: COLORS.white,
    marginBottom: 20,
    textAlign: "center",
  },

  subtitle: {
    fontSize: 18,
    color: COLORS.textLight,
    textAlign: "center",
    marginBottom: 30,
  },

  oauthContainer: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    width: "60%",
    marginBottom: 5,
    gap: 20,
  },

  oauthButton: {
    backgroundColor: COLORS.soft,
    borderRadius: 12,
    padding: 10,
    width: 60,
    height: 60,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: COLORS.textLight,
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },

  appleIcon: {
    width: 30,
    height: 30,
  },

  googleIcon: {
    width: 45,
    height: 45,
  },

  facebookIcon: {
    width: 40,
    height: 40,
  },

  separatorContainer: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    marginVertical: 18,
  },

  separatorLine: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.grey,
    opacity: 0.3,
  },

  separatorText: {
    marginHorizontal: 10,
    color: COLORS.textLight,
    fontSize: 14,
  },

  formContainer: {
    width: "100%",
    marginBottom: 24,
  },

  inputContainer: {
    backgroundColor: COLORS.background,
    borderRadius: 12,
    marginBottom: 14,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  textInput: {
    flex: 1,
    paddingVertical: 14,
    color: COLORS.white,
    fontSize: 15,
  },

  eyeButton: {
    padding: 6,
  },

  authButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: "center",
    marginTop: 8,
    shadowColor: COLORS.soft,
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 4,
  },

  buttonDisabled: {
    opacity: 0.7,
  },

  authButtonText: {
    color: COLORS.white,
    fontWeight: "600",
    fontSize: 18,
  },

  linkContainer: {
    marginTop: 14,
    alignItems: "center",
  },

  linkText: {
    color: COLORS.textLight,
    fontSize: 14,
  },

  link: {
    color: COLORS.secondary,
    fontWeight: "600",
  },
});

