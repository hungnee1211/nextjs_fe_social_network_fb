export interface Story {
  id: number;
  userId: number;
  mediaUrl: string;
  mediaType: 'image' | 'video';
  createdAt: string;
  expiresAt: string; // Thường là +24h kể từ khi tạo
}

export interface StoryView {
  id: number;
  storyId: number;
  userId: number;
  viewedAt: string;
}

export interface StoryReaction {
  id: number;
  storyId: number;
  userId: number;
  reactionType: string;
  createdAt: string;
}