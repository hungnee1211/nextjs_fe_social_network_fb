"use client";

import React from "react";
import {
  Video,
  ImagePlus,
  Smile,
  Plus,
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import PostCard, { Post } from "@/components/post/post-card";
import { useUser } from "@/contexts/userContext";


const storiesMock = [
  {
    id: 2,
    userName: "Nguyễn Thuỳ Dung",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100",
    bg: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=300",
  },
  {
    id: 3,
    userName: "Mai Xuân Anh",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
    bg: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300",
  },
];

const postsMock: Post[] = [
  {
    id: 101,
    authorName: "M-TP",
    authorAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100",
    isVerified: true,
    timeString: "22 phút",
    content: "Nghe nói hơn 20.000.000 views cho COME MY WAY rồi đóoooo 🔥🔥🔥",
    mediaUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800",
    likesCount: "20K",
    commentsCount: 845,
    sharesCount: 120,
  },
];

export default function MainFeed() {
  // Lấy dữ liệu user và trạng thái loading từ Provider toàn cục
  const { user, loading } = useUser();

  const defaultAvatar = "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80";

  const firstName = user?.name?.split(" ").pop() || "Bạn";

  return (
    <div className="w-full max-w-[680px] mx-auto py-4 px-2 space-y-4">

      {/* STORIES */}
      <div className="flex gap-2 overflow-x-auto scrollbar-none select-none">
        <div className="w-[112px] h-[200px] flex-shrink-0 bg-white rounded-xl overflow-hidden border shadow-sm cursor-pointer group">
          <div className="flex-1 h-[148px] overflow-hidden">
            <img
              src={user?.avatarUrl || defaultAvatar}
              alt=""
              className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
            />
          </div>

          <div className="relative h-[52px] flex items-center justify-center bg-white">
            <div className="absolute -top-4 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center border-4 border-white shadow-sm">
              <Plus className="w-5 h-5 stroke-[3]" />
            </div>

            <span className="text-sm font-semibold text-gray-900 pt-3">
              Tạo tin
            </span>
          </div>
        </div>

        {storiesMock.map((story) => (
          <div
            key={story.id}
            className="w-[112px] h-[200px] rounded-xl overflow-hidden relative flex-shrink-0 cursor-pointer group"
          >
            <img
              src={story.bg}
              alt=""
              className="w-full h-full object-cover group-hover:scale-105 transition duration-300 brightness-95"
            />

            <img
              src={story.avatar}
              alt=""
              className="absolute top-3 left-3 w-9 h-9 rounded-full border-[3px] border-blue-600 object-cover"
            />

            <span className="absolute bottom-2 left-2 right-2 text-white text-sm font-semibold line-clamp-2 leading-tight drop-shadow-md">
              {story.userName}
            </span>
          </div>
        ))}
      </div>

      {/* CREATE POST */}
      <div className="bg-white rounded-xl border shadow-sm p-3 space-y-3">
        <div className="flex gap-2 items-center">
          <Avatar className="w-10 h-10 border border-gray-100">
            <AvatarImage src={user?.avatarUrl || defaultAvatar} className="object-cover" />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>

          <button className="flex-1 h-10 bg-[#F0F2F5] hover:bg-[#E4E6E9] transition rounded-full text-left px-4 text-gray-500 text-[15px]">
            {loading
              ? "Đang tải..."
              : `${firstName} ơi, bạn đang nghĩ gì thế?`}
          </button>
        </div>

        <hr className="border-gray-200" />

        <div className="flex justify-between text-gray-600 font-semibold text-[14px]">
          <button className="flex-1 flex items-center justify-center gap-2 py-2 hover:bg-gray-100 rounded-lg transition">
            <Video className="text-red-500 w-6 h-6" />
            <span>Video trực tiếp</span>
          </button>

          <button className="flex-1 flex items-center justify-center gap-2 py-2 hover:bg-gray-100 rounded-lg transition">
            <ImagePlus className="text-green-500 w-6 h-6" />
            <span>Ảnh/video</span>
          </button>

          <button className="flex-1 flex items-center justify-center gap-2 py-2 hover:bg-gray-100 rounded-lg transition">
            <Smile className="text-yellow-500 w-6 h-6" />
            <span>Cảm xúc</span>
          </button>
        </div>
      </div>

      {/* POSTS */}
      <div className="space-y-4">
        {postsMock.map((post) => (
          <PostCard
            key={post.id}
            post={post}
          />
        ))}
      </div>
    </div>
  );
}