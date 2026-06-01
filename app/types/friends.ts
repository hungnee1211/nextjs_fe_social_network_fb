export interface Friend {
  id: number;
  requesterId: number;
  receiverId: number;
  status: 'pending' | 'accepted' | 'declined' | 'blocked'; 
  createdAt: string;
  acceptedAt?: string;
}