import React, { useState } from 'react';
import { Download, Cpu, CheckCircle2, ExternalLink, Zap, Shield, Sparkles } from 'lucide-react';

export const RevitPluginBanner: React.FC = () => {
  const [isOpenModal, setIsOpenModal] = useState(false);

  return (
    <>
      <section className="bg-[#141414] text-white py-8 px-4 sm:px-6 lg:px-8 border-y border-[#2B5797]">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6">
          {/* Left Intro Text */}
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center space-x-2">
              <span className="px-2 py-0.5 bg-[#2B5797] text-white font-mono text-[10px] font-bold uppercase tracking-widest">
                PLUGIN HỖ TRỢ REVIT 2020 - 2026
              </span>
              <span className="text-amber-400 text-xs font-mono font-bold flex items-center space-x-1">
                <Zap className="w-3.5 h-3.5 fill-amber-400" />
                <span>DIRECT INSERT</span>
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight font-sans">
              Plugin BIMHub cho Revit — Tìm & Chèn Trực Tiếp Vào Mô Hình
            </h3>
            <p className="text-xs text-gray-300 leading-relaxed font-sans">
              Không cần tải thủ công và kéo thả file! Tìm kiếm 15,820+ Family, Shared Parameters chuẩn BIM ngay trong giao diện Revit với 1 click.
            </p>
          </div>

          {/* Right Action Buttons */}
          <div className="flex items-center space-x-3 shrink-0">
            <button
              onClick={() => setIsOpenModal(true)}
              className="px-4 py-2.5 bg-[#2B5797] hover:bg-[#1f4070] text-white text-xs font-bold uppercase tracking-wider transition flex items-center space-x-2 shadow-md border border-blue-400/30"
            >
              <Cpu className="w-4 h-4 text-amber-300" />
              <span>Xem Thử Plugin</span>
            </button>

            <a
              href="#download-plugin"
              onClick={(e) => {
                e.preventDefault();
                alert('Đã tải Plugin 3 PHƯƠNG BIMHub cho Revit (v2.4 - Support Revit 2020-2026). Đang khởi tạo bộ cài installer .MSI...');
              }}
              className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-wider transition flex items-center space-x-2 shadow-md"
            >
              <Download className="w-4 h-4" />
              <span>Tải Plugin (.MSI)</span>
            </a>
          </div>
        </div>
      </section>

      {/* Plugin Modal Information */}
      {isOpenModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white text-[#141414] max-w-2xl w-full p-6 sm:p-8 border-2 border-[#2B5797] shadow-2xl relative space-y-6">
            <button
              onClick={() => setIsOpenModal(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-black font-mono text-lg"
            >
              ✕
            </button>

            <div className="flex items-center space-x-3 border-b border-[#E0DED7] pb-4">
              <div className="p-3 bg-[#2B5797] text-white">
                <Cpu className="w-6 h-6 text-amber-300" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-mono font-bold text-[#2B5797] tracking-widest">
                  3 PHƯƠNG BIM ADDS-IN
                </span>
                <h3 className="text-xl font-bold tracking-tight font-sans">
                  BIMHub Revit Extension v2.4
                </h3>
              </div>
            </div>

            <div className="space-y-4 text-xs leading-relaxed text-[#5A5A55]">
              <p className="font-semibold text-[#141414]">
                Tính năng độc quyền vượt trội dành cho KTS & Kỹ sư Revit MEP / Structural / Architecture:
              </p>

              <ul className="space-y-2.5">
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Tìm kiếm thông minh:</strong> Tra cứu Family theo tên, mã OmniClass, Uniclass và hãng sản xuất ngay trên ribbon Revit.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>1-Click Direct Placement:</strong> Tự động tải và kích hoạt lệnh Place Component trực tiếp vào mặt bằng/3D view.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Tự động gán Shared Parameters:</strong> Đồng bộ tham số chuẩn vào Project file mà không lo trùng lặp GUID.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Kiểm tra phiên bản tự động:</strong> Nhận thông báo khi Family trong thư viện dự án có bản cập nhật LOD mới.</span>
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-[#E0DED7] flex items-center justify-between">
              <span className="text-[10px] font-mono text-[#8A8A85]">
                Dung lượng: 12.4 MB • Tương thích Revit 2020, 2021, 2022, 2023, 2024, 2025, 2026
              </span>
              <button
                onClick={() => {
                  setIsOpenModal(false);
                  alert('Cài đặt thành công! Mở Revit và kiểm tra Tab "3 PHƯƠNG BIMHub" trên Ribbon bar.');
                }}
                className="px-5 py-2 bg-[#2B5797] hover:bg-[#1f4070] text-white text-xs font-bold uppercase tracking-wider"
              >
                Cài Đặt Plugin
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
