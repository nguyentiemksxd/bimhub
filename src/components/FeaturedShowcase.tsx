import React, { useState } from 'react';
import { Trophy, Star, Sparkles, Flame, Gem, ChevronRight, Download, Eye, Bookmark } from 'lucide-react';
import { RevitItem } from '../types';

interface FeaturedShowcaseProps {
  items: RevitItem[];
  onOpenItem: (item: RevitItem) => void;
  bookmarkedIds: string[];
  onToggleBookmark: (itemId: string) => void;
  purchasedItemIds: string[];
}

type ShowcaseTab = 'top_downloads' | 'top_rated' | 'newest' | 'trending' | 'premium';

export const FeaturedShowcase: React.FC<FeaturedShowcaseProps> = ({
  items,
  onOpenItem,
  bookmarkedIds,
  onToggleBookmark,
  purchasedItemIds,
}) => {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>('top_downloads');

  const getFilteredItems = (): RevitItem[] => {
    const list = [...items];
    switch (activeTab) {
      case 'top_downloads':
        return list.sort((a, b) => b.downloadCount - a.downloadCount).slice(0, 6);
      case 'top_rated':
        return list.sort((a, b) => b.rating - a.rating).slice(0, 6);
      case 'newest':
        return list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 6);
      case 'trending':
        return list.sort((a, b) => b.viewCount - a.viewCount).slice(0, 6);
      case 'premium':
        return list.filter((i) => i.tier === 'PRO' || i.tier === 'VIP' || (i.price && i.price > 0)).slice(0, 6);
      default:
        return list.slice(0, 6);
    }
  };

  const currentItems = getFilteredItems();

  const tabs: Array<{ id: ShowcaseTab; label: string; icon: React.ReactNode }> = [
    { id: 'top_downloads', label: '🏆 Top Tải Nhiều Nhất', icon: <Trophy className="w-3.5 h-3.5 text-amber-500" /> },
    { id: 'top_rated', label: '⭐ Đánh Giá Cao Nhất', icon: <Star className="w-3.5 h-3.5 text-amber-400" /> },
    { id: 'newest', label: '🆕 Mới Cập Nhật', icon: <Sparkles className="w-3.5 h-3.5 text-blue-500" /> },
    { id: 'trending', label: '🔥 Đang Thịnh Hành', icon: <Flame className="w-3.5 h-3.5 text-orange-500" /> },
    { id: 'premium', label: '💎 Premium & VIP', icon: <Gem className="w-3.5 h-3.5 text-purple-500" /> },
  ];

  return (
    <section className="bg-white border-b border-[#E0DED7] py-8 px-4 sm:px-6 lg:px-8 my-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header Title */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#E0DED7]">
          <div>
            <div className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#2B5797] mb-1 flex items-center space-x-1.5">
              <span className="w-2 h-2 bg-[#2B5797] animate-pulse"></span>
              <span>Bảng Xếp Hạng & Đề Xuất Hệ Thống</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#141414]">
              Family Nổi Bật Trong Tuần
            </h2>
          </div>

          {/* Showcase Tabs */}
          <div className="flex items-center space-x-1 overflow-x-auto pb-1 no-scrollbar bg-[#F9F8F5] p-1 border border-[#E0DED7]">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider whitespace-nowrap transition flex items-center space-x-1.5 ${
                  activeTab === tab.id
                    ? 'bg-[#2B5797] text-white shadow-sm'
                    : 'text-[#5A5A55] hover:text-[#141414] hover:bg-white'
                }`}
              >
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Showcase Grid (6 Cards) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3.5">
          {currentItems.map((item) => {
            const isBookmarked = bookmarkedIds.includes(item.id);
            const isPurchased = purchasedItemIds.includes(item.id);
            const isFree = !item.price || item.price === 0;

            return (
              <div
                key={item.id}
                onClick={() => onOpenItem(item)}
                className="bg-[#F9F8F5] border border-[#E0DED7] hover:border-[#2B5797] transition-all duration-200 group cursor-pointer flex flex-col justify-between p-3.5 relative"
              >
                {/* Image & Badges */}
                <div>
                  <div className="relative h-36 w-full overflow-hidden bg-[#141414] mb-3">
                    <img
                      src={item.thumbnailUrl}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-90 group-hover:opacity-100"
                    />
                    <div className="absolute top-2 left-2 flex items-center space-x-1">
                      <span className="px-1.5 py-0.5 bg-[#2B5797] text-white font-mono font-bold text-[9px] uppercase">
                        .{item.fileType}
                      </span>
                      <span className="px-1.5 py-0.5 bg-white text-[#141414] font-bold text-[9px]">
                        {item.lod}
                      </span>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleBookmark(item.id);
                      }}
                      className="absolute top-2 right-2 p-1.5 bg-black/70 hover:bg-black text-white transition"
                    >
                      <Bookmark className={`w-3 h-3 ${isBookmarked ? 'fill-white' : ''}`} />
                    </button>
                  </div>

                  <div className="text-[9px] uppercase tracking-wider font-bold text-[#2B5797] mb-1">
                    {item.categoryNameVi}
                  </div>

                  <h3 className="font-bold text-sm text-[#141414] group-hover:text-[#2B5797] transition line-clamp-2 leading-snug tracking-tight font-sans">
                    {item.title}
                  </h3>
                </div>

                {/* Footer Metrics */}
                <div className="pt-3 mt-3 border-t border-[#E0DED7] flex items-center justify-between text-[10px] font-mono">
                  <div className="text-[#8A8A85]">
                    <span className="font-bold text-[#141414]">↓ {item.downloadCount}</span> lượt
                  </div>
                  <div className="flex items-center space-x-1 text-[#2B5797] font-bold uppercase tracking-wider">
                    <span>Chi tiết</span>
                    <ChevronRight className="w-3 h-3" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
