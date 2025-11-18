// PostComposer.tsx
import { useCreatePost } from "@/hooks/useCreatePost";
import { useUser } from "@clerk/clerk-expo";
import { Feather } from "@expo/vector-icons";
import { ActivityIndicator, Image, Text, TextInput, TouchableOpacity, View } from "react-native";
import { styles } from "../assets/styles/PostComposer.styles";

const PostComposer = () => {
  const {
    caption,
    setCaption,
    selectedImage,
    isCreating,
    pickImageFromGallery,
    takePhoto,
    removeImage,
    createPost,
  } = useCreatePost();

  const { user } = useUser();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image 
          source={{ uri: user?.imageUrl }} 
          style={styles.avatar} 
        />
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.textInput}
            placeholder="What's happening?"
            placeholderTextColor="#657786"
            multiline
            value={caption}
            onChangeText={setCaption}
            maxLength={280}
          />
        </View>
      </View>

      {selectedImage && (
        <View style={styles.imageContainer}>
          <View style={styles.imageWrapper}>
            <Image
              source={{ uri: selectedImage }}
              style={styles.image}
              resizeMode="cover"
            />
            <TouchableOpacity
              style={styles.removeButton}
              onPress={removeImage}
            >
              <Feather name="x" size={16} color="white" />
            </TouchableOpacity>
          </View>
        </View>
      )}

      <View style={styles.footer}>
        <View style={styles.actions}>
          <TouchableOpacity style={styles.actionButton} onPress={pickImageFromGallery}>
            <Feather name="image" size={20} color="#1DA1F2" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton} onPress={takePhoto}>
            <Feather name="camera" size={20} color="#1DA1F2" />
          </TouchableOpacity>
        </View>

        <View style={styles.postActions}>
          {caption.length > 0 && (
            <Text style={[
              styles.charCount,
              caption.length > 260 && styles.charCountWarning
            ]}>
              {280 - caption.length}
            </Text>
          )}

          <TouchableOpacity
            style={[
              styles.postButton,
              (caption.trim() || selectedImage) ? styles.postButtonActive : styles.postButtonDisabled
            ]}
            onPress={createPost}
            disabled={isCreating || !(caption.trim() || selectedImage)}
          >
            {isCreating ? (
              <ActivityIndicator size="small" color="white" />
            ) : (
              <Text style={[
                styles.postButtonText,
                (caption.trim() || selectedImage) ? styles.postButtonTextActive : styles.postButtonTextDisabled
              ]}>
                Post
              </Text>
              
            )}
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default PostComposer;