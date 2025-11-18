// useCreatePost.ts
import { useMutation, useQueryClient } from "@tanstack/react-query";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import { Alert } from "react-native";
import { useApiClient } from "../utils/api";

export const useCreatePost = () => {
  const [caption, setCaption] = useState("");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const api = useApiClient();
  const queryClient = useQueryClient();

  const createPostMutation = useMutation({
    mutationFn: async (postData: { caption: string; imageUri?: string }) => {
      const formData = new FormData();

      // Ajouter le caption s'il existe
      if (postData.caption && postData.caption.trim()) {
        formData.append("caption", postData.caption.trim());
      }

      // Ajouter l'image si elle existe
      if (postData.imageUri) {
        try {
          // Extraire l'extension du fichier
          const uriParts = postData.imageUri.split(".");
          const fileType = uriParts[uriParts.length - 1].toLowerCase();

          const mimeTypeMap: Record<string, string> = {
            jpg: "image/jpeg",
            jpeg: "image/jpeg",
            png: "image/png",
            gif: "image/gif",
            webp: "image/webp",
          };
          const mimeType = mimeTypeMap[fileType] || "image/jpeg";

          // Créer l'objet fichier pour FormData
          const fileObject = {
            uri: postData.imageUri,
            name: `post_${Date.now()}.${fileType}`,
            type: mimeType,
          } as any;

          formData.append("image", fileObject);
        } catch (error) {
          console.warn("Error preparing image:", error);
          throw new Error("Failed to prepare image for upload");
        }
      }

      console.log("Sending post data:", {
        caption: postData.caption,
        hasImage: !!postData.imageUri
      });

      return api.post("/posts", formData, {
        headers: { 
          "Content-Type": "multipart/form-data",
        },
        timeout: 30000, // 30 secondes timeout
      });
    },
    onSuccess: (response) => {
      console.log("Post created successfully:", response.data);
      setCaption("");
      setSelectedImage(null);
      // Invalider les queries pour rafraîchir les données
      queryClient.invalidateQueries({ queryKey: ["feedPosts"] });
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      Alert.alert("Success", "Post created successfully!");
    },
    onError: (error: any) => {
      console.warn("Create post error details:", {
        status: error.response?.status,
        data: error.response?.data,
        message: error.message
      });
      
      const errorMessage = error.response?.data?.error || 
                          error.message || 
                          "Failed to create post. Please try again.";
      
      Alert.alert("Error", errorMessage);
    },
  });

  const handleImagePicker = async (useCamera: boolean = false) => {
    try {
      const permissionResult = useCamera
        ? await ImagePicker.requestCameraPermissionsAsync()
        : await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (permissionResult.status !== "granted") {
        const source = useCamera ? "camera" : "photo library";
        Alert.alert("Permission needed", `Please grant permission to access your ${source}`);
        return;
      }

      const pickerOptions: ImagePicker.ImagePickerOptions = {
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
      };

      const result = useCamera
        ? await ImagePicker.launchCameraAsync(pickerOptions)
        : await ImagePicker.launchImageLibraryAsync(pickerOptions);

      if (!result.canceled && result.assets && result.assets[0]) {
        setSelectedImage(result.assets[0].uri);
      }
    } catch (error) {
      console.warn("Image picker error:", error);
      Alert.alert("Error", "Failed to pick image. Please try again.");
    }
  };

  const createPost = () => {
    // Validation
    if (!caption.trim() && !selectedImage) {
      Alert.alert("Empty Post", "Please write something or add an image before posting!");
      return;
    }

    if (caption.length > 280) {
      Alert.alert("Caption too long", "Caption must be 280 characters or less.");
      return;
    }

    const postData: { caption: string; imageUri?: string } = {
      caption: caption.trim(),
    };

    if (selectedImage) {
      postData.imageUri = selectedImage;
    }

    console.log("Creating post with data:", postData);
    createPostMutation.mutate(postData);
  };

  return {
    caption,
    setCaption,
    selectedImage,
    isCreating: createPostMutation.isPending,
    pickImageFromGallery: () => handleImagePicker(false),
    takePhoto: () => handleImagePicker(true),
    removeImage: () => setSelectedImage(null),
    createPost,
  };
};