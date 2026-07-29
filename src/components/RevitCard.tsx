import React, { useState } from 'react';
import { Download, Eye, Star, Bookmark, ShieldCheck, Check, Share2, FileText, Layers } from 'lucide-react';
import { RevitItem } from '../types';

interface RevitCardProps {
  item: RevitItem;
  onOpenItem: (item: RevitItem) => void;
  isBookmarked: boolean;
  onToggleBookmark: (itemId: string) => void;
  isPurchased?: boolean;
}

export const RevitCard: React.FC<RevitCardProps> = ({
  item,
  onOpenItem,
  isBookmarked,
  onToggleBookmark,
  isPurchased = false,
}) => {
  const [activeThumbIndex, setActiveThumbIndex] = useState<number>(0);
  const [isCopied, setIsCopied] = useState(false);

  // Gallery sub-images (3D, Front, Side, Top)
  const gallery = item.galleryUrls && item.galleryUrls.length > 0 
    ? [item.thumbnailUrl, ...item.galleryUrls.slice(0, 3)] 
    : [item.thumbnailUrl];

  const currentDisplayImage = gallery[activeThumbIndex] || item.thumbnailUrl;

  const isFree = !item.price || item.price === 0;
  const isPro = item.tier === 'PRO' || (item.price && item.price > 0 && item.price < 300000);
  const isVip = item.tier === 'VIP' || (item.price && item.price >= 300000);

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(window.location.href);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="bg-white border border-[#E0DED7] hover:border-[#141414] hover:shadow-lg transition-all duration-300 flex flex-col group relative">
      {/* Thumbnail Banner Area */}
      <div className="relative h-52 w-full overflow-hidden bg-[#141414] cursor-pointer" onClick={() => onOpenItem(item)}>
        <img
          src={currentDisplayImage}
          alt={item.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

        {/* Top Badges (Point 3 & Point 10) */}
        <div className="absolute top-3 left-3 flex items-center space-x-1.5 flex-wrap gap-y-1 z-10">
          <span className="px-2 py-0.5 bg-[#141414] text-white font-mono font-bold text-[10px] uppercase tracking-wider border border-white/20">
            .{item.fileType}
          </span>
          <span className="px-2 py-0.5 bg-white/90 backdrop-blur-md text-[#141414] font-semibold text-[10px] uppercase tracking-wider">
            {item.lod}
          </span>

          {/* Tier Badge: FREE / PRO / VIP */}
          {isFree ? (
            <span className="px-2 py-0.5 bg-emerald-500 text-white font-mono font-bold text-[10px] uppercase tracking-wider shadow-sm">
              FREE
            </span>
          ) : isPurchased ? (
            <span className="px-2 py-0.5 bg-emerald-600 text-white font-mono font-bold text-[10px] uppercase tracking-wider flex items-center space-x-1 shadow-sm">
              <Check className="w-3 h-3" />
              <span>ĐÃ MUA</span>
            </span>
          ) : isVip ? (
            <span className="px-2.5 py-0.5 bg-purple-600 text-amber-300 font-mono font-bold text-[10px] uppercase tracking-wider shadow-sm border border-amber-300/30">
              VIP
            </span>
          ) : (
            <span className="px-2.5 py-0.5 bg-amber-500 text-white font-mono font-bold text-[10px] uppercase tracking-wider shadow-sm">
              PRO
            </span>
          )}
        </div>

        {/* Top Right Bookmark Action */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleBookmark(item.id);
          }}
          className={`absolute top-3 right-3 p-2 transition z-10 ${
            isBookmarked
              ? 'bg-[#141414] text-white shadow ring-1 ring-white/30'
              : 'bg-white/90 text-[#141414] hover:bg-[#141414] hover:text-white border border-[#E0DED7]'
          }`}
          title={isBookmarked ? 'Bỏ lưu' : 'Lưu vào bộ sưu tập'}
        >
          <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-white' : ''}`} />
        </button>

        {/* Hover Quick Action Buttons Overlay Bar (Point 6: Preview, Download, Bookmark, Share, Quick View) */}
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex flex-col justify-center items-center p-3 space-y-2 pointer-events-none group-hover:pointer-events-auto">
          <div className="flex items-center space-x-2">
            <button
              onClick={() => onOpenItem(item)}
              className="p-2 bg-white text-[#141414] hover:bg-[#2B5797] hover:text-white transition shadow text-[10px] font-bold uppercase flex items-center space-x-1"
              title="Quick View / Xem Nhanh 3D"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Xem Nhanh</span>
            </button>
            <button
              onClick={() => onOpenItem(item)}
              className="p-2 bg-[#2B5797] text-white hover:bg-[#1f4070] transition shadow text-[10px] font-bold uppercase flex items-center space-x-1"
              title="Download File RFA/RVT"
            >
              <Download className="w-3.5 h-3.5 text-emerald-400" />
              <span>Tải Ngay</span>
            </button>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleBookmark(item.id);
              }}
              className={`p-2 transition text-[10px] font-bold flex items-center space-x-1 ${
                isBookmarked ? 'bg-amber-400 text-black' : 'bg-black/80 text-white hover:bg-black border border-white/20'
              }`}
              title="Lưu vào bộ sưu tập"
            >
              <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-black' : ''}`} />
              <span>{isBookmarked ? 'Đã Lưu' : 'Bộ Sưu Tập'}</span>
            </button>
            <button
              onClick={handleShare}
              className="p-2 bg-black/80 hover:bg-black text-white border border-white/20 transition text-[10px] font-bold flex items-center space-x-1"
              title="Chia sẻ liên kết"
            >
              {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{isCopied ? 'Đã Cóp' : 'Chia Sẻ'}</span>
            </button>
          </div>
        </div>

        {/* 3D Indicator & Dimensions Text (Point 3) */}
        <div className="absolute bottom-3 left-3 text-[10px] font-mono text-white bg-black/80 backdrop-blur-md px-2 py-0.5 border border-white/10 z-10 flex items-center space-x-2">
          <span className="font-bold text-amber-300">3D</span>
          <span className="text-gray-200">{item.dimensionsSummary}</span>
        </div>

        {/* Sub-thumbnail Preview Selector Dots/Pills (Point 4) */}
        {gallery.length > 1 && (
          <div className="absolute bottom-3 right-3 flex items-center space-x-1 z-10 opacity-80 group-hover:opacity-100 transition">
            {gallery.map((_, idx) => (
              <button
                key={idx}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveThumbIndex(idx);
                }}
                className={`w-2 h-2 transition-all ${
                  activeThumbIndex === idx ? 'bg-amber-400 w-4' : 'bg-white/60 hover:bg-white'
                }`}
                title={`Xem góc ảnh ${idx + 1}`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Card Body Details */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          {/* Category Tag & Revit Version */}
          <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.18em] font-bold text-[#2B5797] mb-1.5">
            <span className="truncate max-w-[170px] bg-[#2B5797]/5 px-1.5 py-0.5 border border-[#2B5797]/15">
              {item.categoryNameVi}
            </span>
            <span className="font-mono text-[#8A8A85]">
              REVIT {item.revitVersions[item.revitVersions.length - 1]}+
            </span>
          </div>

          {/* Title */}
          <h3
            onClick={() => onOpenItem(item)}
            className="font-bold text-sm sm:text-base text-[#141414] group-hover:text-[#2B5797] transition cursor-pointer line-clamp-2 leading-snug tracking-tight font-sans"
          >
            {item.title}
          </h3>

          <p className="text-xs text-[#5A5A55] line-clamp-2 mt-1.5 leading-relaxed font-sans">
            {item.description}
          </p>

          {/* Metadata Row: Size, Version, Updated Date (Point 5) */}
          <div className="flex flex-wrap items-center gap-2 mt-2 pt-1 text-[10px] text-[#8A8A85] font-mono border-t border-dashed border-[#E0DED7]">
            <span className="bg-[#F9F8F5] px-1.5 py-0.5 border border-[#E0DED7] font-bold text-[#141414]">
              💾 {item.fileSize}
            </span>
            <span className="bg-[#F9F8F5] px-1.5 py-0.5 border border-[#E0DED7]">
              v2.3 (2025+)
            </span>
            <span className="text-[9.5px]">
              Cập nhật {item.updatedAt}
            </span>
          </div>
        </div>

        {/* Author Info & Rating Row (Point 9 & Point 3) */}
        <div className="pt-2 border-t border-[#E0DED7] space-y-2">
          <div className="flex items-center justify-between text-xs">
            {/* Author with verified check badge */}
            <div className="flex items-center space-x-1.5 truncate max-w-[170px]">
              <span className="text-[#141414] font-medium text-xs truncate">{item.authorName}</span>
              {item.isVerified && (
                <div className="w-3.5 h-3.5 bg-[#2B5797] rounded-full text-white flex items-center justify-center text-[8px] font-bold shrink-0" title="Tác giả đã xác thực">
                  ✓
                </div>
              )}
            </div>

            {/* Rating & File size / Downloads */}
            <div className="flex items-center space-x-1.5 text-[10px] text-[#8A8A85] font-mono shrink-0">
              <span className="flex items-center space-x-0.5 text-[#141414] font-bold">
                <Star className="w-3 h-3 fill-amber-400 text-amber-500" />
                <span>{item.rating}</span>
              </span>
              <span>• ↓{item.downloadCount > 1000 ? `${(item.downloadCount / 1000).toFixed(1)}k` : item.downloadCount}</span>
            </div>
          </div>

          {/* Action Buttons Row: "XEM CHI TIẾT" & Prominent "DOWNLOAD (SIZE)" */}
          <div className="grid grid-cols-2 gap-2 pt-0.5">
            <button
              onClick={() => onOpenItem(item)}
              className="py-2 bg-[#F9F8F5] hover:bg-[#E0DED7] text-[#141414] font-bold text-[10px] uppercase tracking-[0.1em] transition flex items-center justify-center space-x-1 border border-[#E0DED7]"
            >
              <Eye className="w-3.5 h-3.5 text-[#5A5A55]" />
              <span>Xem Chi Tiết</span>
            </button>

            <button
              onClick={() => onOpenItem(item)}
              className={`py-2 font-extrabold text-[10px] uppercase tracking-[0.08em] transition flex items-center justify-center space-x-1 border shadow-sm ${
                isFree || isPurchased
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-600'
                  : 'bg-[#2B5797] hover:bg-[#1e3e6d] text-white border-[#2B5797]'
              }`}
            >
              <Download className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              <span className="truncate">
                {isFree ? `TẢI (${item.fileSize})` : isPurchased ? `TẢI LAI (${item.fileSize})` : `MUA ${(item.price! / 1000).toFixed(0)}K`}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
