import { Platform, StyleSheet } from "react-native";
import { COLORS } from "../../constants/colors";

export const styles = StyleSheet.create({
  // --- Comment.tsx ---
  commentContainer: {
    flexDirection: "row",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.background,
  },
  commentAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 12,
  },
  commentContent: {
    flex: 1,
  },
  commentUsername: {
    color: COLORS.white,
    fontWeight: "600",
    marginBottom: 4,
    fontSize: 15,
  },
  commentText: {
    color: COLORS.white,
    fontSize: 15,
    lineHeight: 20,
    marginBottom: 6,
  },
  commentTime: {
    color: COLORS.grey,
    fontSize: 12,
  },

  // --- CommentsModal.tsx ---
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.8)",
  },
  modalContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  modalContent: {
    flex: 1,
    backgroundColor: COLORS.background,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    overflow: "hidden",
    marginTop: Platform.OS === "ios" ? 60 : 40,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.surface,
    backgroundColor: COLORS.surface,
  },
  closeButton: {
    padding: 4,
  },
  headerSpacer: {
    width: 32,
  },
  modalTitle: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: "700",
  },

  // Loading / Error states
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 16,
  },
  loadingText: {
    color: COLORS.grey,
    fontSize: 16,
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 16,
    paddingHorizontal: 40,
  },
  errorText: {
    color: COLORS.grey,
    fontSize: 16,
    textAlign: "center",
  },
  retryButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    backgroundColor: COLORS.primary,
    borderRadius: 20,
    marginTop: 8,
  },
  retryButtonText: {
    color: COLORS.white,
    fontWeight: "600",
  },

  // Comments list
  commentsList: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  emptyCommentsList: {
    flexGrow: 1,
    justifyContent: "center",
  },
  emptyComments: {
    alignItems: "center",
    paddingHorizontal: 40,
    gap: 16,
  },
  emptyCommentsText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
  },
  emptyCommentsSubtext: {
    color: COLORS.grey,
    fontSize: 14,
    textAlign: "center",
    lineHeight: 20,
  },

  // Input zone
  commentInputContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.surface,
    backgroundColor: COLORS.surface,
    gap: 12,
  },
  inputWrapper: {
    flex: 1,
    position: "relative",
  },
  commentInput: {
    color: COLORS.white,
    paddingVertical: 12,
    paddingHorizontal: 16,
    paddingBottom: 8,
    backgroundColor: COLORS.background,
    borderRadius: 20,
    fontSize: 16,
    lineHeight: 20,
    maxHeight: 100,
    textAlignVertical: "center",
    marginBottom: 10,
  },
  charCount: {
    position: "absolute",
    bottom: 24,
    right: 12,
    fontSize: 12,
    color: COLORS.grey,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  sendButtonDisabled: {
    backgroundColor: COLORS.surface,
  },
  sendButtonActive: {
    backgroundColor: COLORS.primary,
    transform: [{ scale: 1.1 }],
  },
  commentInputFocused: {
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
});
