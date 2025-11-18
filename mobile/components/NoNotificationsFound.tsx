import { Feather } from "@expo/vector-icons";
import { Text, View } from "react-native";
import { styles } from "../assets/styles/NoNotificationsFound.styles";

const NoNotificationsFound = () => {
  return (
    <View style={[styles.container, { minHeight: 400 }]}>
      <View style={styles.content}>
        <Feather name="bell" size={80} color="#E1E8ED" />
        <Text style={styles.title}>No notifications yet</Text>
        <Text style={styles.description}>
          When people like, comment, or follow you, you'll see it here.
        </Text>
      </View>
    </View>
  );
};

export default NoNotificationsFound;