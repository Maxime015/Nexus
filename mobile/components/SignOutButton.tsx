import { useSignOut } from "@/hooks/useSignOut";
import { Ionicons } from "@expo/vector-icons";
import { TouchableOpacity } from "react-native";
import { styles } from "../assets/styles/home.styles";
import { COLORS } from "../constants/colors";


const SignOutButton = () => {
  const { handleSignOut } = useSignOut();
  return (
    <TouchableOpacity style={styles.logoutButton} onPress={handleSignOut}>
      <Ionicons name="log-out-outline" size={25} color={COLORS.text} />
    </TouchableOpacity>
  );
};
export default SignOutButton;
