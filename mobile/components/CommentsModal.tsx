// CommentsModal.tsx
import { commentApi, useApiClient } from "@/utils/api";
import { Ionicons } from "@expo/vector-icons";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  FlatList,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from "../assets/styles/commentsModal.styles";
import { COLORS } from "../constants/colors";
import Comment from "./Comment";

type CommentsModalProps = {
  postId: string;
  visible: boolean;
  onClose: () => void;
};

export default function CommentsModal({ onClose, postId, visible }: CommentsModalProps) {
  const [newComment, setNewComment] = useState("");
  const [isInputFocused, setIsInputFocused] = useState(false);
  const api = useApiClient();
  const queryClient = useQueryClient();
  const inputRef = useRef<TextInput>(null);
  const flatListRef = useRef<FlatList>(null);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  // Animation d'entrée
  useEffect(() => {
    if (visible) {
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start();
      
      // Focus sur l'input après un court délai
      setTimeout(() => {
        inputRef.current?.focus();
      }, 400);
    } else {
      fadeAnim.setValue(0);
      setNewComment("");
      setIsInputFocused(false);
    }
  }, [visible]);

  // Query pour récupérer les commentaires
  const { data: comments, isLoading, isError, refetch } = useQuery({
    queryKey: ["comments", postId],
    queryFn: () => commentApi.getComments(api, postId),
    enabled: visible,
    select: (response) => response.data,
  });

  // Scroll vers le bas quand de nouveaux commentaires sont ajoutés
  useEffect(() => {
    if (comments && comments.length > 0) {
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  }, [comments]);

  // Mutation pour ajouter un commentaire
  const addCommentMutation = useMutation({
    mutationFn: (content: string) =>
      commentApi.addComment(api, { content, postId }),
    onSuccess: () => {
      setNewComment("");
      queryClient.invalidateQueries({ queryKey: ["comments", postId] });
      queryClient.invalidateQueries({ queryKey: ["feedPosts"] });
      queryClient.invalidateQueries({ queryKey: ["userPosts"] });
    },
    onError: (error) => {
      console.log("Error adding comment", error);
    },
  });

  const handleAddComment = async () => {
    if (!newComment.trim()) return;
    addCommentMutation.mutate(newComment.trim());
  };

  const handleClose = () => {
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 200,
      useNativeDriver: true,
    }).start(() => {
      onClose();
    });
  };

  const handleRetry = () => {
    refetch();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={handleClose}
      statusBarTranslucent={true}
    >
      <Animated.View 
        style={[
          styles.modalBackdrop,
          { opacity: fadeAnim }
        ]}
      >
        <SafeAreaView style={styles.modalContainer} edges={['top']}>
          <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={styles.modalContent}
          >
            {/* Header amélioré */}
            <View style={styles.modalHeader}>
              <TouchableOpacity 
                onPress={handleClose}
                style={styles.closeButton}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <Ionicons name="close" size={28} color={COLORS.white} />
              </TouchableOpacity>
              <Text style={styles.modalTitle}>Comments</Text>
              <View style={styles.headerSpacer} />
            </View>

            {/* État de chargement */}
            {isLoading ? (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={COLORS.primary} />
                <Text style={styles.loadingText}>Loading comments...</Text>
              </View>
            ) : isError ? (
              <View style={styles.errorContainer}>
                <Ionicons name="alert-circle-outline" size={48} color={COLORS.grey} />
                <Text style={styles.errorText}>Failed to load comments</Text>
                <TouchableOpacity style={styles.retryButton} onPress={handleRetry}>
                  <Text style={styles.retryButtonText}>Try Again</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <>
                {/* Liste des commentaires avec indicateur de vide */}
                <FlatList
                  ref={flatListRef}
                  data={comments || []}
                  keyExtractor={(item) => item._id}
                  renderItem={({ item }) => <Comment comment={item} />}
                  contentContainerStyle={[
                    styles.commentsList,
                    (!comments || comments.length === 0) && styles.emptyCommentsList
                  ]}
                  showsVerticalScrollIndicator={true}
                  scrollIndicatorInsets={{ right: 1 }}
                  indicatorStyle="white"
                  ListEmptyComponent={
                    <View style={styles.emptyComments}>
                      <Ionicons name="chatbubble-outline" size={64} color={COLORS.grey} />
                      <Text style={styles.emptyCommentsText}>No comments yet</Text>
                      <Text style={styles.emptyCommentsSubtext}>
                        Be the first to share your thoughts!
                      </Text>
                    </View>
                  }
                />

                {/* Zone de saisie améliorée */}
                <View style={styles.commentInputContainer}>
                  <View style={styles.inputWrapper}>
                    <TextInput
                      ref={inputRef}
                      style={[
                        styles.commentInput,
                        isInputFocused && styles.commentInputFocused
                      ]}
                      placeholder="Write a comment..."
                      placeholderTextColor={COLORS.grey}
                      value={newComment}
                      onChangeText={setNewComment}
                      onFocus={() => setIsInputFocused(true)}
                      onBlur={() => setIsInputFocused(false)}
                      multiline
                      maxLength={500}
                    />
                    {newComment.length > 0 && (
                      <Text style={styles.charCount}>
                        {newComment.length}/500
                      </Text>
                    )}
                  </View>
                  <TouchableOpacity
                    onPress={handleAddComment}
                    disabled={!newComment.trim() || addCommentMutation.isPending}
                    style={[
                      styles.sendButton,
                      (!newComment.trim() || addCommentMutation.isPending) && 
                      styles.sendButtonDisabled,
                      newComment.trim() && !addCommentMutation.isPending && styles.sendButtonActive
                    ]}
                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                  >
                    {addCommentMutation.isPending ? (
                      <ActivityIndicator size="small" color={COLORS.white} />
                    ) : (
                      <Ionicons 
                        name="send" 
                        size={20} 
                        color={
                          !newComment.trim() || addCommentMutation.isPending 
                            ? COLORS.grey 
                            : COLORS.white
                        } 
                      />
                    )}
                  </TouchableOpacity>
                </View>
              </>
            )}
          </KeyboardAvoidingView>
        </SafeAreaView>
      </Animated.View>
    </Modal>
  );
}