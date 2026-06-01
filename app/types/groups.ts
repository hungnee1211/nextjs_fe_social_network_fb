export interface Group {
  id: number;
  creatorId: number; // Trong sơ đồ là master_id / owner_id
  name: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface GroupMember {
  id: number;
  groupId: number;
  userId: number;
  role: 'admin' | 'member';
  joinedAt: string;
}

export interface GroupRequest {
  id: number;
  groupId: number;
  userId: number;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}