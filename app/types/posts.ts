export interface Post {
  id: number;
  userId: number;
  groupId?: number; // null nếu là bài viết cá nhân
  content?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PostImage {
  id: number;
  postId: number;
  imageUrl: string;
}


export interface PostReaction {
  id: number;
  postId: number;
  userId: number;
  reactionType: 'like' | 'love' | 'haha' | 'wow' | 'sad' | 'angry';
  createdAt: string;
}

export interface Comment {
  id: number;
  postId: number;
  userId: number;
  parentId?: number; // Dùng cho tính năng reply comment (bình luận phân cấp)
  content: string;
  createdAt: string;
}


export interface PostShare {
  id: number;
  postId: number;
  userId: number;
  sharedContent?: string;
  createdAt: string;
}

export interface SavedPost {
  id: number;
  postId: number;
  userId: number;
  savedAt: string;
}