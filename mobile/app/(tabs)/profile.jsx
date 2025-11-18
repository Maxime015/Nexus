import { styles } from "@/assets/styles/profile.styles";
import { Loader } from "@/components/Loader";
import { COLORS } from "@/constants/colors";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { usePosts } from "@/hooks/usePosts";
import { useSignOut } from "@/hooks/useSignOut";
import { useApiClient, userApi } from "@/utils/api";
import { useAuth } from "@clerk/clerk-expo";
import { Ionicons } from "@expo/vector-icons";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Image } from "expo-image";
import { useEffect, useState } from "react";
import { FlatList, Keyboard, KeyboardAvoidingView, Modal, Platform, Text, TextInput, TouchableOpacity, TouchableWithoutFeedback, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Profile() {
  const { userId } = useAuth();
  const { handleSignOut } = useSignOut();
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  
  // Utiliser les hooks personnalisés pour les données
  const { currentUser, isLoading: userLoading } = useCurrentUser();
  const { posts, isLoading: postsLoading } = usePosts(currentUser?._id);
  
  const [editedProfile, setEditedProfile] = useState({
    fullname: currentUser?.fullname || "",
    bio: currentUser?.bio || "",
  });

  const [selectedPost, setSelectedPost] = useState(null);
  const api = useApiClient();
  const queryClient = useQueryClient();

  // Mettre à jour le formulaire d'édition quand l'utilisateur change
  useEffect(() => {
    if (currentUser) {
      setEditedProfile({
        fullname: currentUser.fullname || "",
        bio: currentUser.bio || "",
      });
    }
  }, [currentUser]);

  // Mutation pour mettre à jour le profil
  const updateProfileMutation = useMutation({
    mutationFn: (profileData) =>
      userApi.updateProfile(api, profileData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["authUser"] });
      setIsEditModalVisible(false);
    },
  });

  const handleSaveProfile = async () => {
    if (editedProfile.fullname.trim()) {
      updateProfileMutation.mutate(editedProfile);
    }
  };

  if (userLoading || postsLoading) return <Loader />;

  return (
    <SafeAreaView style={styles.container}>
    <View style={styles.container}>
      {/* header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.username}>{currentUser?.username}</Text>
        </View>
        <View style={styles.headerRight} />
      </View>
    
      <FlatList
        ListHeaderComponent={
          <>
            {/* Profile Info */}
            <View style={styles.profileInfo}>
              <View style={styles.avatarAndStats}>
                <View style={styles.avatarContainer}>
                  <Image 
                    source={currentUser?.image}
                    style={styles.avatar}
                    contentFit="cover"
                    transition={200}
                  />
                </View>
                <View style={styles.statsContainer}>
                  <View style={styles.statItem}>
                    <Text style={styles.statNumber}>{currentUser?.posts || 0}</Text>
                    <Text style={styles.statLabel}>Posts</Text>
                  </View>
                  <View style={styles.statItem}>
                    <Text style={styles.statNumber}>{currentUser?.followers || 0}</Text>
                    <Text style={styles.statLabel}>Followers</Text>
                  </View>
                  <View style={styles.statItem}>
                    <Text style={styles.statNumber}>{currentUser?.following || 0}</Text>
                    <Text style={styles.statLabel}>Following</Text>
                  </View>
                </View>
              </View>
              <Text style={[styles.name, { bottom: 6 }]}>{currentUser?.fullname}</Text>
              {currentUser?.bio && <Text style={styles.bio}>{currentUser.bio}</Text>}
              <View style={styles.actionButtons}>
                <TouchableOpacity 
                  onPress={() => setIsEditModalVisible(true)} 
                  style={styles.editButton}
                >
                  <Text style={styles.editButtonText}>Edit profile</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  onPress={handleSignOut} 
                  style={styles.shareButton}
                >
                  <Ionicons name="log-out-outline" size={21} color={COLORS.primary} />
                </TouchableOpacity>
              </View>
            </View>
            {(!posts || posts.length === 0) && <NoPostFound />}
          </>
        }
        data={posts}
        numColumns={3}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.gridItem} 
            onPress={() => setSelectedPost(item)}
          >
            <Image 
              source={item.image_url} 
              style={[styles.gridImage, { borderRadius: 8 }]} 
              contentFit="cover" 
              transition={200} 
            />
          </TouchableOpacity>
        )}
        showsVerticalScrollIndicator={false}
      />

      {/* Edit Profile Modal */}
      <Modal 
        visible={isEditModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setIsEditModalVisible(false)}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={styles.modalContainer}
          >
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Edit Profile</Text>
                <TouchableOpacity onPress={() => setIsEditModalVisible(false)}>
                  <Ionicons name="close" size={30} color={COLORS.white} />
                </TouchableOpacity>
              </View>

              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Name</Text>
                <TextInput 
                  style={styles.input} 
                  value={editedProfile.fullname}
                  onChangeText={(text) => setEditedProfile((prev) => ({...prev, fullname: text}))}
                  placeholderTextColor={COLORS.grey}
                  placeholder="Enter your name"
                />
              </View>
              
              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Bio</Text>
                <TextInput 
                  style={[styles.input, { height: 80 }]} 
                  value={editedProfile.bio}
                  onChangeText={(text) => setEditedProfile((prev) => ({...prev, bio: text}))}
                  multiline
                  numberOfLines={4}
                  placeholderTextColor={COLORS.grey}
                  placeholder="Tell us about yourself"
                />
              </View>
              
              <TouchableOpacity 
                style={[
                  styles.saveButton, 
                  updateProfileMutation.isPending && { opacity: 0.6 }
                ]} 
                onPress={handleSaveProfile}
                disabled={updateProfileMutation.isPending}
              >
                <Text style={styles.saveButtonText}>
                  {updateProfileMutation.isPending ? "Saving..." : "Save changes"}
                </Text>
              </TouchableOpacity>
            </View>
          </KeyboardAvoidingView>
        </TouchableWithoutFeedback>
      </Modal>

      {/* Selected Image Modal */}
      <Modal 
        visible={!!selectedPost}
        animationType="fade"
        transparent={true}
        onRequestClose={() => setSelectedPost(null)}
      >
        <View style={styles.modalBackdrop}>
          {selectedPost && (
            <View style={styles.postDetailContainer}>
              <View style={styles.postDetailHeader}>
                <TouchableOpacity onPress={() => setSelectedPost(null)}>
                  <Ionicons name="close" size={30} color={COLORS.white} />
                </TouchableOpacity>
              </View>
              <Image 
                source={selectedPost.image_url} 
                cachePolicy={"memory-disk"}
                style={styles.postDetailImage}
              />
            </View>
          )}
        </View>
      </Modal>
    </View>
  </SafeAreaView>
  );
}

function NoPostFound() {
  return (
    <View 
      style={{
        height: "100%",
        backgroundColor: COLORS.background,
        justifyContent: "center",
        alignItems: "center"
      }}
    >
      <Ionicons name="images-outline" size={48} color={COLORS.primary} />
      <Text style={{ fontSize: 20, color: COLORS.white, marginTop: 10 }}>
        No posts yet
      </Text>
    </View>
  );
}