// PostsList.tsx
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { usePosts } from "@/hooks/usePosts";
import { Post } from "@/types";
import { useState } from "react";
import {
  ActivityIndicator,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { styles } from "../assets/styles/PostsList.styles";
import PostCard from "./PostCard";

const PostsList = ({ userId }: { userId?: string }) => {
  const { currentUser } = useCurrentUser();
  const { posts, isLoading, error, refetch, toggleLike, deletePost, checkIsLiked } =
    usePosts(userId);
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);

  const selectedPost = selectedPostId ? posts.find((p: Post) => p._id === selectedPostId) : null;

  if (isLoading) {
    return (
      <View style={styles.centeredContainer}>
        <ActivityIndicator size="large" color="white" />
        <Text style={styles.loadingText}>Loading posts...</Text>
      </View>
    );
  }

  if (!currentUser) {
  return (
    <View style={styles.centeredContainer}>
      <ActivityIndicator size="large" color="white" />
      <Text style={styles.loadingText}>Loading user...</Text>
    </View>
  );
}


  if (error) {
    return (
      <View style={styles.centeredContainer}>
        <Text style={styles.errorText}>Failed to load posts</Text>
        <TouchableOpacity 
          style={styles.retryButton} 
          onPress={() => refetch()}
        >
          <Text style={styles.retryButtonText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (!posts || posts.length === 0) {
    return (
      <View style={styles.centeredContainer}>
        <Text style={styles.noPostsText}>No posts yet</Text>
      </View>
    );
  }

  return (
    <>
      {posts.map((post: Post) => (
        <PostCard
          key={post._id}
          post={post}
          onLike={toggleLike}
          onDelete={deletePost}
          onComment={(post: Post) => setSelectedPostId(post._id)}
          currentUser={currentUser}
          isLiked={checkIsLiked(post, currentUser)}
        />
      ))}
    </>
  );
};

export default PostsList;