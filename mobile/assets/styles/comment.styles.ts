// styles/feed.styles.ts
import { Dimensions, StyleSheet } from "react-native";
import { COLORS } from "../../constants/colors";

const { width } = Dimensions.get("window");
const { height } = Dimensions.get("window");

export const styles = StyleSheet.create({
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
});