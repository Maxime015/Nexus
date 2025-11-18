import { formatDistanceToNow } from "date-fns";
import { Image } from "expo-image";
import { Text, View } from "react-native";
import { styles } from "../assets/styles/comment.styles";

interface Comment {
  _id: string;
  content: string;
  created_at: string;
  user: {
    fullname: string;
    image: string;
  };
}

export default function Comment({ comment }: { comment: Comment }) {
  return (
    <View style={styles.commentContainer}>
      <Image 
        source={{ uri: comment.user.image }} 
        style={styles.commentAvatar} 
      />
      <View style={styles.commentContent}>
        <Text style={styles.commentUsername}>{comment.user.fullname}</Text>
        <Text style={styles.commentText}>{comment.content}</Text>
        <Text style={styles.commentTime}>
          {formatDistanceToNow(new Date(comment.created_at), { addSuffix: true })}
        </Text>
      </View>
    </View>
  );
}