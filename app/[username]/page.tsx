"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { 
  Plus, 
  PenLine, 
  ChevronDown, 
  Camera, 
  MoreHorizontal, 
  MapPin, 
  Heart, 
  GraduationCap,
  Video,
  ImagePlus,
  Flag,
  MessageCircle
} from "lucide-react";
import { useUser } from "@/contexts/userContext";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import PostCard from "@/components/post/post-card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Mock danh sách những người bạn có thể biết (Dữ liệu từ bảng friends / users)
const suggestedFriendsMock = [
  { id: 1, name: "Xuân Hải", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150", mutual: 2 },
  { id: 2, name: "Lỗ Nguyễn Thành", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150", mutual: 3 },
  { id: 3, name: "Lưu Lại Tâm", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150", mutual: 1 },
  { id: 4, name: "Nguyễn Thành Đạt", avatar: "", mutual: 4 },
  { id: 5, name: "Đỗ Xuân Mạnh", avatar: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=150", followers: "171 người theo dõi" },
];

// Mock bài viết của riêng User này (Từ bảng posts lọc theo user_id)
const myPostsMock = [
  {
    id: 201,
    authorName: "Hưng Mai Xuân",
    authorAvatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100",
    isVerified: false,
    timeString: "Vừa xong",
    content: "Đang hoàn thiện giao diện trang cá nhân giống hệ thống cũ 🚀🔥",
    likesCount: "12",
    commentsCount: 2,
    sharesCount: 0,
  }
];

export default function ProfilePage() {
  const params = useParams();
  const urlUsername = params.username as string; // Lấy ra chuỗi username từ URL (ví dụ: hungmaixuan)
  
  const { user: currentUser, loading: contextLoading } = useUser();
  const [profileData, setProfileData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("tat-ca");

  const defaultAvatar = "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop";
  const defaultCover = "https://images.unsplash.com/photo-1719937226656-251f0c2a59f5?w=1200&h=400&fit=crop";

  // Kiểm tra xem trang này có phải là trang của chính tài khoản đang đăng nhập không
  const isMe = currentUser?.username === urlUsername;

  useEffect(() => {
    if (!urlUsername) return;

    const fetchProfile = async () => {
      try {
        if (isMe) {
          // Nếu là chính mình, lôi luôn dữ liệu từ Context ra xài, đỡ gọi API backend
          setProfileData(currentUser);
        } else {
          // Nếu là username của người khác, gọi API Backend lấy info của user đó ở đây
          // Tạm thời hiển thị tên lấy từ URL, avatar mặc định
          setProfileData({
            name: urlUsername,
            username: urlUsername,
            avatarUrl: "",
            description: "Người dùng hệ thống"
          }); 
        }
      } catch (err) {
        console.error("Lỗi fetch profile:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [urlUsername, currentUser, isMe]);

  if (contextLoading || loading) {
    return (
      <div className="w-full min-h-screen bg-[#F0F2F5] flex items-center justify-center">
        <div className="text-gray-500 font-medium">Đang tải trang cá nhân...</div>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-[#F0F2F5] pb-8 select-none">
      
      {/* KHU VỰC ĐẦU TRANG: Ảnh bìa & Ảnh đại diện */}
      <div className="w-full bg-white shadow-sm">
        <div className="max-w-[1250px] mx-auto xl:px-8">
          
          {/* 1. Ảnh bìa (Cover Image) */}
          <div className="relative w-full h-[200px] md:h-[350px] bg-gray-200 rounded-b-xl overflow-hidden group">
            <img src={defaultCover} alt="Cover" className="w-full h-full object-cover" />
            {isMe && (
              <button className="absolute bottom-4 right-4 bg-white hover:bg-gray-100 text-black px-4 py-2 rounded-lg font-semibold text-[14px] shadow-md flex items-center gap-2 transition">
                <Camera className="w-5 h-5" />
                <span className="hidden md:inline">Chỉnh sửa ảnh bìa</span>
              </button>
            )}
          </div>

          {/* 2. Thông tin chi tiết Avatar & Tên nút bấm */}
          <div className="px-4 pb-4 border-b border-gray-200 flex flex-col md:flex-row items-center md:items-end justify-between gap-4 -mt-8 md:-mt-10 relative z-10">
            <div className="flex flex-col md:flex-row items-center md:items-end gap-6 text-center md:text-left">
              
              {/* Vòng tròn Avatar */}
              <div className="relative w-[168px] h-[168px] rounded-full border-4 border-white bg-white shadow-lg overflow-hidden group">
                <Avatar className="w-full h-full">
                  <AvatarImage src={profileData?.avatarUrl || defaultAvatar} className="object-cover w-full h-full" />
                  <AvatarFallback className="text-2xl">U</AvatarFallback>
                </Avatar>
                {isMe && (
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 cursor-pointer transition duration-200">
                    <Camera className="w-8 h-8 text-white" />
                  </div>
                )}
              </div>

              {/* Tên và số bạn bè */}
              <div className="mb-2">
                <h1 className="text-[32px] font-bold text-gray-900 leading-tight">
                  {profileData?.name || urlUsername}
                </h1>
                <p className="text-gray-500 font-semibold text-[15px] hover:underline cursor-pointer">
                  33 người bạn
                </p>
                <span className="text-[13px] text-gray-500 font-medium block mt-1 bg-gray-100 px-2 py-0.5 rounded w-max mx-auto md:mx-0">
                  🎓 {profileData?.description || "THPT Thiệu Hóa-Confessions"}
                </span>
              </div>
            </div>

            {/* Cụm Action Buttons bên phải thay đổi linh hoạt theo quyền sở hữu */}
            <div className="flex gap-2 mb-2 w-full md:w-auto">
              {isMe ? (
                <>
                  <button className="flex-1 md:flex-none bg-[#1877F2] hover:bg-blue-600 text-white font-semibold text-[15px] px-4 py-2 rounded-lg flex items-center justify-center gap-2 transition shadow-sm">
                    <Plus className="w-5 h-5 fill-current" />
                    Thêm vào tin
                  </button>
                  <button className="flex-1 md:flex-none bg-[#E4E6EB] hover:bg-[#D8DADF] text-black font-semibold text-[15px] px-4 py-2 rounded-lg flex items-center justify-center gap-2 transition">
                    <PenLine className="w-4 h-4" />
                    Chỉnh sửa trang cá nhân
                  </button>
                </>
              ) : (
                <>
                  <button className="flex-1 md:flex-none bg-[#1877F2] hover:bg-blue-600 text-white font-semibold text-[15px] px-4 py-2 rounded-lg flex items-center justify-center gap-2 transition shadow-sm">
                    <Plus className="w-5 h-5 fill-current" />
                    Thêm bạn bè
                  </button>
                  <button className="flex-1 md:flex-none bg-[#E4E6EB] hover:bg-[#D8DADF] text-black font-semibold text-[15px] px-4 py-2 rounded-lg flex items-center justify-center gap-2 transition">
                    <MessageCircle className="w-4 h-4" />
                    Nhắn tin
                  </button>
                </>
              )}
              <button className="bg-[#E4E6EB] hover:bg-[#D8DADF] text-black p-2 rounded-lg transition">
                <ChevronDown className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* 3. Dải Tabs Điều hướng */}
          <div className="flex items-center justify-between mt-1">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full md:w-auto">
              <TabsList className="bg-transparent h-12 p-0 gap-1 overflow-x-auto justify-start">
                <TabsTrigger value="tat-ca" className="h-full px-4 rounded-none border-b-4 border-transparent data-[state=active]:border-[#1877F2] data-[state=active]:text-[#1877F2] font-semibold text-[15px] bg-transparent shadow-none">
                  Tất cả
                </TabsTrigger>
                <TabsTrigger value="gioi-thieu" className="h-full px-4 rounded-none border-b-4 border-transparent data-[state=active]:border-[#1877F2] data-[state=active]:text-[#1877F2] font-semibold text-[15px] bg-transparent shadow-none">
                  Giới thiệu
                </TabsTrigger>
                <TabsTrigger value="ban-be" className="h-full px-4 rounded-none border-b-4 border-transparent data-[state=active]:border-[#1877F2] data-[state=active]:text-[#1877F2] font-semibold text-[15px] bg-transparent shadow-none">
                  Bạn bè
                </TabsTrigger>
                <TabsTrigger value="anh" className="h-full px-4 rounded-none border-b-4 border-transparent data-[state=active]:border-[#1877F2] data-[state=active]:text-[#1877F2] font-semibold text-[15px] bg-transparent shadow-none">
                  Ảnh
                </TabsTrigger>
                <TabsTrigger value="reels" className="h-full px-4 rounded-none border-b-4 border-transparent data-[state=active]:border-[#1877F2] data-[state=active]:text-[#1877F2] font-semibold text-[15px] bg-transparent shadow-none">
                  Reels
                </TabsTrigger>
                <TabsTrigger value="xem-them" className="h-full px-4 rounded-none border-b-4 border-transparent data-[state=active]:border-[#1877F2] data-[state=active]:text-[#1877F2] font-semibold text-[15px] bg-transparent shadow-none flex items-center gap-1">
                  Xem thêm <ChevronDown className="w-4 h-4" />
                </TabsTrigger>
              </TabsList>
            </Tabs>
            <button className="bg-[#E4E6EB] hover:bg-[#D8DADF] text-black p-2 rounded-lg transition mr-4 hidden md:block">
              <MoreHorizontal className="w-5 h-5" />
            </button>
          </div>

        </div>
      </div>

      {/* KHU VỰC NỘI DUNG CHÍNH (BỐ CỤC 2 CỘT) */}
      <div className="max-w-[1250px] mx-auto px-4 xl:px-8 mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4">
        
        {/* === NHỮNG NGƯỜI BẠN CÓ THỂ BIẾT === */}
        <div className="col-span-1 lg:col-span-12 bg-white rounded-xl p-4 border shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="font-bold text-[17px] text-gray-900">Những người bạn có thể biết</span>
            <button className="text-[#1877F2] hover:bg-blue-50 px-3 py-1.5 rounded-lg text-[15px] font-medium transition">
              Xem tất cả
            </button>
          </div>
          
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none">
            {suggestedFriendsMock.map((friend) => (
              <div key={friend.id} className="w-[170px] bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm flex-shrink-0 flex flex-col justify-between">
                <div className="w-full h-[150px] bg-gray-100">
                  {friend.avatar ? (
                    <img src={friend.avatar} alt={friend.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gray-200 text-gray-400 text-3xl font-bold">👤</div>
                  )}
                </div>
                <div className="p-3 space-y-2 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-bold text-[15px] text-gray-900 truncate">{friend.name}</h4>
                    <p className="text-[13px] text-gray-500 truncate">
                      {friend.mutual ? `${friend.mutual} bạn chung` : friend.followers}
                    </p>
                  </div>
                  <button className="w-full py-1.5 bg-[#E7F3FF] hover:bg-[#DBEAFE] text-[#1877F2] font-semibold text-[14px] rounded-lg transition flex items-center justify-center gap-1">
                    <Plus className="w-4 h-4 stroke-[3]" /> Thêm bạn bè
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* === CỘT TRÁI (THÔNG TIN CHI TIẾT) === */}
        <div className="col-span-1 lg:col-span-5 space-y-4">
          <div className="bg-white rounded-xl p-4 border shadow-sm space-y-4">
            <h3 className="font-bold text-[20px] text-gray-900">Thông tin cá nhân</h3>
            
            <div className="space-y-3 text-[15px] text-gray-700">
              <div className="flex items-center gap-3">
                <MapPin className="w-6 h-6 text-gray-500" />
                <span>Sống tại <span className="font-semibold text-gray-900">Từ Thanh Hóa</span></span>
              </div>
              <div className="flex items-center gap-3">
                <Heart className="w-6 h-6 text-gray-500" />
                <span>Độc thân <span className="text-gray-400">🔒</span></span>
              </div>
              <div className="flex items-center gap-3">
                <GraduationCap className="w-6 h-6 text-gray-500" />
                <span>Học vấn tại <span className="font-semibold text-gray-900">THPT Thiệu Hóa</span></span>
              </div>
            </div>

            {isMe && (
              <button className="w-full py-2 bg-[#E4E6EB] hover:bg-[#D8DADF] text-black font-semibold text-[15px] rounded-lg transition">
                Chỉnh sửa chi tiết
              </button>
            )}
          </div>
        </div>

        {/* === CỘT PHẢI (DANH SÁCH BÀI VIẾT) === */}
        <div className="col-span-1 lg:col-span-7 space-y-4">
          
          {/* Hộp tạo bài viết nhanh (Chỉ hiển thị nếu là trang của chính mình) */}
          {isMe && (
            <div className="bg-white rounded-xl border shadow-sm p-3 space-y-3">
              <div className="flex gap-2 items-center">
                <Avatar className="w-10 h-10 border border-gray-100">
                  <AvatarImage src={profileData?.avatarUrl || defaultAvatar} className="object-cover" />
                  <AvatarFallback>U</AvatarFallback>
                </Avatar>
                <button className="flex-1 h-10 bg-[#F0F2F5] hover:bg-[#E4E6E9] transition rounded-full text-left px-4 text-gray-500 text-[15px]">
                  Bạn đang nghĩ gì?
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
                  <Flag className="text-blue-500 w-6 h-6" />
                  <span>Cột mốc</span>
                </button>
              </div>
            </div>
          )}

          {/* Tiêu đề lọc bài viết */}
          <div className="bg-white rounded-xl p-3 border shadow-sm flex items-center justify-between">
            <span className="font-bold text-[18px] text-gray-900">Bài viết</span>
            <div className="flex gap-2">
              <button className="bg-[#E4E6EB] hover:bg-[#D8DADF] px-3 py-1.5 rounded-lg font-semibold text-[14px] transition flex items-center gap-2">
                ⚙️ Bộ lọc
              </button>
              {isMe && (
                <button className="bg-[#E4E6EB] hover:bg-[#D8DADF] px-3 py-1.5 rounded-lg font-semibold text-[14px] transition flex items-center gap-2">
                  📋 Quản lý bài viết
                </button>
              )}
            </div>
          </div>

          {/* Render danh sách bài viết cá nhân */}
          <div className="space-y-4">
            {myPostsMock.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>

        </div>

      </div>

    </div>
  );
}