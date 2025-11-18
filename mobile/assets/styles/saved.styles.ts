import { Dimensions, StyleSheet } from "react-native";
import { COLORS } from "../../constants/colors";

const { width, height } = Dimensions.get("window");

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: COLORS.surface,
  },

  headerTitle: {
    fontSize: 25,
    color: COLORS.white,
    fontWeight: "600",
  },

  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.9)",
    justifyContent: "center",
    alignItems: "center",
  },

  postDetailContainer: {
    backgroundColor: COLORS.background,
    maxHeight: height * 0.9,
    width: width * 0.95,
    alignSelf: "center",
    borderRadius: 10,
    overflow: "hidden",
  },

  postDetailHeader: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    padding: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: COLORS.surface,
  },

  postDetailImage: {
    width: "100%",
    height: width,
  },

  postDetailCaption: {
    padding: 12,
  },

  captionText: {
    fontSize: 15,
    color: COLORS.white,
  },
});
