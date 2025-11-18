// assets/styles/NotificationCard.styles.ts
import { StyleSheet } from "react-native";
import { COLORS } from "../../constants/colors";

export const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.background,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.background,
  },

  content: {
    flexDirection: "row",
    padding: 16,
  },

  /* --- Avatar --- */
  avatarContainer: {
    marginRight: 12,
    position: "relative",
  },

  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },

  placeholderAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.soft,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
    justifyContent: "center",
  },

  /* --- Textes --- */
  textContainer: {
    flex: 1,
  },

  username: {
    fontWeight: "600",
    color: COLORS.text,
    fontSize: 16,
  },

  message: {
    fontSize: 14,
    color: COLORS.textLight,
    marginBottom: 4,
  },

  timestamp: {
    fontSize: 14,
    color: COLORS.grey,
    marginTop: 4,
  },

  /* --- Post preview --- */
  postPreview: {
    backgroundColor: COLORS.surfaceLight,
    borderRadius: 8,
    padding: 12,
    marginTop: 8,
    borderLeftWidth: 2,
    borderLeftColor: COLORS.secondary,
  },

  postCaption: {
    color: COLORS.surface,
    fontSize: 14,
    fontStyle: "italic",
  },

  postImageContainer: {
    width: "100%",
    height: 130,
    borderRadius: 10,
    marginTop: 8,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  postImage: {
    width: "100%",
    height: "100%",
  },

  /* --- Comment preview --- */
  commentPreview: {
    backgroundColor: COLORS.surfaceLight,
    borderRadius: 8,
    padding: 12,
    marginTop: 8,
    borderLeftWidth: 2,
    borderLeftColor: COLORS.secondary,
  },

  commentText: {
    color: COLORS.shadow,
    fontSize: 15,
    fontWeight: "600",
  },

  /* --- Actions sur la droite --- */
  rightContainer: {
    alignItems: "flex-end",
    marginLeft: 12,
  },

  actionsContainer: {
    alignItems: "center",
  },

  deleteButton: {
    marginTop: 8,
    padding: 4,
  },
});
