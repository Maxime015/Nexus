// types/index.ts
export interface User {
  _id: string;
  clerk_id: string;
  username: string;
  fullname: string;
  email: string;
  bio?: string;
  image?: string;
  followers: number;
  following: number;
  posts: number;
  created_at: string;
}


export interface Comment {
  _id: string;
  user_id: string;
  post_id: string;
  content: string;
  created_at: string;
  user?: {
    fullname: string;
    image: string;
  };
}

export interface Post {
  _id: string;
  user_id: string;
  image_url: string;
  storage_id: string;
  caption: string;
  likes: number;
  comments: number;
  created_at: string;
  username?: string;
  user_image?: string;
  author?: {
    _id: string;
    username: string;
    image: string;
  };
  isLiked?: boolean;
  isBookmarked?: boolean;
}


export interface Notification {
  _id: string;
  receiver_id: string;
  sender_id: string;
  type: "like" | "comment" | "follow";
  post_id?: string;
  comment_id?: string;
  created_at: string;
  sender?: User;
  post?: Post;
  // Ajoutez cette propriété
  comment?: {
    content: string;
  };
}