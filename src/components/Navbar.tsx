import React from 'react';
import { Search, UploadCloud, Bookmark, Bot, Wallet, Plus, Moon, Sun, Globe, User, ShieldCheck, UserCheck } from 'lucide-react';
import { User as UserType } from '../types';

interface NavbarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenUpload: () => void;
  onOpenAiAssistant: () => void;
  onOpenBookmarks: () => void;
  onOpenWallet: () => void;
  onOpenDashboard?: () => void;
  walletBalance: number;
  bookmarkCount: number;
  totalItemsCount: number;
  darkMode?: boolean;
  onToggleDarkMode?: () => void;
  language?: 'VI' | 'EN';
  onToggleLanguage?: () => void;
  currentUser: UserType;
  onOpenAuth: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  searchQuery,
  onSearchChange,
  onOpenUpload,
  onOpenAiAssistant,
  onOpenBookmarks,
  onOpenWallet,
  walletBalance,
  bookmarkCount,
  totalItemsCount,
  darkMode,
  onToggleDarkMode,
  language,
  onToggleLanguage,
  currentUser,
  onOpenAuth,
}) => {
  const isAdmin = currentUser.role === 'ADMIN';
  return (
    <header className={`sticky top-0 z-40 backdrop-blur-md border-b transition-colors duration-200 ${
      darkMode
        ? 'bg-[#141414]/95 border-[#2a2a2a] text-white'
        : 'bg-[#F9F8F5]/95 border-[#E0DED7] text-[#141414]'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-22 py-2.5 gap-4">
          {/* Brand Logo & Name - 3 PHƯƠNG BIM SOLUTION / BIMHUB */}
          <div className="flex items-center space-x-4 shrink-0 cursor-pointer group" onClick={() => onSearchChange('')}>
            {/* Custom 3 PHƯƠNG / 3P Logo Badge (20% Larger) */}
            <div className="w-14 h-14 bg-[#2B5797] text-white flex flex-col items-center justify-center font-bold shadow-lg ring-4 ring-[#2B5797]/20 group-hover:bg-[#1f4070] transition-all">
              <span className="text-base font-mono tracking-tighter leading-none font-black text-amber-300">TP</span>
              <span className="text-[9.5px] font-mono tracking-widest text-white font-extrabold uppercase">BIM</span>
            </div>

            <div>
              <div className="flex items-baseline space-x-2">
                <span className="font-sans font-black text-3xl sm:text-4xl tracking-tight text-[#141414] dark:text-white border-b-4 border-[#2B5797] pb-0.5">
                  BIMHub
                </span>
                <span className="text-xs uppercase font-bold tracking-[0.2em] text-[#2B5797] font-mono bg-[#2B5797]/10 px-2 py-0.5 border border-[#2B5797]/30">
                  by 3 PHƯƠNG
                </span>
              </div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#2B5797] font-sans font-extrabold hidden sm:block mt-1">
                THƯ VIỆN BẢN VẼ REVIT FAMILY & DỮ LIỆU MÔ HÌNH BIM
              </p>
            </div>
          </div>

          {/* Header Right Action Buttons Group (Point 1) */}
          <div className="flex items-center space-x-2 shrink-0">
            {/* Quick Search Focus Button */}
            <button
              onClick={() => {
                const searchEl = document.getElementById('hero-search-input');
                if (searchEl) {
                  searchEl.focus();
                  searchEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
              }}
              className={`p-2.5 border transition flex items-center space-x-1.5 ${
                darkMode
                  ? 'border-[#333] hover:border-[#555] bg-[#1a1a1a] text-gray-200'
                  : 'border-[#E0DED7] hover:border-[#2B5797] bg-white text-[#141414]'
              }`}
              title="Đến ô tìm kiếm chính"
            >
              <Search className="w-4 h-4 text-[#2B5797]" />
              <span className="hidden xl:inline text-xs font-semibold">Tìm kiếm</span>
            </button>

            {/* Language Switcher (VN / EN) */}
            <button
              onClick={onToggleLanguage}
              className={`px-2.5 py-2 border text-xs font-mono font-bold flex items-center space-x-1 transition ${
                darkMode
                  ? 'border-[#333] hover:border-[#555] bg-[#1a1a1a] text-white'
                  : 'border-[#E0DED7] hover:border-[#2B5797] bg-white text-[#141414]'
              }`}
              title="Đổi ngôn ngữ (VN/EN)"
            >
              <Globe className="w-3.5 h-3.5 text-[#2B5797]" />
              <span>{language}</span>
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={onToggleDarkMode}
              className={`p-2.5 border transition ${
                darkMode
                  ? 'border-[#333] hover:border-[#555] bg-[#1a1a1a] text-amber-300'
                  : 'border-[#E0DED7] hover:border-[#2B5797] bg-white text-[#141414]'
              }`}
              title={darkMode ? "Chuyển giao diện Sáng" : "Chuyển giao diện Tối (Dark Mode)"}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Wallet Balance & Deposit Trigger */}
            <button
              onClick={onOpenWallet}
              className="px-3 py-2 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-600 transition flex items-center space-x-1.5 text-xs font-semibold shadow-sm"
              title="Ví tài khoản & Nạp tiền MoMo/NH"
            >
              <Wallet className="w-3.5 h-3.5 text-emerald-600" />
              <div className="flex items-center space-x-1">
                <span className="font-mono font-bold text-emerald-600">{walletBalance.toLocaleString('vi-VN')}đ</span>
                <span className="bg-emerald-600 text-white p-0.5 rounded-full text-[9px] font-bold">
                  <Plus className="w-2.5 h-2.5" />
                </span>
              </div>
            </button>

            {/* Saved / Bookmarks Button */}
            <button
              onClick={onOpenBookmarks}
              className={`relative px-3 py-2 border transition flex items-center space-x-1.5 text-xs uppercase tracking-[0.12em] font-semibold ${
                darkMode
                  ? 'bg-[#1f1f1f] border-[#333] hover:border-[#555] text-white'
                  : 'bg-white border-[#E0DED7] hover:border-[#2B5797] text-[#141414]'
              }`}
              title="Bộ sưu tập đã lưu"
            >
              <Bookmark className="w-3.5 h-3.5 text-[#2B5797]" />
              <span className="hidden lg:inline">{language === 'VI' ? 'Đã Lưu' : 'Saved'}</span>
              {bookmarkCount > 0 && (
                <span className="ml-1 px-1.5 py-0.2 bg-[#2B5797] text-white text-[10px] font-mono font-bold">
                  {bookmarkCount}
                </span>
              )}
            </button>

            {/* User Profile & Role Badge Button (Opens Dashboard or Auth Modal) */}
            <button
              onClick={() => onOpenDashboard ? onOpenDashboard() : onOpenAuth()}
              className={`px-3 py-2 border transition flex items-center space-x-1.5 text-xs font-semibold ${
                isAdmin
                  ? 'bg-[#2B5797]/10 border-[#2B5797] text-[#2B5797] hover:bg-[#2B5797]/20'
                  : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 hover:bg-emerald-500/20'
              }`}
              title={`Tài khoản: ${currentUser.email} - Bấm để mở Dashboard`}
            >
              {isAdmin ? (
                <ShieldCheck className="w-4 h-4 text-[#2B5797] shrink-0" />
              ) : (
                <UserCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              )}
              <div className="hidden lg:flex flex-col items-start text-left leading-tight">
                <span className="font-sans text-[11px] truncate max-w-[110px] font-bold">{currentUser.name}</span>
                <span className="text-[8.5px] uppercase font-mono font-extrabold tracking-wider opacity-80">
                  {isAdmin ? 'ADMIN' : 'THÀNH VIÊN'}
                </span>
              </div>
            </button>

            {/* AI Assistant Button */}
            <button
              onClick={onOpenAiAssistant}
              className="px-3.5 py-2 bg-[#2B5797] hover:bg-[#1f4070] text-white font-semibold text-xs uppercase tracking-[0.12em] transition flex items-center space-x-1.5 shadow-sm"
              title="Trợ lý BIM AI"
            >
              <Bot className="w-4 h-4 text-amber-300" />
              <span className="hidden md:inline">{language === 'VI' ? 'AI Assistant' : 'AI Assistant'}</span>
            </button>

            {/* Upload Button - ONLY visible for Admin account */}
            {isAdmin && (
              <button
                onClick={onOpenUpload}
                className={`px-3.5 py-2 font-bold text-xs uppercase tracking-[0.15em] transition flex items-center space-x-1.5 border ${
                  darkMode
                    ? 'bg-white text-[#141414] hover:bg-[#e0e0e0] border-white'
                    : 'bg-[#141414] text-white hover:bg-[#2b2b2b] border-[#141414]'
                }`}
                title="Đăng tải Revit Family mới (Quyền Administrator)"
              >
                <UploadCloud className="w-4 h-4 text-emerald-400" />
                <span className="hidden sm:inline">{language === 'VI' ? 'Tải Lên' : 'Upload'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Mobile Search Bar Row */}
        <div className="pb-3 sm:hidden">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-[#8A8A85]" />
            <input
              type="text"
              placeholder="Tìm file Revit Family, DWG, RVT..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className={`w-full border pl-9 pr-3 py-2 text-xs focus:outline-none ${
                darkMode
                  ? 'bg-[#1f1f1f] border-[#333] text-white'
                  : 'bg-white border-[#E0DED7] text-[#141414]'
              }`}
            />
          </div>
        </div>
      </div>
    </header>
  );
};
