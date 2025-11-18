import { styles } from '@/assets/styles/profile.styles'
import { Loader } from '@/components/Loader'
import { COLORS } from '@/constants/colors'
import { postApi, useApiClient, userApi } from '@/utils/api'
import { Ionicons } from '@expo/vector-icons'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Image } from 'expo-image'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { useState } from 'react'
import { FlatList, Modal, Pressable, ScrollView, Text, TouchableOpacity, View } from 'react-native'

export default function UserProfileScreen() {
    const { id } = useLocalSearchParams()
    const router = useRouter()
    const api = useApiClient()
    const queryClient = useQueryClient()

    // Récupérer le profil utilisateur
    const { data: profileData, isLoading: profileLoading } = useQuery({
        queryKey: ['userProfile', id],
        queryFn: () => userApi.getUserProfile(api, id),
        select: (response) => response.data.user,
        enabled: !!id,
    })

    // Récupérer les posts de l'utilisateur
    const { data: postsData, isLoading: postsLoading } = useQuery({
        queryKey: ['userPosts', id],
        queryFn: () => postApi.getUserPosts(api, id),
        select: (response) => response.data,
        enabled: !!id,
    })

    // Vérifier si on suit l'utilisateur
    const { data: isFollowingData, isLoading: followingLoading } = useQuery({
        queryKey: ['isFollowing', id],
        queryFn: () => userApi.isFollowing(api, id),
        select: (response) => response.data.isFollowing,
        enabled: !!id,
    })

    // Mutation pour follow/unfollow
    const toggleFollowMutation = useMutation({
        mutationFn: () => userApi.toggleFollow(api, id),
        onSuccess: () => {
            // Invalider les queries concernées
            queryClient.invalidateQueries({ queryKey: ['isFollowing', id] })
            queryClient.invalidateQueries({ queryKey: ['userProfile', id] })
            queryClient.invalidateQueries({ queryKey: ['authUser'] })
        },
    })

    const [selectedPost, setSelectedPost] = useState(null)

    const handleBack = () => {
        if (router.canGoBack()) router.back()
        else router.push("/(tabs)")
    }

    const handleToggleFollow = () => {
        toggleFollowMutation.mutate()
    }

    if (profileLoading || postsLoading || followingLoading) return <Loader />

    const profile = profileData
    const posts = postsData || []
    const isFollowing = isFollowingData || false

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={handleBack}>
                    <Ionicons name="arrow-back" size={24} color={COLORS.white} />
                </TouchableOpacity>
                <Text style={[styles.headerTitle, { right: 100 }]}>{profile?.username}</Text>
                <View style={{ width: 24 }} />
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.profileInfo}>
                    <View style={styles.avatarAndStats}>
                        {/* avatar */}
                        <Image 
                            source={profile?.image} 
                            style={styles.avatar} 
                            contentFit="cover" 
                            cachePolicy={"memory-disk"} 
                        />
                        {/* stats */}
                        <View style={styles.statsContainer}>
                            <View style={styles.statItem}>
                                <Text style={styles.statNumber}>{profile?.posts || 0}</Text>
                                <Text style={styles.statLabel}>Posts</Text>
                            </View>
                            <View style={styles.statItem}>
                                <Text style={styles.statNumber}>{profile?.followers || 0}</Text>
                                <Text style={styles.statLabel}>Followers</Text>
                            </View>
                            <View style={styles.statItem}>
                                <Text style={styles.statNumber}>{profile?.following || 0}</Text>
                                <Text style={styles.statLabel}>Following</Text>
                            </View>
                        </View>
                    </View>

                    <Text style={[styles.name]}>{profile?.fullname}</Text>
                    {profile?.bio && <Text style={styles.bio}>{profile.bio}</Text>}
                    
                    <Pressable 
                        style={[styles.followButton, isFollowing && styles.followingButton]}
                        onPress={handleToggleFollow}
                        disabled={toggleFollowMutation.isPending}
                    >
                        <Text style={[styles.followButtonText, isFollowing && styles.followingButtonText]}>
                            {toggleFollowMutation.isPending ? "..." : (isFollowing ? "Following" : "Follow")}
                        </Text>
                    </Pressable>
                </View>

                <View style={styles.postsGrid}>
                    {posts.length === 0 ? (
                        <View style={styles.noPostsContainer}>
                            <Ionicons name="images-outline" size={48} color={COLORS.grey} />
                            <Text style={styles.noPostsText}>No posts yet</Text>
                        </View>
                    ) : (
                        <FlatList 
                            data={posts} 
                            numColumns={3} 
                            scrollEnabled={false} 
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
                                        cachePolicy={"memory-disk"} 
                                    />
                                </TouchableOpacity>
                            )}
                            keyExtractor={(item) => item._id}
                        />
                    )}
                </View>
            </ScrollView>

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
    )
}