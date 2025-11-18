import { useCreatePost } from "@/hooks/useCreatePost";
import { useUser } from "@clerk/clerk-expo";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { useRef, useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from "../../assets/styles/create.styles";
import { COLORS } from "../../constants/colors";

export default function CreateScreen() {
  const router = useRouter();
  const { user } = useUser();
  const [showImageSourceModal, setShowImageSourceModal] = useState(false);

  const {
    caption,
    setCaption,
    selectedImage,
    isCreating,
    pickImageFromGallery,
    takePhoto,
    createPost,
    removeImage,
  } = useCreatePost();

  const scrollViewRef = useRef(null);

  const handleCaptionChange = (text) => {
    setCaption(text);
    setTimeout(() => {
      if (scrollViewRef.current) {
        scrollViewRef.current.scrollToEnd({ animated: false });
      }
    }, 100);
  };

  const handleShare = async () => {
    try {
      await createPost();
    } catch (error) {
      console.log("Error sharing post:", error);
    }
  };

  const handleClose = () => {
    removeImage();
    setCaption("");
    router.back();
  };

  const handleImageSourceSelect = (useCamera) => {
    setShowImageSourceModal(false);
    if (useCamera) {
      takePhoto();
    } else {
      pickImageFromGallery();
    }
  };

  // Écran de sélection de source d'image
  if (!selectedImage) {
    return ( 
      <SafeAreaView style={styles.container}>
        <View style={styles.container}>
          <View style={styles.header}>
            <TouchableOpacity onPress={() => router.back()}>
              <Ionicons name="arrow-back" size={26} color={COLORS.primary} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>New post</Text>
            <View style={{ width: 28 }} />
          </View>

          <View style={styles.emptyImageContainer}>
            <TouchableOpacity 
              style={[styles.imageSourceButton, { marginBottom: 20 }]} 
              onPress={() => handleImageSourceSelect(false)}
            >
              <Ionicons name="images-outline" size={48} color={COLORS.primary} />
              <Text style={styles.imageSourceText}>Choose from Gallery</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.imageSourceButton} 
              onPress={() => handleImageSourceSelect(true)}
            >
              <Ionicons name="camera-outline" size={48} color={COLORS.primary} />
              <Text style={styles.imageSourceText}>Take a Photo</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.container}
        keyboardVerticalOffset={Platform.OS === "ios" ? 100 : 0}
      >
        <View style={styles.contentContainer}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity 
              onPress={handleClose}
              disabled={isCreating}
            >
              <Ionicons 
                name="close-outline" 
                size={28} 
                color={isCreating ? COLORS.grey : COLORS.white} 
              />
            </TouchableOpacity>
            <View style={{ width: 28, marginRight: 15 }} />
            <Text style={styles.headerTitle}>New Post</Text>
            <TouchableOpacity 
              style={[styles.shareButton, isCreating && styles.shareButtonDisabled]}
              disabled={isCreating || !selectedImage}  
              onPress={handleShare}
            >
              {isCreating ? (
                <ActivityIndicator size="small" color={COLORS.primary} />
              ) : (
                <Text style={styles.shareText}>Share</Text>
              )}
            </TouchableOpacity>
          </View>
          
          <ScrollView
            ref={scrollViewRef}
            contentContainerStyle={styles.scrollContent}
            bounces={false}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={true}
            keyboardDismissMode="interactive"
          > 
            {/* Image section */}
            <View style={[styles.content, isCreating && styles.contentDisabled]}>
              <View style={styles.imageSection}>
                <Image
                  source={selectedImage}
                  style={styles.previewImage} 
                  contentFit="cover" 
                  transition={200} 
                />

                <View style={styles.changeImageButtonsContainer}>
                  <TouchableOpacity 
                    style={styles.changeImageButton}
                    onPress={pickImageFromGallery}
                    disabled={isCreating}
                  >
                    <Ionicons name="images-outline" size={20} color={COLORS.white} />
                    <Text style={styles.changeImageText}>Gallery</Text>
                  </TouchableOpacity>

                  <TouchableOpacity 
                    style={styles.changeImageButton}
                    onPress={takePhoto}
                    disabled={isCreating}
                  >
                    <Ionicons name="camera-outline" size={20} color={COLORS.white} />
                    <Text style={styles.changeImageText}>Camera</Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* Caption */}
              <View style={styles.inputSection}>
                <View style={styles.captionContainer}>
                  <Image
                    source={user?.imageUrl}
                    style={styles.userAvatar}
                    contentFit="cover"
                    transition={200}
                  />
                  <TextInput
                    style={styles.captionInput} 
                    placeholder="Write a caption.."
                    placeholderTextColor={COLORS.grey}
                    multiline
                    value={caption}
                    onChangeText={handleCaptionChange}
                    editable={!isCreating}
                    maxLength={280}
                  />
                </View>
              </View>
            </View>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}