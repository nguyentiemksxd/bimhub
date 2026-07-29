import React from 'react';
import { ArrowUp, Box, FileText, Globe, Mail, Phone, MapPin, ShieldCheck, HelpCircle, ExternalLink, DownloadCloud, Sparkles } from 'lucide-react';

interface FooterProps {
  onOpenSharedParamModal: () => void;
  onOpenUploadModal: () => void;
  onSelectCategory: (cat: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenSharedParamModal,
  onOpenUploadModal,
  onSelectCategory,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#141414] text-gray-300 border-t border-[#2a2a2a] pt-12 pb-8 px-4 sm:px-6 lg:px-8 font-sans mt-12 relative">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Column 1: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={scrollToTop}>
              <div className="w-11 h-11 bg-[#2B5797] text-white flex flex-col items-center justify-center font-bold shadow-lg">
                <span className="text-sm font-mono tracking-tighter leading-none font-black text-amber-300">TP</span>
                <span className="text-[8px] font-mono tracking-widest text-white font-extrabold">BIM</span>
              </div>
              <div>
                <div className="flex items-baseline space-x-2">
                  <span className="font-sans font-black text-2xl tracking-tight text-white">
                    BIMHub
                  </span>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#2B5797] font-mono bg-[#2B5797]/20 px-1.5 py-0.5 border border-[#2B5797]/40">
                    by 3 PHƯƠNG
                  </span>
                </div>
                <p className="text-[9px] uppercase tracking-[0.18em] text-gray-400 font-bold mt-0.5">
                  Nền Tảng Quản Lý & Chia Sẻ Thư Viện Revit Family Việt Nam
                </p>
              </div>
            </div>

            <p className="text-xs text-gray-400 leading-relaxed font-sans pr-4">
              BIMHub cung cấp hơn 15.820+ tệp dữ liệu Revit Family (.RFA), Dự án (.RVT), Chi tiết CAD (.DWG) được chuẩn hóa cấu trúc tham số ISO 19650 và tích hợp Plugin chèn trực tiếp cho KTS & Kỹ sư MEP.
            </p>

            <div className="space-y-2 text-xs text-gray-300 font-mono pt-1">
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-[#2B5797] shrink-0" />
                <span>Trụ sở: Hà Nội & TP. Hồ Chí Minh, Việt Nam</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-[#2B5797] shrink-0" />
                <span>Hotline / Zalo hỗ trợ: <strong>0988.123.456</strong></span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-[#2B5797] shrink-0" />
                <span>Email liên hệ: <strong>support@3phuong.vn</strong></span>
              </div>
            </div>
          </div>

          {/* Column 2: Thư Viện Theo Chuyên Ngành */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white border-b border-gray-800 pb-2 flex items-center space-x-1.5">
              <Box className="w-3.5 h-3.5 text-[#2B5797]" />
              <span>Chuyên Ngành BIM</span>
            </h4>
            <ul className="space-y-2 text-xs text-gray-400 font-medium">
              <li>
                <button onClick={() => onSelectCategory('Architecture')} className="hover:text-white transition flex items-center space-x-1.5">
                  <span>› Kiến Trúc & Cửa Đi</span>
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('Structure')} className="hover:text-white transition flex items-center space-x-1.5">
                  <span>› Kết Cấu Bê Tông & Thép</span>
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('MEP_HVAC')} className="hover:text-white transition flex items-center space-x-1.5">
                  <span>› MEP - Điều Hòa VRV / FCU</span>
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('MEP_Plumbing')} className="hover:text-white transition flex items-center space-x-1.5">
                  <span>› MEP - Máy Bơm & Cấp Nước</span>
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('MEP_Electrical')} className="hover:text-white transition flex items-center space-x-1.5">
                  <span>› MEP - Tủ Điện & Đèn Chiếu Sáng</span>
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('DrawingSheet')} className="hover:text-white transition flex items-center space-x-1.5">
                  <span>› Bản Vẽ Dàn Trang & Biện Pháp</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Hướng Dẫn & Tài Nguyên */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white border-b border-gray-800 pb-2 flex items-center space-x-1.5">
              <FileText className="w-3.5 h-3.5 text-amber-400" />
              <span>Hướng Dẫn & Quy Chuẩn</span>
            </h4>
            <ul className="space-y-2 text-xs text-gray-400 font-medium">
              <li>
                <button onClick={onOpenSharedParamModal} className="hover:text-amber-300 transition flex items-center space-x-1 text-amber-400 font-bold">
                  <Sparkles className="w-3 h-3 shrink-0" />
                  <span>Trình Tạo Shared Parameters</span>
                </button>
              </li>
              <li>
                <button onClick={onOpenUploadModal} className="hover:text-white transition flex items-center space-x-1">
                  <span>› Hướng Dẫn Upload Family</span>
                </button>
              </li>
              <li>
                <a href="#plugin-section" className="hover:text-white transition flex items-center space-x-1">
                  <span>› Cài Đặt Extension Cho Revit</span>
                </a>
              </li>
              <li>
                <a href="https://3phuong.vn" target="_blank" rel="noopener noreferrer" className="hover:text-white transition flex items-center space-x-1">
                  <span>› Tiêu Chuẩn Naming Revit 2025</span>
                </a>
              </li>
              <li>
                <a href="https://3phuong.vn" target="_blank" rel="noopener noreferrer" className="hover:text-white transition flex items-center space-x-1">
                  <span>› Quy Định Khảo Sát LOD 200-400</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Liên Kết & Điều Khoản */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white border-b border-gray-800 pb-2 flex items-center space-x-1.5">
              <Globe className="w-3.5 h-3.5 text-emerald-400" />
              <span>Liên Kết & Pháp Lý</span>
            </h4>
            <ul className="space-y-2 text-xs text-gray-400 font-medium">
              <li><a href="https://3phuong.vn" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">› Website 3 PHƯƠNG</a></li>
              <li><a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">› Cộng Đồng Revit Việt Nam</a></li>
              <li><a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">› Kênh Video Hướng Dẫn</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); alert('Chính sách bản quyền: Tất cả file tải về tuân thủ giấy phép CC-BY và thương mại hợp pháp.'); }} className="hover:text-white transition">› Điều Khoản Sử Dụng</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); alert('Chính sách bảo mật: Thông tin tài khoản người dùng được bảo vệ an toàn.'); }} className="hover:text-white transition">› Chính Sách Bản Quyền</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar & Version Info */}
        <div className="pt-6 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <div className="flex items-center space-x-3">
            <span className="font-mono text-[10px] bg-[#222] text-amber-300 px-2 py-0.5 border border-amber-300/30">
              v2.4 LTS BUILD
            </span>
            <span>© 2026 <strong>3 PHƯƠNG BIM SOLUTION</strong>. Tất cả quyền được bảo lưu.</span>
          </div>

          {/* Back to Top Floating Button (Point 15) */}
          <button
            onClick={scrollToTop}
            className="px-4 py-2 bg-[#2B5797] hover:bg-[#1f4070] text-white text-xs font-bold uppercase tracking-wider transition flex items-center space-x-2 shadow-md"
          >
            <ArrowUp className="w-3.5 h-3.5 text-amber-300" />
            <span>Quay Lên Đầu Trang</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
