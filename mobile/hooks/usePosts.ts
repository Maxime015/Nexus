// usePosts.ts
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { postApi, useApiClient } from "../utils/api";

export const usePosts = (userId?: string) => {
  const api = useApiClient();
  const queryClient = useQueryClient();

  const queryKey = userId ? ["userPosts", userId] : ["feedPosts"];
  const queryFn = userId 
    ? () => postApi.getUserPosts(api, userId)
    : () => postApi.getFeedPosts(api);

  const {
    data: postsData,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey,
    queryFn,
    select: (response) => response.data,
  });

  const likePostMutation = useMutation({
    mutationFn: (postId: string) => postApi.toggleLike(api, postId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["feedPosts"] });
      if (userId) {
        queryClient.invalidateQueries({ queryKey: ["userPosts", userId] });
      }
    },
  });

  const deletePostMutation = useMutation({
    mutationFn: (postId: string) => postApi.deletePost(api, postId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["feedPosts"] });
      if (userId) {
        queryClient.invalidateQueries({ queryKey: ["userPosts", userId] });
      }
    },
  });

  const checkIsLiked = (post: any, currentUser: any) => {
    return post?.isLiked || false;
  };


const checkIsBookmarked = (post: any) => {
  return post?.isBookmarked || false;
};

  return {
    posts: postsData || [],
    isLoading,
    error,
    refetch,
    toggleLike: (postId: string) => likePostMutation.mutate(postId),
    deletePost: (postId: string) => deletePostMutation.mutate(postId),
    checkIsLiked,
    checkIsBookmarked,
  };
};