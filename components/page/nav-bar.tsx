"use client"
import React from "react";
import { Input } from "@/components/ui/input";
import {
  Search,
  Home,
  TvMinimalPlay,
  Users,
  UserCircle,
  Gamepad2,
  Grid,
  MessageCircle,
  Bell,
  ChevronRight,
  Moon,
  HelpCircle,
  LogOut,
  MessageSquareWarning,
  Settings,
  UserSquare2
} from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useUser } from "@/contexts/userContext";
import { useRouter } from "next/navigation";



export default function Navbar() {
  // Lấy thẳng data và trạng thái loading từ Provider, loại bỏ hoàn toàn axios và useEffect tại đây
  const { user, loading } = useUser();
  const router = useRouter();

  const defaultAvatar = "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&h=80&fit=crop&crop=face";

  const handleLogout = () => {
    window.location.href = "/login";
  };




  const handleViewProfile = () => {
    if (!user?.username) return;

    router.push(`/${user.username}`);
  };

  return (
    <nav className="flex items-center justify-between px-4 h-14 bg-white border-b border-gray-200 shadow-sm w-full select-none">

      {/* KHU VỰC BÊN TRÁI: Logo & Tìm kiếm */}
      <div className="flex items-center gap-2 flex-1 max-w-[320px]">
        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#1877F2] text-white font-black text-2xl font-sans tracking-tighter cursor-pointer">
          T
        </div>

        <div className="relative w-full hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
          <Input
            type="text"
            placeholder="Tìm kiếm trên Twister"
            className="w-full bg-[#F0F2F5] border-none rounded-full pl-9 pr-4 h-10 focus-visible:ring-0 focus-visible:ring-offset-0 placeholder:text-gray-500 text-[15px]"
          />
        </div>
      </div>

      {/* KHU VỰC Ở GIỮA: Các Tab Điều hướng */}
      <div className="flex items-center justify-center h-full flex-1 max-w-[600px] gap-2">
        <div className="flex items-center justify-center flex-1 h-full border-b-[3px] border-[#1877F2] text-[#1877F2] cursor-pointer group px-4">
          <div className="p-2 rounded-lg group-hover:bg-gray-100 transition duration-200">
            <Home className="w-7 h-7 fill-current" />
          </div>
        </div>
        <div className="flex items-center justify-center flex-1 h-full text-gray-500 cursor-pointer group px-4 border-b-[3px] border-transparent">
          <div className="p-2 rounded-lg group-hover:bg-gray-100 transition duration-200">
            <TvMinimalPlay className="w-7 h-7" />
          </div>
        </div>
        <div className="flex items-center justify-center flex-1 h-full text-gray-500 cursor-pointer group px-4 border-b-[3px] border-transparent">
          <div className="p-2 rounded-lg group-hover:bg-gray-100 transition duration-200">
            <Users className="w-7 h-7" />
          </div>
        </div>
        <div className="flex items-center justify-center flex-1 h-full text-gray-500 cursor-pointer group px-4 border-b-[3px] border-transparent">
          <div className="p-2 rounded-lg group-hover:bg-gray-100 transition duration-200">
            <UserCircle className="w-7 h-7" />
          </div>
        </div>
        <div className="flex items-center justify-center flex-1 h-full text-gray-500 cursor-pointer group px-4 border-b-[3px] border-transparent">
          <div className="p-2 rounded-lg group-hover:bg-gray-100 transition duration-200">
            <Gamepad2 className="w-7 h-7" />
          </div>
        </div>
      </div>

      {/* KHU VỰC BÊN PHẢI: Menu tiện ích & Avatar động */}
      <div className="flex items-center justify-end gap-2 flex-1 max-w-[320px]">
        <button className="flex items-center justify-center w-10 h-10 rounded-full bg-[#E4E6EB] hover:bg-[#D8DADF] transition text-black">
          <Grid className="w-5 h-5 fill-current" />
        </button>
        <button className="flex items-center justify-center w-10 h-10 rounded-full bg-[#E4E6EB] hover:bg-[#D8DADF] transition text-black">
          <MessageCircle className="w-5 h-5 fill-current" />
        </button>
        <button className="flex items-center justify-center w-10 h-10 rounded-full bg-[#E4E6EB] hover:bg-[#D8DADF] transition text-black">
          <Bell className="w-5 h-5 fill-current" />
        </button>


        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <div className="relative cursor-pointer group outline-none select-none">
              {loading ? (
                <div className="w-10 h-10 rounded-full bg-gray-300 animate-pulse" />
              ) : (
                <img
                  src={user?.avatarUrl || defaultAvatar}
                  alt={user?.name || "User Avatar"}
                  className="w-10 h-10 rounded-full object-cover border border-gray-200"
                />
              )}
              <div className="absolute right-0 bottom-0 bg-[#E4E6EB] text-black border border-white rounded-full w-4 h-4 flex items-center justify-center shadow-sm">
                <span className="text-[9px] font-bold">▼</span>
              </div>
            </div>
          </DropdownMenuTrigger>

          {/* TAB NHỎ HIỂN THỊ KHI ẤN VÀO (Chỉnh chuẩn shadow và bo góc theo Facebook) */}
          <DropdownMenuContent
            align="end"
            className="w-[360px] bg-white rounded-2xl p-4 shadow-[0_12px_28px_0_rgba(0,0,0,0.2),0_2px_4px_0_rgba(0,0,0,0.1)] border-none mt-2 text-black"
          >
            {/* 1. Profile card đầu tiên */}
            <div
              onClick={handleViewProfile}
              className="p-2 rounded-xl shadow-[0_2px_12px_rgba(0,0,0,0.15)] border border-gray-100 mb-4 cursor-pointer hover:bg-gray-50 transition"
            >
              <div className="flex items-center gap-3">
                <img
                  src={user?.avatarUrl || defaultAvatar}
                  alt=""
                  className="w-10 h-10 rounded-full object-cover"
                />
                <span className="font-bold text-[17px] text-gray-900">
                  {user?.name || "Hưng Mai Xuân"}
                </span>
              </div>
              <DropdownMenuSeparator className="my-3 bg-gray-200" />
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleViewProfile();
                }}
                className="w-full py-1.5 bg-[#E4E6EB] hover:bg-[#D8DADF] text-gray-900 font-semibold text-[15px] rounded-lg transition flex items-center justify-center gap-2"
              >
                <UserSquare2 className="w-5 h-5 text-gray-700" />
                Xem tất cả trang cá nhân
              </button>
            </div>

            {/* Danh sách menu tính năng chuẩn */}
            <div className="space-y-1">

              {/* Cài đặt & quyền riêng tư */}
              <DropdownMenuItem className="flex items-center justify-between p-2 rounded-xl cursor-pointer hover:bg-gray-100 focus:bg-gray-100 transition duration-150 border-none outline-none">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-[#E4E6EB] rounded-full flex items-center justify-center">
                    <Settings className="w-5 h-5 text-black" />
                  </div>
                  <span className="font-medium text-[15px]">Cài đặt và quyền riêng tư</span>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-500" />
              </DropdownMenuItem>

              {/* Trợ giúp và hỗ trợ */}
              <DropdownMenuItem className="flex items-center justify-between p-2 rounded-xl cursor-pointer hover:bg-gray-100 focus:bg-gray-100 transition duration-150 border-none outline-none">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-[#E4E6EB] rounded-full flex items-center justify-center">
                    <HelpCircle className="w-5 h-5 text-black" />
                  </div>
                  <span className="font-medium text-[15px]">Trợ giúp và hỗ trợ</span>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-500" />
              </DropdownMenuItem>

              {/* Báo cáo sự cố */}
              <DropdownMenuItem className="flex items-center justify-between p-2 rounded-xl cursor-pointer hover:bg-gray-100 focus:bg-gray-100 transition duration-150 border-none outline-none">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-[#E4E6EB] rounded-full flex items-center justify-center">
                    <MessageSquareWarning className="w-5 h-5 text-black" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-medium text-[15px] leading-tight">Báo cáo sự cố</span>
                    <span className="text-[12px] text-gray-500 font-normal">CTRL B</span>
                  </div>
                </div>
              </DropdownMenuItem>

              {/* Màn hình và trợ năng */}
              <DropdownMenuItem className="flex items-center justify-between p-2 rounded-xl cursor-pointer hover:bg-gray-100 focus:bg-gray-100 transition duration-150 border-none outline-none">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-[#E4E6EB] rounded-full flex items-center justify-center">
                    <Moon className="w-5 h-5 text-black fill-current" />
                  </div>
                  <span className="font-medium text-[15px]">Màn hình và trợ năng</span>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-500" />
              </DropdownMenuItem>

              {/* Đăng xuất */}
              <DropdownMenuItem
                onClick={handleLogout}
                className="flex items-center p-2 rounded-xl cursor-pointer hover:bg-gray-100 focus:bg-gray-100 transition duration-150 border-none outline-none w-full"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-[#E4E6EB] rounded-full flex items-center justify-center">
                    <LogOut className="w-5 h-5 text-black" />
                  </div>
                  <span className="font-medium text-[15px]">Đăng xuất</span>
                </div>
              </DropdownMenuItem>

            </div>

            {/* Dòng chữ bản quyền nhỏ dưới đáy */}
            <div className="mt-3 px-2 text-[13px] text-gray-500 font-normal leading-tight">
              Quyền riêng tư · Điều khoản · Quảng cáo · Lựa chọn quảng cáo · Cookie · Xem thêm
            </div>
          </DropdownMenuContent>
        </DropdownMenu>
        {/* KẾT THÚC DROPDOWN AVATAR */}

      </div>

    </nav>
  );
}