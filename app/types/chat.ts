export interface ChatRoom {
  id: number;
  roomName?: string; // null nếu là chat đôi (2 người)
  isGroup: boolean;  // true nếu là group chat
  createdAt: string;
}

export interface ChatRoomMember {
  id: number;
  roomId: number;
  userId: number;
  joinedAt: string;
}

export interface Message {
  id: number;
  roomId: number;
  senderId: number;
  content: string;
  createdAt: string;
}