import { Notification } from "@/types";
import { formatDate } from "@/utils/formatters";
import { Feather, Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { styles } from "../assets/styles/NotificationCard.styles";
import { COLORS } from "../constants/colors";

interface NotificationCardProps {
  notification: Notification;
  onDelete: (notificationId: string) => void;
}

const NotificationCard = ({ notification, onDelete }: NotificationCardProps) => {
  const { type, sender, post, comment, created_at, _id } = notification;

  const [formattedTime, setFormattedTime] = useState(formatDate(created_at));

  useEffect(() => {
    const interval = setInterval(() => {
      setFormattedTime(formatDate(created_at));
    }, 60000);

    return () => clearInterval(interval);
  }, [created_at]);

  const getNotificationMessage = () => {
    switch (type) {
      case "like":
        return "liked your post";
      case "comment":
        return "commented on your post";
      case "follow":
        return "started following you";
      default:
        return "interacted with you";
    }
  };

  const getNotificationIcon = () => {
    switch (type) {
      case "like":
        return <Feather name="heart" size={20} color={COLORS.error} />;
      case "comment":
        return <Feather name="message-circle" size={20} color={COLORS.secondary} />;
      case "follow":
        return <Feather name="user-plus" size={20} color={COLORS.success} />;
      default:
        return <Feather name="bell" size={20} color={COLORS.textLight} />;
    }
  };

  const handleDelete = () => onDelete(_id);

  return (
    <View style={styles.container}>
      <View style={styles.content}>

        {/* Avatar */}
        <View style={styles.avatarContainer}>
          {sender?.image ? (
            <Image
              source={{ uri: sender.image }}
              style={styles.avatar}
              resizeMode="cover"
            />
          ) : (
            <View style={styles.placeholderAvatar}>
              <Feather name="user" size={20} color={COLORS.grey} />
            </View>
          )}
        </View>

        {/* Texte principale */}
        <View style={styles.textContainer}>
          <Text style={styles.message}>
            <Text style={styles.username}>
              {sender?.fullname || sender?.username || "User"}
            </Text>{" "}
            {getNotificationMessage()}
          </Text>

          {/* Aperçu d’un post */}
          {(type === "like" || type === "comment") && post && (
            <View style={styles.postPreview}>
              <Text style={styles.postCaption} numberOfLines={2}>
                {post.caption || "Voir la publication"}
              </Text>

              {post.image_url && (
                <View style={styles.postImageContainer}>
                  <Image
                    source={{ uri: post.image_url }}
                    style={styles.postImage}
                    resizeMode="cover"
                  />
                </View>
              )}
            </View>
          )}

          {/* Aperçu d'un commentaire */}
          {type === "comment" && comment && (
            <View style={styles.commentPreview}>
              <Text style={styles.commentText} numberOfLines={3}>
                “{comment.content}”
              </Text>
            </View>
          )}

          <Text style={styles.timestamp}>{formattedTime}</Text>
        </View>

        {/* Actions à droite */}
        <View style={styles.rightContainer}>
          <View style={styles.actionsContainer}>
            {getNotificationIcon()}

            <TouchableOpacity
              style={styles.deleteButton}
              onPress={handleDelete}
            >
              <Ionicons name="trash-outline" size={20} color={COLORS.grey} />
            </TouchableOpacity>
          </View>
        </View>

      </View>
    </View>
  );
};

export default NotificationCard;
