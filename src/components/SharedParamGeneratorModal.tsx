import React, { useState } from 'react';
import { X, FileText, Download, Sparkles, Check, Plus, Trash2 } from 'lucide-react';

interface SharedParamGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SharedParamGeneratorModal: React.FC<SharedParamGeneratorModalProps> = ({ isOpen, onClose }) => {
  const [categoryName, setCategoryName] = useState('Hệ Thống PCCC & Cửa Chống Cháy');
  const [groups, setGroups] = useState(['Dimensions', 'Materials & Finishes', 'Identity Data']);
  const [paramRows, setParamRows] = useState([
    { name: 'BIMHub_Width', type: 'LENGTH', group: 'Dimensions', desc: 'Chiều rộng tổng' },
    { name: 'BIMHub_Height', type: 'LENGTH', group: 'Dimensions', desc: 'Chiều cao tổng' },
    { name: 'BIMHub_FireRating', type: 'TEXT', group: 'Identity Data', desc: 'Thời gian chống cháy (phút)' },
    { name: 'BIMHub_Manufacturer', type: 'TEXT', group: 'Identity Data', desc: 'Tên hãng sản xuất' },
  ]);

  const [isGenerating, setIsGenerating] = useState(false);

  if (!isOpen) return null;

  const handleAddRow = () => {
    setParamRows([
      ...paramRows,
      { name: 'BIMHub_CustomParam', type: 'TEXT', group: groups[0] || 'Dimensions', desc: 'Mô tả tham số' },
    ]);
  };

  const handleRemoveRow = (idx: number) => {
    setParamRows(paramRows.filter((_, i) => i !== idx));
  };

  const handleGenerateAndDownload = async () => {
    setIsGenerating(true);
    try {
      const res = await fetch('/api/gemini/generate-shared-params', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ category: categoryName, familyName: 'CustomSharedParams' }),
      });
      const data = await res.json();
      const content = data.txtContent || constructLocalTxt();

      const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `SharedParameters_${categoryName.replace(/\s+/g, '_')}.txt`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      const content = constructLocalTxt();
      const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `SharedParameters_${categoryName.replace(/\s+/g, '_')}.txt`;
      a.click();
      URL.revokeObjectURL(url);
    } finally {
      setIsGenerating(false);
    }
  };

  const constructLocalTxt = (): string => {
    let txt = `# This is a Revit shared parameter file created by BIMHub.\n`;
    txt += `# Do not edit manually unless you understand the structure.\n`;
    txt += `*META\tVERSION\tSETID\nMETA\t2.0\t1\n`;
    txt += `*GROUP\tID\tNAME\n`;
    groups.forEach((g, idx) => {
      txt += `GROUP\t${idx + 1}\t${g}\n`;
    });
    txt += `*PARAM\tGUID\tNAME\tDATATYPE\tDATACATEGORY\tGROUP\tVISIBLE\tDESCRIPTION\tUSERMODIFIABLE\n`;

    paramRows.forEach((p, idx) => {
      const guid = `a${idx}0b1122-3344-5566-7788-99aabbccdd${idx}`;
      const groupIdx = groups.indexOf(p.group) + 1 || 1;
      txt += `PARAM\t${guid}\t${p.name}\t${p.type}\t\t${groupIdx}\t1\t${p.desc}\t1\n`;
    });

    return txt;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in font-sans">
      <div className="bg-white border border-[#E0DED7] w-full max-w-2xl flex flex-col shadow-2xl overflow-hidden text-[#141414]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#F9F8F5] border-b border-[#E0DED7]">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-[#141414] text-white flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif italic font-medium text-lg text-[#141414]">Tạo File Revit Shared Parameter (.TXT)</h3>
              <p className="text-xs text-[#5A5A55]">Xuất file *GROUP / *PARAM chuẩn định dạng Revit để dùng cho toàn bộ dự án</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 text-[#8A8A85] hover:text-[#141414] hover:bg-[#E0DED7]/40 transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4 text-xs bg-[#F9F8F5]">
          <div>
            <label className="block font-bold text-[#8A8A85] uppercase tracking-wider text-[10px] mb-1">Tên Hạng Mục / Dự Án</label>
            <input
              type="text"
              value={categoryName}
              onChange={(e) => setCategoryName(e.target.value)}
              className="w-full bg-white border border-[#E0DED7] p-2.5 text-[#141414] focus:outline-none focus:border-[#141414]"
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            <span className="font-serif italic font-medium text-sm text-[#141414]">Danh Sách Tham Số Shared Parameter</span>
            <button
              onClick={handleAddRow}
              className="px-3 py-1.5 bg-[#141414] hover:bg-[#2b2b2b] text-white font-bold text-[10px] uppercase tracking-[0.15em] flex items-center space-x-1 transition"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Thêm Hàng</span>
            </button>
          </div>

          <div className="max-h-60 overflow-y-auto space-y-2 border border-[#E0DED7] p-3 bg-white">
            {paramRows.map((r, idx) => (
              <div key={idx} className="flex items-center gap-2 font-mono">
                <input
                  type="text"
                  value={r.name}
                  onChange={(e) => {
                    const updated = [...paramRows];
                    updated[idx].name = e.target.value;
                    setParamRows(updated);
                  }}
                  className="flex-1 bg-[#F9F8F5] border border-[#E0DED7] px-2.5 py-1.5 text-[#2B5797] font-bold"
                />
                <select
                  value={r.type}
                  onChange={(e) => {
                    const updated = [...paramRows];
                    updated[idx].type = e.target.value;
                    setParamRows(updated);
                  }}
                  className="w-28 bg-[#F9F8F5] border border-[#E0DED7] px-2 py-1.5 text-[#141414] text-[11px]"
                >
                  <option value="LENGTH">LENGTH</option>
                  <option value="TEXT">TEXT</option>
                  <option value="NUMBER">NUMBER</option>
                  <option value="AREA">AREA</option>
                  <option value="VOLUME">VOLUME</option>
                  <option value="MATERIAL">MATERIAL</option>
                </select>
                <button
                  onClick={() => handleRemoveRow(idx)}
                  className="p-1.5 text-rose-600 hover:bg-rose-50"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-white border-t border-[#E0DED7] flex justify-end space-x-3">
          <button
            onClick={onClose}
            className="px-4 py-2.5 bg-white border border-[#E0DED7] text-[#141414] hover:bg-[#F4F4F2] font-semibold text-xs uppercase tracking-[0.15em] transition"
          >
            Hủy
          </button>
          <button
            onClick={handleGenerateAndDownload}
            disabled={isGenerating}
            className="px-6 py-2.5 bg-[#141414] hover:bg-[#2b2b2b] text-white font-bold text-xs uppercase tracking-[0.2em] transition flex items-center space-x-2 disabled:opacity-50"
          >
            <Download className="w-4 h-4" />
            <span>{isGenerating ? 'Đang xuất...' : 'Tải Shared Params (.txt)'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
