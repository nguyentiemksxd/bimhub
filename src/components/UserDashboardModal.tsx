import React, { useState } from 'react';
import { X, Upload, Download, Bookmark, FolderHeart, History, Wallet, DollarSign, ShieldCheck, User as UserIcon, Plus, Check } from 'lucide-react';
import { User, RevitItem } from '../types';

interface UserDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: User;
  allRevitItems: RevitItem[];
  bookmarkedIds: string[];
  purchasedItemIds: string[];
  walletBalance: number;
  onOpenUpload: () => void;
  onOpenItem: (item: RevitItem) => void;
  onOpenWallet: () => void;
}

type DashboardTab = 'uploads' | 'downloads' | 'favorites' | 'collections' | 'history' | 'revenue';

export const UserDashboardModal: React.FC<UserDashboardModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  allRevitItems,
  bookmarkedIds,
  purchasedItemIds,
  walletBalance,
  onOpenUpload,
  onOpenItem,
  onOpenWallet,
}) => {
  const [activeTab, setActiveTab] = useState<DashboardTab>('uploads');

  if (!isOpen) return null;

  const isAdmin = currentUser.role === 'ADMIN';

  // Filter items for dashboard tabs
  const uploadedItems = allRevitItems.filter((i) => i.authorName.toLowerCase().includes('3 phương') || i.authorName.toLowerCase().includes('tiềm') || isAdmin);
  const downloadedItems = allRevitItems.filter((i) => purchasedItemIds.includes(i.id) || i.price === 0).slice(0, 5);
  const favoriteItems = allRevitItems.filter((i) => bookmarkedIds.includes(i.id));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto animate-fade-in font-sans">
      <div className="bg-white border border-[#141414] max-w-4xl w-full p-6 shadow-2xl relative my-8 text-[#141414]">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-[#F9F8F5] hover:bg-[#141414] hover:text-white border border-[#E0DED7] transition font-bold"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Profile Info */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#E0DED7] pb-5 gap-4">
          <div className="flex items-center space-x-3.5">
            <div className="w-12 h-12 bg-[#2B5797] text-white flex items-center justify-center font-mono font-black text-lg border border-amber-300">
              {currentUser.name.charAt(0)}
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-xl font-extrabold tracking-tight text-[#141414]">
                  {currentUser.name}
                </h2>
                <span className={`px-2 py-0.5 font-mono text-[9.5px] font-bold uppercase tracking-wider ${
                  isAdmin ? 'bg-[#2B5797] text-white' : 'bg-emerald-600 text-white'
                }`}>
                  {isAdmin ? 'ADMINISTRATOR' : 'THÀNH VIÊN VIP'}
                </span>
              </div>
              <p className="text-xs text-[#5A5A55] font-mono mt-0.5">
                {currentUser.email} • Tham gia từ {currentUser.joinedDate}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="bg-[#F9F8F5] p-2.5 border border-[#E0DED7] text-right">
              <span className="text-[10px] uppercase font-bold text-[#8A8A85] block">Số Dư Bán Hàng / Ví</span>
              <span className="font-mono text-base font-extrabold text-emerald-600">
                {walletBalance.toLocaleString('vi-VN')} đ
              </span>
            </div>
            <button
              onClick={onOpenWallet}
              className="px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider transition"
            >
              Nạp / Rút
            </button>
          </div>
        </div>

        {/* Dashboard Navigation Tabs */}
        <div className="flex items-center space-x-1 border-b border-[#E0DED7] my-4 overflow-x-auto no-scrollbar pb-1">
          {[
            { id: 'uploads', label: 'Upload Đã Đăng', count: uploadedItems.length, icon: <Upload className="w-3.5 h-3.5" /> },
            { id: 'downloads', label: 'Lịch Sử Tải File', count: downloadedItems.length, icon: <Download className="w-3.5 h-3.5" /> },
            { id: 'favorites', label: 'Đã Lưu Đánh Dấu', count: favoriteItems.length, icon: <Bookmark className="w-3.5 h-3.5 text-amber-500" /> },
            { id: 'collections', label: 'Bộ Sưu Tập', count: 3, icon: <FolderHeart className="w-3.5 h-3.5 text-purple-500" /> },
            { id: 'history', label: 'Nhật Ký Tương Tác', count: 12, icon: <History className="w-3.5 h-3.5 text-blue-500" /> },
            { id: 'revenue', label: 'Doanh Thu & Thống Kê', count: null, icon: <DollarSign className="w-3.5 h-3.5 text-emerald-500" /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as DashboardTab)}
              className={`px-3 py-2 text-xs font-bold uppercase tracking-wider transition flex items-center space-x-1.5 whitespace-nowrap border-b-2 -mb-px ${
                activeTab === tab.id
                  ? 'border-[#2B5797] text-[#2B5797] bg-[#2B5797]/5'
                  : 'border-transparent text-[#5A5A55] hover:text-[#141414]'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
              {tab.count !== null && (
                <span className="px-1.5 py-0.2 bg-[#E0DED7] font-mono text-[10px] rounded-none text-[#141414]">
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Tab Content Display */}
        <div className="min-h-[280px]">
          {activeTab === 'uploads' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-[#5A5A55]">
                  Danh sách các Family & Dự án Revit do tài khoản đăng tải lên hệ thống.
                </p>
                {isAdmin && (
                  <button
                    onClick={() => {
                      onClose();
                      onOpenUpload();
                    }}
                    className="px-3 py-1.5 bg-[#2B5797] text-white font-bold text-xs uppercase tracking-wider flex items-center space-x-1 shadow-sm"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Đăng Family Mới</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[300px] overflow-y-auto pr-1">
                {uploadedItems.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => {
                      onClose();
                      onOpenItem(item);
                    }}
                    className="p-3 bg-[#F9F8F5] border border-[#E0DED7] hover:border-[#2B5797] transition flex items-center justify-between cursor-pointer"
                  >
                    <div className="flex items-center space-x-3 overflow-hidden">
                      <img src={item.thumbnailUrl} alt="" className="w-12 h-12 object-cover shrink-0 border border-[#E0DED7]" />
                      <div className="truncate">
                        <h4 className="font-bold text-xs truncate text-[#141414]">{item.title}</h4>
                        <p className="text-[10px] text-[#8A8A85] font-mono">
                          {item.fileSize} • ↓{item.downloadCount} Lượt tải
                        </p>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold text-[#2B5797] font-mono shrink-0 ml-2">
                      {item.price ? `${(item.price / 1000).toFixed(0)}K` : 'FREE'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'downloads' && (
            <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
              <p className="text-xs font-semibold text-[#5A5A55]">
                Lịch sử các tệp Revit Family bạn đã tải xuống.
              </p>
              {downloadedItems.map((item) => (
                <div
                  key={item.id}
                  onClick={() => {
                    onClose();
                    onOpenItem(item);
                  }}
                  className="p-3 bg-[#F9F8F5] border border-[#E0DED7] hover:border-[#2B5797] transition flex items-center justify-between cursor-pointer"
                >
                  <div className="flex items-center space-x-3">
                    <img src={item.thumbnailUrl} alt="" className="w-12 h-12 object-cover border border-[#E0DED7]" />
                    <div>
                      <h4 className="font-bold text-xs text-[#141414]">{item.title}</h4>
                      <p className="text-[10px] text-emerald-600 font-mono font-bold">
                        ✓ Đã cấp quyền tải miễn phí trọn đời
                      </p>
                    </div>
                  </div>
                  <button className="px-3 py-1 bg-[#141414] text-white font-bold text-[10px] uppercase">
                    Tải Lại .RVT
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'favorites' && (
            <div className="space-y-3">
              <p className="text-xs font-semibold text-[#5A5A55]">
                Các Family đã đánh dấu yêu thích để dùng lại trong dự án sau.
              </p>
              {favoriteItems.length === 0 ? (
                <div className="p-8 text-center bg-[#F9F8F5] border border-[#E0DED7] text-xs text-[#8A8A85]">
                  Chưa có item nào được lưu. Bấm biểu tượng Bookmark ở card để lưu!
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[300px] overflow-y-auto">
                  {favoriteItems.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => {
                        onClose();
                        onOpenItem(item);
                      }}
                      className="p-3 bg-[#F9F8F5] border border-[#E0DED7] hover:border-[#2B5797] transition flex items-center space-x-3 cursor-pointer"
                    >
                      <img src={item.thumbnailUrl} alt="" className="w-12 h-12 object-cover border border-[#E0DED7]" />
                      <div className="truncate">
                        <h4 className="font-bold text-xs truncate text-[#141414]">{item.title}</h4>
                        <p className="text-[10px] text-[#8A8A85] font-mono">{item.categoryNameVi}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'collections' && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { title: 'Bộ Cấp Thất Bơm PCCC 2025', count: 18, color: 'border-red-500' },
                { title: 'Hệ Thống VRV Daikin Trung Tâm', count: 24, color: 'border-blue-500' },
                { title: 'Chi Tiết Dàn Trang Bản Vẽ Revit', count: 12, color: 'border-amber-500' },
              ].map((c, i) => (
                <div key={i} className={`p-4 bg-[#F9F8F5] border-l-4 ${c.color} border-y border-r border-[#E0DED7] space-y-2`}>
                  <h4 className="font-bold text-xs text-[#141414]">{c.title}</h4>
                  <p className="text-[10px] font-mono text-[#8A8A85]">{c.count} items • Tạo ngày 12/07/2026</p>
                  <button className="text-[10px] uppercase font-bold text-[#2B5797] hover:underline">
                    Xem Bộ Sưu Tập →
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'revenue' && (
            <div className="space-y-4 bg-[#F9F8F5] p-4 border border-[#E0DED7]">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
                <div className="p-3 bg-white border border-[#E0DED7]">
                  <span className="text-[10px] uppercase font-bold text-[#8A8A85]">Tổng Lượt Tải Bản Vẽ</span>
                  <p className="text-xl font-extrabold font-mono text-[#2B5797] mt-1">1,820 Lượt</p>
                </div>
                <div className="p-3 bg-white border border-[#E0DED7]">
                  <span className="text-[10px] uppercase font-bold text-[#8A8A85]">Doanh Thu Tích Lũy</span>
                  <p className="text-xl font-extrabold font-mono text-emerald-600 mt-1">12,400,000 đ</p>
                </div>
                <div className="p-3 bg-white border border-[#E0DED7]">
                  <span className="text-[10px] uppercase font-bold text-[#8A8A85]">Đánh Giá Trung Bình</span>
                  <p className="text-xl font-extrabold font-mono text-amber-500 mt-1">4.9 / 5.0 ⭐</p>
                </div>
              </div>
              <p className="text-[11px] text-[#5A5A55] leading-relaxed">
                Doanh thu từ lượt tải Family VIP được đối soát tự động hàng tuần. Tiền thưởng sẽ chuyển trực tiếp về tài khoản Ngân hàng đã liên kết.
              </p>
            </div>
          )}

          {activeTab === 'history' && (
            <div className="space-y-2 max-h-[280px] overflow-y-auto pr-1 text-xs font-mono">
              {[
                '10:12 AM - Đã tải xuống Bơm PCCC Ebara 150HP (.RFA)',
                '09:45 AM - Đã lưu Bộ Sưu Tập Hệ Thống VRV Daikin',
                'Hôm qua - Nạp thành công 200.000đ qua ví VNPay',
                '12/07/2026 - Cập nhật thông tin tài khoản Admin Nguyễn Tiềm KSXD',
              ].map((log, idx) => (
                <div key={idx} className="p-2 bg-[#F9F8F5] border border-[#E0DED7] text-[#5A5A55]">
                  • {log}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
