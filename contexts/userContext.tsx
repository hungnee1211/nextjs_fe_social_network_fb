"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

// Định nghĩa Interface User chuẩn chỉnh của hệ thống
export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone?: string;
  avatarUrl?: string;
  description?: string;
  isOnline: boolean;
  lastSeen?: string; 
  createdAt: string; 
  updatedAt: string; 
}

interface UserContextType {
  user: User | null;
  loading: boolean;
  refreshUser: () => Promise<void>;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: any }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchUserProfile = async () => {
    try {
      setLoading(true);
      // Gọi API một lần duy nhất bằng HttpOnly Cookie
      const res = await axios.get<User>("http://localhost:3001/users/me", {
        withCredentials: true,
      });
      setUser(res.data);
    } catch (error) {
      console.error("Lỗi khi lấy thông tin user tập trung:", error);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserProfile();
  }, []);

  return (
    <UserContext.Provider value={{ user, loading, refreshUser: fetchUserProfile }}>
      {children}
    </UserContext.Provider>
  );
};

// Custom hook để các component con lôi ra dùng cực nhanh
export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser phải được đặt bên trong một UserProvider");
  }
  return context;
};