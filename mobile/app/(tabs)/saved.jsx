import { Loader } from "@/components/Loader";
import { bookmarkApi, useApiClient } from "@/utils/api";
import { Ionicons } from "@expo/vector-icons";
import { useQuery } from "@tanstack/react-query";
import { Image } from "expo-image";
import { useState } from "react";
import { FlatList, Modal, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from "../../assets/styles/saved.styles";
import { COLORS } from "../../constants/colors";

export default function Saved() {
  const api = useApiClient();
  
  const { data: bookmarkedPosts, isLoading, error } = useQuery({
    queryKey: ["bookmarks"],
    queryFn: () => bookmarkApi.getBookmarkedPosts(api),
    select: (response) => response.data,
  });

  // Correction : Supprimer le typage TypeScript
  const [selectedPost, setSelectedPost] = useState(null);

  if (isLoading) return <Loader />;
  if (error) {
    console.error("Error fetching bookmarks:", error);
    return <NoBookmarksFound />;
  }
  if (!bookmarkedPosts || bookmarkedPosts.length === 0) return <NoBookmarksFound />;

  return (
    <SafeAreaView style={styles.container}>
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Saved</Text>
          </View>

          {/* Saved Posts */}
          <FlatList
            data={bookmarkedPosts}
            keyExtractor={(item) => item._id}
            numColumns={3}
            contentContainerStyle={{
              padding: 8,
              paddingBottom: 60,
            }}
            columnWrapperStyle={{
              justifyContent: "space-between",
            }}
            renderItem={({ item: post }) => (
              <View style={{ width: "31.33%", padding: 1, marginBottom: 10 }}>
                <TouchableOpacity onPress={() => setSelectedPost(post)}>
                  <Image
                    source={post.image_url}
                    style={{ width: "100%", aspectRatio: 1, borderRadius: 8 }}
                    contentFit="cover"
                    transition={200}
                    cachePolicy="memory-disk"
                  />
                </TouchableOpacity>
              </View>
            )}
          />

          {/* Modal for Selected Post */}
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
                  {selectedPost.caption && (
                    <View style={styles.postDetailCaption}>
                      <Text style={styles.captionText}>{selectedPost.caption}</Text>
                    </View>
                  )}
                </View>
              )}
            </View>
          </Modal>
        </View>
    </SafeAreaView>
  );
}

function NoBookmarksFound() {
  return (
    <SafeAreaView style={styles.container}>
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: COLORS.background,
          }}
        >
          <Image
            source={require("../../assets/images/No result found.png")}
            style={{ width: 190, height: 190, bottom: 50 }}
          />
          <Text style={{ fontSize: 25, bottom: 36, color: COLORS.white }}>
            No Saved posts yet
          </Text>
        </View>
    </SafeAreaView>
  );
}