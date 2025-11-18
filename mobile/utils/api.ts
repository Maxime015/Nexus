// api.ts
import { useAuth } from "@clerk/clerk-expo";
import axios, { AxiosInstance } from "axios";

const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL;
// ! 🔥 localhost api would not work on your actual physical device
// const API_BASE_URL = "http://localhost:5001/api";

// this will basically create an authenticated api, pass the token into our headers
export const createApiClient = (getToken: () => Promise<string | null>): AxiosInstance => {
  const api = axios.create({ baseURL: API_BASE_URL });

  api.interceptors.request.use(async (config) => {
    const token = await getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  return api;
};

export const useApiClient = (): AxiosInstance => {
  const { getToken } = useAuth();
  return createApiClient(getToken);
};

export const userApi = {
  syncUser: (api: AxiosInstance) => api.post("/users/sync"),
  getCurrentUser: (api: AxiosInstance) => api.get("/users/me"),
  getUserProfile: (api: AxiosInstance, userId: string) => api.get(`/users/profile/${userId}`),
  updateProfile: (api: AxiosInstance, data: { fullname: string; bio?: string }) => 
    api.put("/users/profile", data),
  isFollowing: (api: AxiosInstance, followingId: string) => 
    api.get(`/users/is-following/${followingId}`),
  toggleFollow: (api: AxiosInstance, followingId: string) => 
    api.post("/users/toggle-follow", { followingId }),
};

export const postApi = {
  createPost: (api: AxiosInstance, data: FormData) => api.post("/posts", data),
  getFeedPosts: (api: AxiosInstance) => api.get("/posts/feed"),
  getUserPosts: (api: AxiosInstance, userId?: string) => 
    api.get(userId ? `/posts/user/${userId}` : "/posts/user"),
  deletePost: (api: AxiosInstance, postId: string) => api.delete(`/posts/${postId}`),
  toggleLike: (api: AxiosInstance, postId: string) => 
    api.post("/posts/toggle-like", { postId }),
};

export const commentApi = {
  addComment: (api: AxiosInstance, data: { content: string; postId: string }) =>
    api.post("/comments", data),
  getComments: (api: AxiosInstance, postId: string) => 
    api.get(`/comments/${postId}`),
};

export const bookmarkApi = {
  toggleBookmark: (api: AxiosInstance, postId: string) => 
    api.post("/bookmarks/toggle", { postId }),
  getBookmarkedPosts: (api: AxiosInstance) => api.get("/bookmarks"),
};

export const notificationApi = {
  getNotifications: (api: AxiosInstance) => api.get("/notifications"),
};

