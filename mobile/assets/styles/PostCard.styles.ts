import { Dimensions, StyleSheet } from "react-native";
import { COLORS } from "../../constants/colors";

const { width } = Dimensions.get("window");

export const styles = StyleSheet.create({
  container: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.background,
    backgroundColor: COLORS.background,
  },

  // --- HEADER + CAPTION ---
  contentContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding:9,
    
  },

  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
    backgroundColor: COLORS.soft,
  },

  mainContent: {
    flex: 1,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  userInfo: {
    flexDirection: "row",
    alignItems: "center",
  },

  userName: {
    fontSize: 15,
    fontWeight: "600",
    color: COLORS.white,
  },

  userDetails: {
    color: COLORS.grey,
    marginLeft: 4,
    fontSize: 14,
  },

  // --- FULL WIDTH IMAGE ---
  postImage: {
    width: width,
    height: width,       // carré style Instagram - modifiable
  },

  // --- ACTIONS ---
  actionsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 9,
//    maxWidth: 300,
  },

  postActionsLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },

  actionButton: {
    flexDirection: "row",
    alignItems: "center",
  },

  actionText: {
    color: COLORS.grey,
    fontSize: 14,
    marginLeft: 8,
  },

  likedText: {
    color: COLORS.error,
  },
  deleteButton: {
    padding: 5,
    borderRadius: 20,
    backgroundColor: COLORS.soft,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
    zIndex: 1,
    position: "relative",
    right: 20,
  },
  postInfo: {
    paddingHorizontal: 12,
  }, 
  likesText: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.white,
    marginBottom: 6,
  },
  captionContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 6,
  },
  captionUsername: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.white,
    marginRight: 6,
  },
  captionText: {
    fontSize: 14,
    color: COLORS.white,
    flex: 1,
  },
  commentsText: {
    fontSize: 14,
    color: COLORS.grey,
    marginBottom: 4,
  },
  commentText: {
    color: COLORS.white,
    fontSize: 14,
    lineHeight: 20,
  },
  timeAgo: {
    fontSize: 12,
    color: COLORS.grey,
    marginBottom: 8,
  },
});
