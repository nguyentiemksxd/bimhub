import React, { useState } from 'react';
import { X, Download, Bookmark, Star, Box, FileText, MessageSquare, Bot, ShieldCheck, Check, Share2, Layers, Cpu, CreditCard, ShoppingBag, History, Video, UserPlus, ExternalLink, CheckCircle } from 'lucide-react';
import { RevitItem } from '../types';
import { Bim3DViewer } from './Bim3DViewer';
import { Bim2DSheetViewer } from './Bim2DSheetViewer';
import { ParameterInspector } from './ParameterInspector';

interface BimViewerModalProps {
  item: RevitItem | null;
  isOpen: boolean;
  onClose: () => void;
  isBookmarked: boolean;
  onToggleBookmark: (itemId: string) => void;
  onOpenAiAssistant: (item: RevitItem) => void;
  isPurchased?: boolean;
  walletBalance?: number;
  onBuyItem?: (item: RevitItem) => void;
  onOpenWallet?: (requiredAmt?: number) => void;
}

export const BimViewerModal: React.FC<BimViewerModalProps> = ({
  item,
  isOpen,
  onClose,
  isBookmarked,
  onToggleBookmark,
  onOpenAiAssistant,
  isPurchased = false,
  walletBalance = 0,
  onBuyItem,
  onOpenWallet,
}) => {
  const [activeTab, setActiveTab] = useState<'3d' | '2d' | 'parameters' | 'versions' | 'tutorial' | 'reviews' | 'faq'>('3d');
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [newCommentText, setNewCommentText] = useState('');
  const [userRating, setUserRating] = useState(5);
  const [commentsList, setCommentsList] = useState(item?.comments || []);
  const [isFollowingAuthor, setIsFollowingAuthor] = useState(false);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);

  if (!isOpen || !item) return null;

  const gallery = item.galleryUrls && item.galleryUrls.length > 0
    ? [item.thumbnailUrl, ...item.galleryUrls]
    : [
        item.thumbnailUrl,
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
        'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=800&q=80',
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
      ];

  const versionHistoryList = item.versionHistory || [
    {
      versionNumber: 'v1.2 (Mới nhất)',
      releaseDate: '2026-07-15',
      description: 'Cập nhật lại vật liệu PBR 4K, bổ sung connector điện MEP và sửa lỗi đè nét 2D khi xuất bản vẽ PDF.',
      revitCompatibility: 'Revit 2022 - 2025+',
    },
    {
      versionNumber: 'v1.1',
      releaseDate: '2026-05-20',
      description: 'Bổ sung bảng Shared Parameters chuẩn ISO 19650 và gán Omniclass code.',
      revitCompatibility: 'Revit 2021 - 2024',
    },
    {
      versionNumber: 'v1.0',
      releaseDate: '2026-04-10',
      description: 'Khởi tạo Family lần đầu.',
      revitCompatibility: 'Revit 2020+',
    },
  ];

  const handleSimulateDownload = (format: string) => {
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 3000);

    const dummyContent = `# BIMHub Revit Asset File Simulation\nFile: ${item.title}\nExtension: .${format}\nLOD: ${item.lod}\nAuthor: ${item.authorName}\nDimensions: ${item.dimensionsSummary}\n`;
    const blob = new Blob([dummyContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${item.title.replace(/\s+/g, '_')}_${item.lod}.${format.toLowerCase()}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentText.trim()) return;

    const newComment = {
      id: `c-${Date.now()}`,
      author: 'KTS. Bạn (Người dùng)',
      date: 'Vừa xong',
      rating: userRating,
      comment: newCommentText,
      revitVersionUsed: `Revit ${item.revitVersions[item.revitVersions.length - 1]}`,
    };

    setCommentsList([newComment, ...commentsList]);
    setNewCommentText('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 md:p-6 bg-black/70 backdrop-blur-sm animate-fade-in font-sans">
      <div className="bg-white border border-[#E0DED7] w-full max-w-5xl max-h-[94vh] flex flex-col shadow-2xl overflow-hidden text-[#141414]">
        {/* Modal Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between p-4 md:px-6 md:py-4 bg-[#F9F8F5] border-b border-[#E0DED7] gap-3">
          <div className="flex items-start space-x-3.5">
            <div className="w-10 h-10 bg-[#2B5797] text-white font-mono font-bold text-sm flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
              3P
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-bold text-lg md:text-xl text-[#141414] leading-snug tracking-tight font-sans">{item.title}</h2>
                <span className="px-2 py-0.5 bg-[#141414] text-white font-mono font-bold text-[10px] uppercase tracking-wider">
                  .{item.fileType}
                </span>
                <span className="px-2 py-0.5 bg-white text-[#141414] border border-[#E0DED7] font-semibold text-[10px] uppercase tracking-wider">
                  {item.lod}
                </span>

                {/* Tier Badge */}
                {!item.price || item.price === 0 ? (
                  <span className="px-2 py-0.5 bg-emerald-500 text-white font-mono font-bold text-[10px] uppercase tracking-wider shadow-sm">
                    FREE
                  </span>
                ) : isPurchased ? (
                  <span className="px-2.5 py-0.5 bg-emerald-600 text-white font-mono font-bold text-[10px] uppercase tracking-wider flex items-center space-x-1 shadow-sm">
                    <Check className="w-3 h-3" />
                    <span>Đã Mua</span>
                  </span>
                ) : (
                  <span className="px-2.5 py-0.5 bg-amber-500 text-white font-mono font-bold text-[10px] uppercase tracking-wider shadow-sm">
                    PRO ({item.price.toLocaleString('vi-VN')}đ)
                  </span>
                )}
              </div>

              {/* Author Row with Verified Check (Point 9 & 11) */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#5A5A55] mt-2 pt-2 border-t border-[#E0DED7]">
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 rounded-full bg-[#2B5797] text-white flex items-center justify-center font-bold text-[10px]">
                    {item.authorName.charAt(0)}
                  </div>
                  <strong className="text-[#141414]">{item.authorName}</strong>
                  {item.isVerified && (
                    <span className="w-3.5 h-3.5 bg-[#2B5797] rounded-full text-white flex items-center justify-center text-[8px] font-bold" title="Tác giả đã xác thực">
                      ✓
                    </span>
                  )}
                  <span className="text-[10px] bg-[#F9F8F5] px-1.5 py-0.5 border border-[#E0DED7] font-mono">
                    {item.authorItemCount || 24} Family
                  </span>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setIsFollowingAuthor(!isFollowingAuthor)}
                    className={`px-2 py-0.5 text-[10px] font-bold uppercase transition border ${
                      isFollowingAuthor
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-[#141414] text-white border-[#141414] hover:bg-[#2b2b2b]'
                    }`}
                  >
                    {isFollowingAuthor ? '✓ Đang Theo Dõi' : '+ Theo Dõi'}
                  </button>

                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#2B5797] hover:underline text-[10px] font-mono"
                  >
                    Facebook
                  </a>
                  <span className="text-[#8A8A85]">•</span>
                  <a
                    href="https://3phuong.vn"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#2B5797] hover:underline text-[10px] font-mono"
                  >
                    Website
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Action Controls */}
          <div className="flex items-center space-x-2 shrink-0 self-end md:self-auto">
            <button
              onClick={() => onToggleBookmark(item.id)}
              className={`px-3 py-2 border text-xs font-semibold uppercase tracking-[0.15em] transition flex items-center space-x-1.5 ${
                isBookmarked
                  ? 'bg-[#141414] text-white border-[#141414]'
                  : 'bg-white text-[#141414] border-[#E0DED7] hover:bg-[#F4F4F2]'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-white text-white' : ''}`} />
              <span className="hidden sm:inline">{isBookmarked ? 'Đã Lưu' : 'Lưu Bộ Sưu Tập'}</span>
            </button>

            <button
              onClick={() => onOpenAiAssistant(item)}
              className="px-3.5 py-2 bg-[#2B5797] text-white font-bold text-xs uppercase tracking-[0.15em] hover:bg-[#1e3e6d] transition flex items-center space-x-1.5 shadow-sm"
            >
              <Bot className="w-4 h-4 text-amber-300" />
              <span>Hỏi AI về File</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 text-[#8A8A85] hover:text-[#141414] hover:bg-[#E0DED7]/40 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Selection Navigation Bar (Point 7) */}
        <div className="flex items-center space-x-1 px-4 md:px-6 py-2 bg-[#F9F8F5] border-b border-[#E0DED7] text-xs overflow-x-auto no-scrollbar">
          {[
            { id: '3d', label: 'Xem 3D Trực Quan', icon: Box },
            { id: '2d', label: 'Bản Vẽ 2D Drafting Sheet', icon: Layers },
            { id: 'parameters', label: 'Thông Số Technical', icon: FileText },
            { id: 'versions', label: 'Lịch Sử Phiên Bản', icon: History },
            { id: 'tutorial', label: 'Video Hướng Dẫn', icon: Video },
            { id: 'reviews', label: `Bình Luận (${commentsList.length})`, icon: MessageSquare },
            { id: 'faq', label: 'Hỏi Đáp FAQ', icon: ShieldCheck },
          ].map((tab) => {
            const IconComp = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-3.5 py-2 font-semibold uppercase tracking-[0.15em] text-[11px] flex items-center space-x-1.5 whitespace-nowrap transition border ${
                  isActive
                    ? 'bg-[#141414] text-white border-[#141414]'
                    : 'text-[#5A5A55] hover:text-[#141414] bg-white border-[#E0DED7]'
                }`}
              >
                <IconComp className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Main Body Content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 bg-[#F9F8F5]">
          {/* TAB 3D & GALLERY (Point 4 & Point 7) */}
          {activeTab === '3d' && (
            <div className="space-y-4">
              <Bim3DViewer item={item} />

              {/* Sub-images Thumbnail Gallery Row (3D, Front, Side, Top view) */}
              <div className="p-4 bg-white border border-[#E0DED7] space-y-2">
                <div className="text-[11px] uppercase tracking-wider font-bold text-[#8A8A85]">
                  Góc Nhìn Preview (1 Ảnh Chính + 4 Góc Chi Tiết):
                </div>
                <div className="grid grid-cols-4 gap-3">
                  {gallery.map((imgUrl, i) => (
                    <div
                      key={i}
                      onClick={() => setActiveGalleryIndex(i)}
                      className={`relative h-20 border-2 overflow-hidden cursor-pointer group transition ${
                        activeGalleryIndex === i ? 'border-[#2B5797]' : 'border-transparent hover:border-[#E0DED7]'
                      }`}
                    >
                      <img src={imgUrl} alt={`Preview ${i}`} className="w-full h-full object-cover group-hover:scale-105 transition" />
                      <span className="absolute bottom-1 left-1 bg-black/80 text-white font-mono text-[9px] px-1 py-0.2">
                        {i === 0 ? '3D ISO' : i === 1 ? 'Mặt Trước' : i === 2 ? 'Mặt Bên' : 'Mặt Bằng'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Product Info Description Box */}
              <div className="p-5 bg-white border border-[#E0DED7] text-xs text-[#5A5A55] leading-relaxed space-y-3">
                <h4 className="font-bold text-[#141414] text-base font-sans">Mô Tả Sản Phẩm & Tính Năng BIM:</h4>
                <p className="text-[#333] text-sm leading-relaxed">{item.description}</p>
                <div className="flex flex-wrap gap-2 pt-2 items-center">
                  <span className="text-[#8A8A85] uppercase tracking-wider text-[10px] font-bold">Phiên bản Revit hỗ trợ:</span>
                  {item.revitVersions.map((v) => (
                    <span key={v} className="px-2 py-0.5 bg-[#F9F8F5] text-[#141414] font-mono text-[11px] border border-[#E0DED7] font-bold">
                      Revit {v}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2D DRAFTING SHEET */}
          {activeTab === '2d' && (
            <div className="space-y-4">
              <Bim2DSheetViewer item={item} />
            </div>
          )}

          {/* TAB TECHNICAL PARAMETERS */}
          {activeTab === 'parameters' && (
            <div className="space-y-4">
              <ParameterInspector item={item} />
            </div>
          )}

          {/* TAB VERSION HISTORY (Lịch Sử Phiên Bản) (Point 7) */}
          {activeTab === 'versions' && (
            <div className="space-y-4 max-w-3xl mx-auto">
              <div className="bg-white p-5 border border-[#E0DED7]">
                <h4 className="font-bold text-base text-[#141414] mb-4 font-sans">Lịch Sử Cập Nhật Phiên Bản Family</h4>
                <div className="space-y-4">
                  {versionHistoryList.map((ver, idx) => (
                    <div key={idx} className="p-4 bg-[#F9F8F5] border border-[#E0DED7] space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="font-mono font-bold text-[#2B5797] text-sm">{ver.versionNumber}</span>
                        <span className="text-[10px] text-[#8A8A85] font-mono">{ver.releaseDate}</span>
                      </div>
                      <p className="text-xs text-[#333] leading-relaxed">{ver.description}</p>
                      <div className="text-[10px] text-[#8A8A85] uppercase font-semibold">Tương thích: {ver.revitCompatibility}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB VIDEO TUTORIAL (Point 7) */}
          {activeTab === 'tutorial' && (
            <div className="space-y-4 max-w-3xl mx-auto">
              <div className="bg-white p-5 border border-[#E0DED7] space-y-4">
                <h4 className="font-bold text-base text-[#141414] font-sans">Video Hướng Dẫn Chèn & Sử Dụng Family Trong Revit</h4>
                <div className="relative aspect-video bg-[#141414] flex flex-col items-center justify-center text-white border border-[#333] p-6 text-center">
                  <Video className="w-12 h-12 text-amber-400 mb-2 animate-bounce" />
                  <div className="font-bold text-sm">Hướng Dẫn Chèn {item.title} Vào Dự Án Revit</div>
                  <p className="text-xs text-gray-400 max-w-md mt-1">Các bước: Tải tệp .RFA -&gt; Insert -&gt; Load Family -&gt; Gán tham số Shared Parameter &amp; Điều chỉnh vật liệu 3D.</p>
                </div>
              </div>
            </div>
          )}

          {/* TAB COMMENTS & RATINGS */}
          {activeTab === 'reviews' && (
            <div className="space-y-6 max-w-3xl mx-auto">
              {/* Add Comment Form */}
              <form onSubmit={handleAddComment} className="bg-white p-5 border border-[#E0DED7] space-y-3">
                <h4 className="font-bold text-base text-[#141414] font-sans">Để lại đánh giá & góp ý về Family này</h4>
                <div className="flex items-center space-x-2 text-[#141414] text-xs">
                  <span className="text-[#8A8A85] uppercase tracking-wider text-[10px] font-bold">Đánh giá:</span>
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button
                      type="button"
                      key={s}
                      onClick={() => setUserRating(s)}
                      className="focus:outline-none"
                    >
                      <Star className={`w-4 h-4 ${s <= userRating ? 'fill-amber-400 text-amber-500' : 'text-[#E0DED7]'}`} />
                    </button>
                  ))}
                </div>
                <textarea
                  rows={3}
                  required
                  placeholder="Ghi nhận xét về thông số, khả năng khớp đường ống hay hiển thị mặt bằng..."
                  value={newCommentText}
                  onChange={(e) => setNewCommentText(e.target.value)}
                  className="w-full bg-[#F9F8F5] border border-[#E0DED7] p-3 text-xs text-[#141414] placeholder-[#8A8A85] focus:outline-none focus:border-[#141414]"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#141414] text-white font-bold text-[10px] uppercase tracking-[0.2em] hover:bg-[#2b2b2b] transition"
                >
                  Gửi Đánh Giá
                </button>
              </form>

              {/* Comments List */}
              <div className="space-y-3">
                {commentsList.map((c) => (
                  <div key={c.id} className="p-4 bg-white border border-[#E0DED7] text-xs space-y-1">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-[#141414]">{c.author}</span>
                        <span className="px-1.5 py-0.5 bg-[#F9F8F5] text-[#8A8A85] font-mono text-[10px] border border-[#E0DED7]">
                          {c.revitVersionUsed}
                        </span>
                      </div>
                      <div className="flex text-amber-500">
                        {[...Array(c.rating)].map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-500" />
                        ))}
                      </div>
                    </div>
                    <p className="text-[#5A5A55] leading-relaxed pt-1">{c.comment}</p>
                    <div className="text-[10px] text-[#8A8A85] pt-1 uppercase tracking-widest">{c.date}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {/* TAB FAQ & SUPPORT (Point 7) */}
          {activeTab === 'faq' && (
            <div className="space-y-4 max-w-3xl mx-auto font-sans">
              <div className="bg-white p-5 border border-[#E0DED7] space-y-4">
                <h4 className="font-bold text-base text-[#141414]">Câu Hỏi Thường Gặp Cho Family Revit Này (FAQ)</h4>
                <div className="space-y-3">
                  <div className="p-3.5 bg-[#F9F8F5] border border-[#E0DED7]">
                    <h5 className="font-bold text-xs text-[#2B5797]">Q: Family này có bị lỗi lệch nét 2D khi xuất PDF bản vẽ không?</h5>
                    <p className="text-xs text-[#5A5A55] mt-1 leading-relaxed">
                      A: Không. Tệp đã được kiểm tra nét che (Masking Region) 2D chuẩn ISO, tự động giấu mô hình 3D khi ở chế độ hiển thị Coarse/Medium trên mặt bằng.
                    </p>
                  </div>
                  <div className="p-3.5 bg-[#F9F8F5] border border-[#E0DED7]">
                    <h5 className="font-bold text-xs text-[#2B5797]">Q: Làm sao để map Shared Parameters vào dự án hiện tại?</h5>
                    <p className="text-xs text-[#5A5A55] mt-1 leading-relaxed">
                      A: Mở tab "Thông Số Technical" -&gt; Tải tệp Shared Parameter TXT đính kèm -&gt; Vào Revit: Manage -&gt; Shared Parameters -&gt; Load tệp TXT vừa tải.
                    </p>
                  </div>
                  <div className="p-3.5 bg-[#F9F8F5] border border-[#E0DED7]">
                    <h5 className="font-bold text-xs text-[#2B5797]">Q: Tôi dùng Revit 2021 có mở được file không?</h5>
                    <p className="text-xs text-[#5A5A55] mt-1 leading-relaxed">
                      A: Dữ liệu tương thích từ phiên bản {item.revitVersions[0]} trở lên. File .RFA đã được lưu ngược bản sao cho Revit {item.revitVersions[0]}.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer Download Bar (Point 8 - Prominent CTA) */}
        <div className="p-4 md:px-6 bg-[#F9F8F5] border-t border-[#E0DED7] flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center space-x-4 text-xs text-[#5A5A55]">
            <div>
              <span className="text-[#8A8A85]">Lượt tải:</span>{' '}
              <strong className="text-[#141414] font-mono">{item.downloadCount + (downloadSuccess ? 1 : 0)}</strong>
            </div>
            <div>
              <span className="text-[#8A8A85]">Đánh giá:</span>{' '}
              <strong className="text-[#141414] font-bold">★ {item.rating}</strong> ({item.ratingCount})
            </div>
            <div>
              <span className="text-[#8A8A85]">Dung lượng:</span>{' '}
              <span className="text-[#141414] font-mono font-bold">{item.fileSize}</span>
            </div>
          </div>

          <div className="flex items-center space-x-2 w-full sm:w-auto">
            {downloadSuccess && (
              <span className="text-[#2B5797] text-xs font-bold flex items-center space-x-1 animate-pulse mr-2">
                <Check className="w-4 h-4" />
                <span>Đang tải tệp xuống!</span>
              </span>
            )}

            {!item.price || item.price === 0 || isPurchased ? (
              <button
                onClick={() => handleSimulateDownload(item.fileType)}
                className="flex-1 sm:flex-initial px-6 py-3 bg-[#2B5797] hover:bg-[#1f4070] text-white font-bold text-xs uppercase tracking-[0.2em] transition flex items-center justify-center space-x-2 shadow-lg"
              >
                <Download className="w-4 h-4 text-amber-300" />
                <span>
                  {isPurchased ? `TẢI XUỐNG XÁC NHẬN .${item.fileType}` : `TẢI XUỐNG THƯ VIỆN .${item.fileType} (${item.fileSize})`}
                </span>
              </button>
            ) : (
              <button
                onClick={() => onBuyItem && onBuyItem(item)}
                className="flex-1 sm:flex-initial px-6 py-3 bg-[#141414] hover:bg-[#2b2b2b] text-white font-bold text-xs uppercase tracking-[0.15em] transition flex items-center justify-center space-x-2 shadow-lg"
              >
                <ShoppingBag className="w-4 h-4 text-amber-300" />
                <span>
                  MUA BẢN VẼ ({item.price.toLocaleString('vi-VN')}đ) - MỞ KHÓA TẢI
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
