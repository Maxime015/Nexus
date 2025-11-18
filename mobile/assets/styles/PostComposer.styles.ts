import { StyleSheet } from "react-native";
import { COLORS } from "../../constants/colors";

export const styles = StyleSheet.create({
  container: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    padding: 16,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },
  inputContainer: {
    flex: 1,
  },
  textInput: {
    color: COLORS.white,
    fontSize: 18,
    lineHeight: 24,
  },
  imageContainer: {
    marginTop: 12,
  },
  imageWrapper: {
    position: 'relative',
  },
  image: {
    width: '100%',
    height: 192,
    borderRadius: 16,
  },
  removeButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 32,
    height: 32,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  actions: {
    flexDirection: 'row',
  },
  actionButton: {
    marginRight: 16,
  },
  postActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  charCount: {
    fontSize: 14,
    color: COLORS.grey,
    marginRight: 12,
  },
  charCountWarning: {
    color: COLORS.error,
  },
  postButton: {
    paddingHorizontal: 24,
    paddingVertical: 8,
    borderRadius: 20,
  },
  postButtonActive: {
    backgroundColor: COLORS.primary,
  },
  postButtonDisabled: {
    backgroundColor: COLORS.primary,
  },
  postButtonText: {
    fontWeight: '600',
  },
  postButtonTextActive: {
    color: COLORS.white,
  },
  postButtonTextDisabled: {
    color: COLORS.white,
  },
});