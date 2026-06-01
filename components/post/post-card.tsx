"use client";

import {
  Globe,
  Heart,
  MessageCircle,
  MoreHorizontal,
  Share2,
  ThumbsUp,
  X,
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export interface Post {
  id: number;
  authorName: string;
  authorAvatar: string;
  isVerified?: boolean;
  timeString: string;
  content: string;
  mediaUrl?: string;
  likesCount: string;
  commentsCount: number;
  sharesCount: number;
}

interface PostCardProps {
  post: Post;
}

export default function PostCard({
  post,
}: PostCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 pt-3 pb-2 space-y-3">
      {/* Header */}
      <div className="flex items-center justify-between px-3">
        <div className="flex items-center gap-2">
          <Avatar className="w-10 h-10 border border-gray-100">
            <AvatarImage
              src={post.authorAvatar}
              className="object-cover"
            />
            <AvatarFallback>P</AvatarFallback>
          </Avatar>

          <div>
            <div className="flex items-center gap-1">
              <span className="font-semibold text-[15px] text-gray-900 hover:underline cursor-pointer">
                {post.authorName}
              </span>

              {post.isVerified && (
                <span className="w-3.5 h-3.5 bg-[#1877F2] rounded-full flex items-center justify-center text-white text-[8px] font-bold">
                  ✓
                </span>
              )}
            </div>

            <div className="flex items-center gap-1 text-gray-500 text-[13px]">
              <span>{post.timeString}</span>
              <span>•</span>
              <Globe className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="w-8 h-8 rounded-full"
          >
            <MoreHorizontal className="w-5 h-5" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="w-8 h-8 rounded-full"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="px-3 text-[15px] text-gray-900 whitespace-pre-wrap">
        {post.content}
      </div>

      {/* Media */}
      {post.mediaUrl && (
        <div className="w-full bg-black flex items-center justify-center overflow-hidden">
          <img
            src={post.mediaUrl}
            alt="post"
            className="w-full h-auto object-cover"
          />
        </div>
      )}

      {/* Stats */}
      <div className="px-3 flex items-center justify-between text-gray-500 text-[14px]">
        <div className="flex items-center gap-1">
          <div className="flex -space-x-1">
            <div className="w-[18px] h-[18px] bg-[#1877F2] rounded-full flex items-center justify-center text-white">
              <ThumbsUp className="w-3 h-3 fill-current" />
            </div>

            <div className="w-[18px] h-[18px] bg-[#F3425F] rounded-full flex items-center justify-center text-white">
              <Heart className="w-3 h-3 fill-current" />
            </div>
          </div>

          <span>{post.likesCount}</span>
        </div>

        <div className="flex gap-3">
          <span>{post.commentsCount} bình luận</span>
          <span>{post.sharesCount} lượt chia sẻ</span>
        </div>
      </div>

      <hr className="border-gray-200 mx-3" />

      {/* Actions */}
      <div className="px-2 flex items-center justify-between text-gray-600 font-semibold text-[14px]">
        <button className="flex items-center justify-center gap-2 flex-1 py-2 rounded-lg hover:bg-gray-100">
          <ThumbsUp className="w-5 h-5" />
          <span>Thích</span>
        </button>

        <button className="flex items-center justify-center gap-2 flex-1 py-2 rounded-lg hover:bg-gray-100">
          <MessageCircle className="w-5 h-5" />
          <span>Bình luận</span>
        </button>

        <button className="flex items-center justify-center gap-2 flex-1 py-2 rounded-lg hover:bg-gray-100">
          <Share2 className="w-5 h-5" />
          <span>Chia sẻ</span>
        </button>
      </div>
    </div>
  );
}