import React, { useState } from 'react';
import { UploadCloud, X, FileCheck, CheckCircle, Plus, Trash2, Tag, Layers, Box } from 'lucide-react';
import { RevitItem, RevitFileType, BimCategory, LodLevel } from '../types';

interface UploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUploadSuccess: (item: RevitItem) => void;
}

export const UploadModal: React.FC<UploadModalProps> = ({ isOpen, onClose, onUploadSuccess }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [fileType, setFileType] = useState<RevitFileType>('RFA');
  const [category, setCategory] = useState<BimCategory>('Architecture');
  const [revitVersions, setRevitVersions] = useState<string[]>(['2023', '2024', '2025']);
  const [lod, setLod] = useState<LodLevel>('LOD 350');
  const [authorName, setAuthorName] = useState('KTS. Nguyễn Hoàng');
  const [authorRole, setAuthorRole] = useState('BIM Specialist');
  const [dimensionsSummary, setDimensionsSummary] = useState('R: 1200mm x C: 2200mm x S: 150mm');
  const [tagsInput, setTagsInput] = useState('Revit, Family, Parametric');
  const [license, setLicense] = useState<'Free' | 'Commercial' | 'CC-BY'>('Free');
  const [price, setPrice] = useState<number>(0);

  // Parameters list state
  const [parameters, setParameters] = useState<
    Array<{ name: string; value: string; unit: string; group: 'Dimensions' | 'Materials & Finishes' | 'Identity Data' }>
  >([
    { name: 'Width (Chiều rộng)', value: '1200', unit: 'mm', group: 'Dimensions' },
    { name: 'Height (Chiều cao)', value: '2200', unit: 'mm', group: 'Dimensions' },
    { name: 'Fire Rating', value: '60 phút', unit: '', group: 'Identity Data' },
  ]);

  const [dragActive, setDragActive] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleAddParam = () => {
    setParameters([
      ...parameters,
      { name: 'New Parameter', value: '100', unit: 'mm', group: 'Dimensions' },
    ]);
  };

  const handleRemoveParam = (index: number) => {
    setParameters(parameters.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newItem: RevitItem = {
      id: `revit-user-${Date.now()}`,
      title,
      description: description || 'Tệp bản vẽ / Revit Family do người dùng đóng góp cho cộng đồng BIMHub.',
      fileType,
      category,
      categoryNameVi: getCategoryViName(category),
      revitVersions,
      lod,
      fileSize: '6.5 MB',
      downloadCount: 1,
      viewCount: 12,
      rating: 5.0,
      ratingCount: 1,
      authorName: authorName || 'KTS. Cộng Đồng',
      authorRole: authorRole || 'BIM Engineer',
      isVerified: true,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
      thumbnailUrl: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80',
      tags: tagsInput.split(',').map((t) => t.trim()).filter(Boolean),
      license: price > 0 ? 'Commercial' : license,
      price: price || 0,
      geometryType: category === 'ConstructionMethod' ? 'excavation' : 'door',
      color3d: '#3b82f6',
      dimensionsSummary,
      familyTypes: [
        {
          typeName: `${title.replace(/\s+/g, '_')}_Type1`,
          parameters: parameters.map((p, idx) => ({
            id: `p-${idx}`,
            name: p.name,
            value: p.value,
            unit: p.unit,
            group: p.group,
            isShared: true,
          })),
        },
      ],
      comments: [],
    };

    onUploadSuccess(newItem);
    onClose();
  };

  const getCategoryViName = (cat: BimCategory): string => {
    switch (cat) {
      case 'Architecture':
        return 'Kiến Trúc';
      case 'Structure':
        return 'Kết Cấu';
      case 'MEP_Plumbing':
        return 'Cơ Điện - Cấp Tắm Nước PCCC';
      case 'MEP_HVAC':
        return 'Cơ Điện - Điều Hòa Thông Phong';
      case 'MEP_Electrical':
        return 'Cơ Điện - Thiết Bị Điện';
      case 'Furniture':
        return 'Nội Thất';
      case 'Landscape':
        return 'Cảnh Quan';
      case 'DrawingSheet':
        return 'Bản Vẽ Dàn Trang Sheet';
      case 'ConstructionMethod':
        return 'Biện Pháp Thi Công';
      default:
        return 'Kiến Trúc';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in font-sans">
      <div className="bg-white border border-[#E0DED7] w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden text-[#141414]">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#F9F8F5] border-b border-[#E0DED7]">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-[#141414] text-white flex items-center justify-center">
              <UploadCloud className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif italic font-medium text-lg text-[#141414]">Đăng Tải Bản Vẽ & Thư Viện Revit</h3>
              <p className="text-xs text-[#5A5A55]">Chia sẻ dữ liệu BIM Revit Family (.rfa, .rvt, .ifc, .dwg) tới cộng đồng</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 text-[#8A8A85] hover:text-[#141414] hover:bg-[#E0DED7]/40 transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Form Content */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6 text-xs bg-[#F9F8F5]">
          {/* File Upload Drag & Drop Area */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragActive(true);
            }}
            onDragLeave={() => setDragActive(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragActive(false);
              if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                const file = e.dataTransfer.files[0];
                setUploadedFileName(file.name);
                if (!title) setTitle(file.name.replace(/\.[^/.]+$/, ''));
              }
            }}
            className={`border-2 border-dashed p-6 text-center cursor-pointer transition ${
              dragActive ? 'border-[#141414] bg-white' : 'border-[#E0DED7] bg-white hover:border-[#141414]'
            }`}
          >
            <input
              type="file"
              accept=".rfa,.rvt,.dwg,.ifc,.pdf"
              onChange={(e) => {
                if (e.target.files && e.target.files[0]) {
                  const file = e.target.files[0];
                  setUploadedFileName(file.name);
                  if (!title) setTitle(file.name.replace(/\.[^/.]+$/, ''));
                }
              }}
              className="hidden"
              id="file-upload-input"
            />
            <label htmlFor="file-upload-input" className="cursor-pointer flex flex-col items-center space-y-2">
              <div className="w-12 h-12 bg-[#F9F8F5] flex items-center justify-center text-[#141414] border border-[#E0DED7]">
                <UploadCloud className="w-6 h-6" />
              </div>
              {uploadedFileName ? (
                <div className="flex items-center space-x-2 text-[#2B5797] font-bold">
                  <CheckCircle className="w-4 h-4" />
                  <span>Đã chọn file: {uploadedFileName}</span>
                </div>
              ) : (
                <>
                  <div className="font-semibold text-[#141414]">
                    Kéo thả file <span className="text-[#2B5797] font-bold">.RFA, .RVT, .DWG, .IFC, .PDF</span> vào đây hoặc Click để chọn
                  </div>
                  <div className="text-[11px] text-[#8A8A85]">Hỗ trợ tối đa 250MB per file • Đã gán đầy đủ Connector & Parameters</div>
                </>
              )}
            </label>
          </div>

          {/* Grid Metadata */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-[#8A8A85] uppercase tracking-wider text-[10px] mb-1">Tên Family / Bản Vẽ *</label>
              <input
                type="text"
                required
                placeholder="VD: Cửa Gỗ Công Nghiệp 2 Cánh PCCC 120 Phút"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-white border border-[#E0DED7] p-2.5 text-[#141414] placeholder-[#8A8A85] focus:outline-none focus:border-[#141414]"
              />
            </div>

            <div>
              <label className="block font-bold text-[#8A8A85] uppercase tracking-wider text-[10px] mb-1">Định Dạng File (Extension)</label>
              <select
                value={fileType}
                onChange={(e) => setFileType(e.target.value as RevitFileType)}
                className="w-full bg-white border border-[#E0DED7] p-2.5 text-[#141414] outline-none"
              >
                <option value="RFA">.RFA (Revit Family)</option>
                <option value="RVT">.RVT (Revit Full Project)</option>
                <option value="DWG">.DWG (AutoCAD Drawing)</option>
                <option value="IFC">.IFC (BIM Open Standard)</option>
                <option value="PDF">.PDF (Sheet Drawing)</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-[#8A8A85] uppercase tracking-wider text-[10px] mb-1">Hạng Mục BIM (Category)</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as BimCategory)}
                className="w-full bg-white border border-[#E0DED7] p-2.5 text-[#141414] outline-none"
              >
                <option value="Architecture">Kiến Trúc (Architecture)</option>
                <option value="Structure">Kết Cấu (Structure)</option>
                <option value="MEP_Plumbing">Cơ Điện - Cấp Tắm Nước PCCC</option>
                <option value="MEP_HVAC">Cơ Điện - Điều Hòa Thông Phong</option>
                <option value="MEP_Electrical">Cơ Điện - Thiết Bị Điện</option>
                <option value="Furniture">Nội Thất (Furniture)</option>
                <option value="Landscape">Cảnh Quan (Landscape)</option>
                <option value="DrawingSheet">Bản Vẽ Dàn Trang Sheet</option>
                <option value="ConstructionMethod">Biện Pháp Thi Công (Construction Method)</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-[#8A8A85] uppercase tracking-wider text-[10px] mb-1">Mức Độ Chi Tiết (LOD)</label>
              <select
                value={lod}
                onChange={(e) => setLod(e.target.value as LodLevel)}
                className="w-full bg-white border border-[#E0DED7] p-2.5 text-[#141414] outline-none"
              >
                <option value="LOD 200">LOD 200 (Khái niệm sơ bộ)</option>
                <option value="LOD 300">LOD 300 (Thiết kế cơ sở)</option>
                <option value="LOD 350">LOD 350 (Thiết kế kỹ thuật thi công)</option>
                <option value="LOD 400">LOD 400 (Chế tạo lắp dựng Shopdrawing)</option>
              </select>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block font-bold text-[#8A8A85] uppercase tracking-wider text-[10px] mb-1">Mô Tả Chi Tiết Kỹ Thuật</label>
            <textarea
              rows={3}
              placeholder="Mô tả chất liệu, hãng phụ kiện, vị trí Connector, lưu ý khi load vào dự án Revit..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-white border border-[#E0DED7] p-3 text-[#141414] placeholder-[#8A8A85] focus:outline-none focus:border-[#141414]"
            />
          </div>

          {/* Author info & Dimensions & Price */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block font-bold text-[#8A8A85] uppercase tracking-wider text-[10px] mb-1">Tác Giả / Tên KTS</label>
              <input
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                className="w-full bg-white border border-[#E0DED7] p-2.5 text-[#141414]"
              />
            </div>
            <div>
              <label className="block font-bold text-[#8A8A85] uppercase tracking-wider text-[10px] mb-1">Chức Danh / Đơn Vị</label>
              <input
                type="text"
                value={authorRole}
                onChange={(e) => setAuthorRole(e.target.value)}
                className="w-full bg-white border border-[#E0DED7] p-2.5 text-[#141414]"
              />
            </div>
            <div>
              <label className="block font-bold text-[#8A8A85] uppercase tracking-wider text-[10px] mb-1">Kích Thước Tổng (WxHxD)</label>
              <input
                type="text"
                value={dimensionsSummary}
                onChange={(e) => setDimensionsSummary(e.target.value)}
                className="w-full bg-white border border-[#E0DED7] p-2.5 text-[#141414]"
              />
            </div>
            <div>
              <label className="block font-bold text-[#8A8A85] uppercase tracking-wider text-[10px] mb-1">Giá Bán (VNĐ)</label>
              <input
                type="number"
                min="0"
                step="10000"
                placeholder="0 = Miễn Phí"
                value={price}
                onChange={(e) => setPrice(parseInt(e.target.value) || 0)}
                className="w-full bg-white border border-[#E0DED7] p-2.5 font-mono font-bold text-[#141414]"
              />
              <span className="text-[9px] text-[#8A8A85] block mt-0.5">
                {price > 0 ? `💎 Bản vẽ có phí (${price.toLocaleString('vi-VN')}đ)` : '🎁 Bản vẽ tải miễn phí'}
              </span>
            </div>
          </div>

          {/* Parametric List Editor */}
          <div className="border border-[#E0DED7] p-4 bg-white space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-serif italic font-medium text-sm text-[#141414]">Bảng Tham Số Khai Báo (Parameters)</span>
              <button
                type="button"
                onClick={handleAddParam}
                className="px-3 py-1.5 bg-[#141414] hover:bg-[#2b2b2b] text-white font-bold text-[10px] uppercase tracking-[0.15em] flex items-center space-x-1 transition"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Thêm Tham Số</span>
              </button>
            </div>

            <div className="space-y-2">
              {parameters.map((p, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    type="text"
                    placeholder="Tên tham số"
                    value={p.name}
                    onChange={(e) => {
                      const updated = [...parameters];
                      updated[idx].name = e.target.value;
                      setParameters(updated);
                    }}
                    className="flex-1 bg-[#F9F8F5] border border-[#E0DED7] px-2.5 py-1.5 text-[#141414]"
                  />
                  <input
                    type="text"
                    placeholder="Giá trị"
                    value={p.value}
                    onChange={(e) => {
                      const updated = [...parameters];
                      updated[idx].value = e.target.value;
                      setParameters(updated);
                    }}
                    className="w-24 bg-[#F9F8F5] border border-[#E0DED7] px-2.5 py-1.5 text-[#2B5797] font-mono font-bold"
                  />
                  <input
                    type="text"
                    placeholder="Đơn vị"
                    value={p.unit}
                    onChange={(e) => {
                      const updated = [...parameters];
                      updated[idx].unit = e.target.value;
                      setParameters(updated);
                    }}
                    className="w-16 bg-[#F9F8F5] border border-[#E0DED7] px-2.5 py-1.5 text-[#5A5A55]"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveParam(idx)}
                    className="p-1.5 text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Footer Submit */}
          <div className="flex items-center justify-end space-x-3 pt-4 border-t border-[#E0DED7]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 bg-white border border-[#E0DED7] text-[#141414] hover:bg-[#F4F4F2] font-semibold text-xs uppercase tracking-[0.15em] transition"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-[#141414] hover:bg-[#2b2b2b] text-white font-bold text-xs uppercase tracking-[0.2em] transition flex items-center space-x-2"
            >
              <FileCheck className="w-4 h-4" />
              <span>Đăng Tải Lên Thư Viện</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
