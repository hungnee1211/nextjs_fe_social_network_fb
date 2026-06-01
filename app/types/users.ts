export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone?: string;
  avatarUrl?: string;
  description?: string;
  isOnline: boolean;
  lastSeen?: string; // ISO String
  createdAt: string; // ISO String
  updatedAt: string; // ISO String
}

// Dùng cho API Response khi cần ẩn thông tin nhạy cảm
export type UserPublicInfo = Pick<User, 'id' | 'name' | 'username' | 'avatarUrl' | 'description' | 'isOnline'>;