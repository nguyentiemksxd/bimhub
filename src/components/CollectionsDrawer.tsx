import React from 'react';
import { X, Bookmark, Trash2, Box, Download, FileText } from 'lucide-react';
import { RevitItem } from '../types';

interface CollectionsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  bookmarkedItems: RevitItem[];
  onRemoveBookmark: (itemId: string) => void;
  onOpenItem: (item: RevitItem) => void;
}

export const CollectionsDrawer: React.FC<CollectionsDrawerProps> = ({
  isOpen,
  onClose,
  bookmarkedItems,
  onRemoveBookmark,
  onOpenItem,
}) => {
  if (!isOpen) return null;

  const handleExportCollectionList = () => {
    let text = `# BIMHub Saved Revit Collection Export\nDate: ${new Date().toLocaleDateString()}\n\n`;
    bookmarkedItems.forEach((item, idx) => {
      text += `${idx + 1}. [${item.fileType}] ${item.title}\n`;
      text += `   Category: ${item.categoryNameVi} | LOD: ${item.lod} | Size: ${item.fileSize}\n`;
      text += `   Dimensions: ${item.dimensionsSummary}\n`;
      text += `   Author: ${item.authorName}\n\n`;
    });

    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `BIMHub_Saved_Collection_${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm animate-fade-in font-sans">
      <div className="bg-white border-l border-[#E0DED7] w-full max-w-md h-full flex flex-col shadow-2xl text-[#141414]">
        {/* Drawer Header */}
        <div className="flex items-center justify-between p-5 bg-[#F9F8F5] border-b border-[#E0DED7]">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 bg-[#141414] text-white flex items-center justify-center">
              <Bookmark className="w-4 h-4 fill-white" />
            </div>
            <div>
              <h3 className="font-bold text-base text-[#141414] font-sans">Bộ Sưu Tập Đã Lưu</h3>
              <p className="text-xs text-[#5A5A55]">{bookmarkedItems.length} tệp thư viện đã lưu</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 text-[#8A8A85] hover:text-[#141414] hover:bg-[#E0DED7]/40 transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F9F8F5]">
          {bookmarkedItems.length > 0 ? (
            bookmarkedItems.map((item) => (
              <div
                key={item.id}
                className="p-3 bg-white border border-[#E0DED7] flex items-center justify-between gap-3 hover:border-[#141414] transition"
              >
                <div className="flex items-center space-x-3 cursor-pointer flex-1 overflow-hidden" onClick={() => onOpenItem(item)}>
                  <img
                    src={item.thumbnailUrl}
                    alt={item.title}
                    className="w-12 h-12 object-cover shrink-0 border border-[#E0DED7]"
                  />
                  <div className="truncate">
                    <div className="font-bold text-xs text-[#141414] truncate">{item.title}</div>
                    <div className="text-[10px] text-[#8A8A85] flex items-center space-x-2 mt-0.5">
                      <span className="text-[#2B5797] font-mono font-bold">.{item.fileType}</span>
                      <span>• {item.lod}</span>
                      <span>• {item.fileSize}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => onRemoveBookmark(item.id)}
                  className="p-2 text-rose-600 hover:bg-rose-50 transition shrink-0"
                  title="Xóa khỏi bộ sưu tập"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          ) : (
            <div className="text-center py-16 space-y-3">
              <div className="w-12 h-12 bg-white border border-[#E0DED7] flex items-center justify-center text-[#8A8A85] mx-auto">
                <Bookmark className="w-6 h-6" />
              </div>
              <p className="text-xs text-[#8A8A85]">Bạn chưa lưu tệp thư viện Revit nào.</p>
            </div>
          )}
        </div>

        {/* Drawer Footer Actions */}
        {bookmarkedItems.length > 0 && (
          <div className="p-4 bg-white border-t border-[#E0DED7]">
            <button
              onClick={handleExportCollectionList}
              className="w-full py-2.5 bg-[#141414] hover:bg-[#2b2b2b] text-white font-bold text-xs uppercase tracking-[0.2em] transition flex items-center justify-center space-x-2"
            >
              <FileText className="w-4 h-4" />
              <span>Xuất Danh Sách Thư Viện (.TXT)</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
