"use client";

import React from "react";
import { 
  Users, 
  History, 
  Bookmark, 
  Clapperboard, 
  Store, 
  ChevronDown,
  Sparkles
} from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useUser } from "@/contexts/userContext";



// Mock dữ liệu cho phần "Lối tắt của bạn" (Shortcuts)
const shortcutsMock = [
  { id: 1, name: "Tuyển Dụng IT Intern - Fresher", img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=50&h=50&fit=crop" },
  { id: 2, name: "Mini Golf FRVR", img: "https://images.unsplash.com/photo-1593111774240-d529f12cf4bb?w=50&h=50&fit=crop" },
  { id: 3, name: "Chop.io", img: "https://images.unsplash.com/photo-1560169897-fc0cdbdfa4d5?w=50&h=50&fit=crop" },
  { id: 4, name: "Đề Thi UTC", img: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=50&h=50&fit=crop" },
  { id: 5, name: "Cộng đồng Sinh Viên IT", img: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=50&h=50&fit=crop" },
];

export default function LeftSidebar() {

  const { user, loading } = useUser();

  const defaultAvatar = "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&h=80&fit=crop&crop=face";

  return (
    <aside className="w-[360px] h-[calc(100vh-56px)] fixed left-0 top-14 bg-[#F0F2F5] hidden xl:block select-none px-2 py-3">
      <ScrollArea className="h-full pr-2">
        
        {/* PHẦN MENU CHÍNH */}
        <div className="space-y-0.5">
          
          {/* 1. Profile Người dùng */}
          <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-200/70 cursor-pointer transition duration-150">
            {loading ? (
              <div className="w-9 h-9 rounded-full bg-gray-300 animate-pulse" />
            ) : (
              <Avatar className="w-9 h-9 border border-gray-300">
                <AvatarImage src={user?.avatarUrl || defaultAvatar} alt={user?.name} className="object-cover" />
                <AvatarFallback>U</AvatarFallback>
              </Avatar>
            )}
            <span className="font-semibold text-[15px] text-gray-900 truncate">
              {loading ? "Đang tải..." : user?.name}
            </span>
          </div>

          {/* 2. Meta AI */}
          <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-200/70 cursor-pointer transition duration-150">
            <div className="w-9 h-9 flex items-center justify-center rounded-full bg-gradient-to-tr from-purple-500 via-pink-500 to-blue-500 text-white">
              <Sparkles className="w-5 h-5 fill-current" />
            </div>
            <span className="font-semibold text-[15px] text-gray-900">Meta AI</span>
          </div>

          {/* 3. Bạn bè */}
          <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-200/70 cursor-pointer transition duration-150">
            <div className="w-9 h-9 flex items-center justify-center text-blue-500">
              <Users className="w-7 h-7" />
            </div>
            <span className="font-semibold text-[15px] text-gray-900">Bạn bè</span>
          </div>

          {/* 4. Nhóm */}
          <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-200/70 cursor-pointer transition duration-150">
            <div className="w-9 h-9 flex items-center justify-center text-blue-600">
              <div className="bg-blue-500 p-1.5 rounded-full text-white">
                <Users className="w-4 h-4" />
              </div>
            </div>
            <span className="font-semibold text-[15px] text-gray-900">Nhóm</span>
          </div>

          {/* 5. Kỷ niệm */}
          <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-200/70 cursor-pointer transition duration-150">
            <div className="w-9 h-9 flex items-center justify-center text-blue-400">
              <History className="w-6 h-6" />
            </div>
            <span className="font-semibold text-[15px] text-gray-900">Kỷ niệm</span>
          </div>

          {/* 6. Đã lưu */}
          <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-200/70 cursor-pointer transition duration-150">
            <div className="w-9 h-9 flex items-center justify-center text-purple-600">
              <Bookmark className="w-6 h-6 fill-current" />
            </div>
            <span className="font-semibold text-[15px] text-gray-900">Đã lưu</span>
          </div>

          {/* 7. Thước phim (Reels) */}
          <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-200/70 cursor-pointer transition duration-150">
            <div className="w-9 h-9 flex items-center justify-center text-orange-500">
              <Clapperboard className="w-6 h-6" />
            </div>
            <span className="font-semibold text-[15px] text-gray-900">Thước phim</span>
          </div>

          {/* 8. Marketplace */}
          <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-200/70 cursor-pointer transition duration-150">
            <div className="w-9 h-9 flex items-center justify-center text-blue-500">
              <Store className="w-6 h-6" />
            </div>
            <span className="font-semibold text-[15px] text-gray-900">Marketplace</span>
          </div>

          {/* 9. Xem thêm */}
          <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-200/70 cursor-pointer transition duration-150">
            <div className="w-9 h-9 flex items-center justify-center bg-gray-300/70 rounded-full text-black">
              <ChevronDown className="w-5 h-5" />
            </div>
            <span className="font-semibold text-[15px] text-gray-900">Xem thêm</span>
          </div>
        </div>

        {/* ĐƯỜNG PHÂN CÁCH */}
        <hr className="my-2 border-gray-300 mx-2" />

        {/* PHẦN LỐI TẮT CỦA BẠN */}
        <div>
          <div className="px-2 py-1 flex items-center justify-between text-gray-600 font-semibold text-[16px]">
            <span>Lối tắt của bạn</span>
          </div>

          <div className="space-y-0.5 mt-1">
            {shortcutsMock.map((item) => (
              <div 
                key={item.id} 
                className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-200/70 cursor-pointer transition duration-150 group"
              >
                <img 
                  src={item.img} 
                  alt={item.name} 
                  className="w-9 h-9 rounded-lg object-cover shadow-sm"
                />
                <span className="text-[15px] text-gray-800 font-medium line-clamp-2 flex-1 group-hover:text-black">
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        </div>

      </ScrollArea>
    </aside>
  );
}