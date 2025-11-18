// PostCard.tsx
import { Post, User } from "@/types";
import { bookmarkApi, useApiClient } from "@/utils/api";
import { formatDate, formatNumber } from "@/utils/formatters";
import { AntDesign, Ionicons } from "@expo/vector-icons";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { formatDistanceToNow } from "date-fns";
import { Image } from "expo-image";
import { Link } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, Text, TouchableOpacity, View } from "react-native";
import { styles } from "../assets/styles/PostCard.styles";
import { COLORS } from "../constants/colors";
import CommentsModal from "./CommentsModal";

interface PostCardProps {
  post: Post;
  onLike: (postId: string) => void;
  onDelete: (postId: string) => void;
  onComment?: (post: Post) => void;
  onBookmark?: (postId: string, bookmarked: boolean) => void;
  isLiked?: boolean;
  isBookmarked?: boolean;
  currentUser: User;
} 

const PostCard = ({ 
  currentUser, 
  onDelete, 
  onLike, 
  post, 
  isLiked, 
  onComment,
  onBookmark,
  isBookmarked: initialIsBookmarked 
}: PostCardProps) => {
  const isOwnPost = currentUser?._id && post.user_id === currentUser._id;
  const api = useApiClient();
  const queryClient = useQueryClient();
  
  // État pour le modal de commentaires
  const [commentsModalVisible, setCommentsModalVisible] = useState(false);
  
  // État local pour le bookmark avec la valeur initiale
  const [isBookmarked, setIsBookmarked] = useState(
    post.isBookmarked || initialIsBookmarked || false
  );
  const [isBookmarking, setIsBookmarking] = useState(false);

  // Synchroniser l'état local avec les props lorsqu'elles changent
  useEffect(() => {
    setIsBookmarked(post.isBookmarked || initialIsBookmarked || false);
  }, [post.isBookmarked, initialIsBookmarked]);

  // Mutation pour toggle bookmark
// Mutation pour toggle bookmark
const bookmarkMutation = useMutation({
  mutationFn: (postId: string) => bookmarkApi.toggleBookmark(api, postId),
  onMutate: () => {
    setIsBookmarking(true);
    // Mise à jour optimiste immédiate
    setIsBookmarked(prev => !prev);
  },
  onSuccess: (response) => {
    const newBookmarkState = response.data.bookmarked;
    
    // S'assurer que l'état local correspond à la réponse du serveur
    setIsBookmarked(newBookmarkState);
    
    // Mettre à jour le cache optimistiquement - CORRECTION ICI
    queryClient.setQueryData(['feedPosts'], (oldData: any) => {
      // Vérifier que oldData existe et est un tableau
      if (!oldData || !Array.isArray(oldData)) {
        return oldData;
      }
      
      return oldData.map((p: Post) => 
        p._id === post._id 
          ? { ...p, isBookmarked: newBookmarkState }
          : p
      );
    });

    // Invalider les queries pour rafraîchir les données
    queryClient.invalidateQueries({ queryKey: ["bookmarks"] });
    queryClient.invalidateQueries({ queryKey: ["feedPosts"] });
    queryClient.invalidateQueries({ queryKey: ["userPosts"] });
    
    // Appeler le callback parent si fourni
    if (onBookmark) {
      onBookmark(post._id, newBookmarkState);
    }
  },
  onError: (error) => {
    console.error("Error toggling bookmark:", error);
    // Revenir à l'état précédent en cas d'erreur
    setIsBookmarked(prev => !prev);
    Alert.alert("Error", "Failed to save post. Please try again.");
  },
  onSettled: () => {
    setIsBookmarking(false);
  },
});

  const handleDelete = () => {
    Alert.alert("Delete Post", "Are you sure you want to delete this post?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => onDelete(post._id),
      },
    ]);
  };

  const handleBookmark = () => {
    if (!isBookmarking) {
      bookmarkMutation.mutate(post._id);
    }
  }; 

  const handleCommentPress = () => {
    setCommentsModalVisible(true);
    if (onComment) {
      onComment(post);
    }
  };

  // Fonction pour générer l'URL d'avatar
  const getAvatarUrl = () => {
    if (post.author?.image || post.user_image) {
      return post.author?.image || post.user_image || "";
    }
    return "";
  };

  // Déterminer le href en fonction du type d'utilisateur
  const getProfileHref = () => {
    if (currentUser?._id === post.author?._id) {
      return "/(tabs)/profile" as const;
    } else {
      return {
        pathname: "/user/[id]" as const,
        params: { id: post.author?._id || "" }
      };
    }
  };

  return (
    <>
      <View style={styles.container}>

        {/* --- HEADER + CAPTION --- */}
        <View style={styles.contentContainer}>
          <Link href={getProfileHref()} asChild>
            <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
              <Image
                source={{ uri: getAvatarUrl() }}
                style={styles.avatar}
                contentFit="cover"
                transition={200}
              />

              <View style={styles.mainContent}>
                <View style={styles.header}>
                  <View style={styles.userInfo}>
                    <Text style={styles.userName}>
                      @{post.author?.username || post.username}
                    </Text>
                    <Text style={styles.userDetails}>
                      · {formatDate(post.created_at)}
                    </Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          </Link>
          
          {isOwnPost ? (
            <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
              <Ionicons name="trash-outline" size={25} color={COLORS.error} />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity>
              <Ionicons name="ellipsis-horizontal" size={20} right={25} color={COLORS.white} />
            </TouchableOpacity>
          )}          
        </View>

        {/* --- FULL WIDTH IMAGE --- */}
        {post.image_url && (
          <Image
            source={{ uri: post.image_url }}
            style={styles.postImage}
            contentFit="cover"
            transition={200}
            cachePolicy={"memory-disk"}
          />
        )}

        {/* --- ACTION BUTTONS --- */}
        <View style={styles.actionsContainer}>
          <View style={styles.postActionsLeft}>

            <TouchableOpacity 
              style={styles.actionButton} 
              onPress={() => onLike(post._id)}
            >
              {isLiked ? (
                <AntDesign name="heart" size={29} color="#E0245E" />
              ) : (
                <Ionicons name="heart-outline" size={29} color="#657786" />
              )}
              <Text style={[styles.actionText, isLiked && styles.likedText]}>
                {formatNumber(post.likes || 0)}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.actionButton} 
              onPress={handleCommentPress}
            >
              <Ionicons name="chatbubble-ellipses-outline" size={29} color="#657786" />
              <Text style={styles.actionText}>{formatNumber(post.comments || 0)}</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.actionButton}
            >
              <Ionicons name="repeat" size={29} color="#657786" />
              <Text style={styles.actionText}>0</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.actionButton}
            >
              <Ionicons name="paper-plane-outline" size={29} color="#657786" />
              <Text style={styles.actionText}>0</Text>
            </TouchableOpacity>
            
          </View>

          <TouchableOpacity 
            onPress={handleBookmark}
            disabled={isBookmarking}
          >
            <Ionicons 
              name={isBookmarked ? "bookmark" : "bookmark-outline"} 
              size={29} 
              right={10} 
              color={isBookmarked ? COLORS.primary : "#657786"} 
            />
          </TouchableOpacity>          

        </View>

        {/* post info */}

        <View style={styles.postInfo}>
          <Text style={styles.likesText}>{post.likes > 0 ? `${post.likes.toLocaleString()} likes` : "Be the first to like"}   </Text>
          {post.caption && (
            <View style={styles.captionContainer} > 
              <Text style={styles.captionUsername}>{post.author?.username || post.username} </Text>
              <Text style={styles.captionText}>
                {post.caption}
              </Text>
            </View>
          )}
          
          {post.comments > 0 && (
            <TouchableOpacity onPress={handleCommentPress}>
              <Text style={styles.commentText}>View all {post.comments} comments</Text>
            </TouchableOpacity>
          )}
          <Text style={styles.timeAgo}>{formatDistanceToNow(post.created_at,{addSuffix:true})}</Text>
        </View>
        
      </View>

      {/* Modal des commentaires */}
      <CommentsModal
        postId={post._id}
        visible={commentsModalVisible}
        onClose={() => setCommentsModalVisible(false)}
      />
    </>
  );
};

export default PostCard;