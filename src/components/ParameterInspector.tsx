import React, { useState } from 'react';
import { Download, FileText, Check, Search, Filter, Cpu, Database, Table } from 'lucide-react';
import { RevitItem, FamilyTypeOption, BimParameter } from '../types';

interface ParameterInspectorProps {
  item: RevitItem;
}

export const ParameterInspector: React.FC<ParameterInspectorProps> = ({ item }) => {
  const [selectedTypeIndex, setSelectedTypeIndex] = useState(0);
  const [searchParam, setSearchParam] = useState('');
  const [selectedGroup, setSelectedGroup] = useState<string>('ALL');
  const [copiedTxt, setCopiedTxt] = useState(false);
  const [isGeneratingTxt, setIsGeneratingTxt] = useState(false);

  const activeFamilyType: FamilyTypeOption = item.familyTypes[selectedTypeIndex] || item.familyTypes[0];

  const parametersList: BimParameter[] = activeFamilyType ? activeFamilyType.parameters : [];

  // Filter parameters by search and group
  const filteredParams = parametersList.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchParam.toLowerCase()) ||
      p.value.toLowerCase().includes(searchParam.toLowerCase());
    const matchesGroup = selectedGroup === 'ALL' || p.group === selectedGroup;
    return matchesSearch && matchesGroup;
  });

  const uniqueGroups = Array.from(new Set(parametersList.map((p) => p.group)));

  // Generate Revit Shared Parameter .txt content
  const handleDownloadSharedParamsTxt = async () => {
    setIsGeneratingTxt(true);
    try {
      const res = await fetch('/api/gemini/generate-shared-params', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ category: item.categoryNameVi, familyName: item.title }),
      });
      const data = await res.json();
      const txtContent = data.txtContent || generateFallbackTxt(item);

      const blob = new Blob([txtContent], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `SharedParameters_${item.title.replace(/\s+/g, '_')}.txt`;
      link.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error(err);
      // Fallback local download
      const fallback = generateFallbackTxt(item);
      const blob = new Blob([fallback], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `SharedParameters_${item.title.replace(/\s+/g, '_')}.txt`;
      link.click();
      URL.revokeObjectURL(url);
    } finally {
      setIsGeneratingTxt(false);
    }
  };

  // Export to CSV Schedule
  const handleExportCsv = () => {
    let csv = 'Parameter Name,Value,Unit,Group,Type or Instance,Shared Parameter\n';
    parametersList.forEach((p) => {
      csv += `"${p.name}","${p.value}","${p.unit || ''}","${p.group}","${p.isInstance ? 'Instance' : 'Type'}","${p.isShared ? 'YES' : 'NO'}"\n`;
    });

    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Revit_Schedule_${activeFamilyType.typeName}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white border border-[#E0DED7] p-4 md:p-6 text-[#141414] space-y-5 font-sans">
      {/* Top Bar: Family Type Selector & Export Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#E0DED7]">
        <div>
          <label className="block text-xs font-bold text-[#8A8A85] uppercase tracking-[0.15em] mb-1">
            Loại Family Type ({item.familyTypes.length} loại)
          </label>
          <select
            value={selectedTypeIndex}
            onChange={(e) => setSelectedTypeIndex(Number(e.target.value))}
            className="bg-[#F9F8F5] border border-[#E0DED7] text-[#141414] font-mono font-bold text-xs p-2.5 w-full md:w-80 focus:outline-none focus:border-[#141414] cursor-pointer"
          >
            {item.familyTypes.map((ft, idx) => (
              <option key={ft.typeName} value={idx}>
                {ft.typeName}
              </option>
            ))}
          </select>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleDownloadSharedParamsTxt}
            disabled={isGeneratingTxt}
            className="flex items-center space-x-1.5 px-3.5 py-2 bg-[#141414] hover:bg-[#2b2b2b] text-white font-bold text-[10px] uppercase tracking-[0.15em] transition disabled:opacity-50"
            title="Tải File Revit Shared Parameter (.txt)"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>{isGeneratingTxt ? 'Đang tạo...' : 'Tải Shared Params (.txt)'}</span>
          </button>

          <button
            onClick={handleExportCsv}
            className="flex items-center space-x-1.5 px-3.5 py-2 bg-white hover:bg-[#F4F4F2] text-[#141414] border border-[#E0DED7] font-bold text-[10px] uppercase tracking-[0.15em] transition"
            title="Xuất Bảng Thống Kê Revit Schedule dạng CSV"
          >
            <Table className="w-3.5 h-3.5 text-[#2B5797]" />
            <span>Xuất Schedule (.CSV)</span>
          </button>
        </div>
      </div>

      {/* BIM Identifiers Summary (OmniClass / Uniclass / LOD) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 bg-[#F9F8F5] p-3 border border-[#E0DED7] text-xs font-mono">
        <div>
          <span className="text-[#8A8A85] text-[10px] uppercase tracking-wider block">LOD Level:</span>
          <span className="text-[#141414] font-bold">{item.lod}</span>
        </div>
        <div>
          <span className="text-[#8A8A85] text-[10px] uppercase tracking-wider block">OmniClass Code:</span>
          <span className="text-[#2B5797] font-bold">{item.omniClassCode || 'N/A'}</span>
        </div>
        <div>
          <span className="text-[#8A8A85] text-[10px] uppercase tracking-wider block">Uniclass Code:</span>
          <span className="text-[#141414] font-bold">{item.uniclassCode || 'Pr_30_59'}</span>
        </div>
        <div>
          <span className="text-[#8A8A85] text-[10px] uppercase tracking-wider block">Dung Lượng:</span>
          <span className="text-[#141414] font-bold">{item.fileSize}</span>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-[#8A8A85]" />
          <input
            type="text"
            placeholder="Tìm tên hoặc giá trị tham số..."
            value={searchParam}
            onChange={(e) => setSearchParam(e.target.value)}
            className="w-full bg-[#F9F8F5] border border-[#E0DED7] pl-9 pr-3 py-1.5 text-xs text-[#141414] placeholder-[#8A8A85] focus:outline-none focus:border-[#141414]"
          />
        </div>

        {/* Group Filter */}
        <div className="flex items-center space-x-2">
          <Filter className="w-3.5 h-3.5 text-[#8A8A85]" />
          <select
            value={selectedGroup}
            onChange={(e) => setSelectedGroup(e.target.value)}
            className="bg-[#F9F8F5] border border-[#E0DED7] text-[#141414] text-xs px-2.5 py-1.5 outline-none cursor-pointer"
          >
            <option value="ALL">Tất cả Nhóm ({uniqueGroups.length})</option>
            {uniqueGroups.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Parameters Table */}
      <div className="overflow-x-auto border border-[#E0DED7]">
        <table className="w-full text-left text-xs text-[#141414]">
          <thead className="bg-[#F9F8F5] text-[#141414] font-bold uppercase tracking-[0.15em] text-[10px] border-b border-[#E0DED7]">
            <tr>
              <th className="px-4 py-3">Tên Tham Số (Parameter)</th>
              <th className="px-4 py-3">Giá Trị (Value)</th>
              <th className="px-4 py-3">Đơn Vị</th>
              <th className="px-4 py-3">Nhóm (Group)</th>
              <th className="px-4 py-3">Phân Loại</th>
              <th className="px-4 py-3 text-right">Shared Param</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E0DED7] font-mono">
            {filteredParams.length > 0 ? (
              filteredParams.map((param) => (
                <tr key={param.id} className="hover:bg-[#F9F8F5] transition">
                  <td className="px-4 py-2.5 font-bold text-[#141414]">
                    <span>{param.name}</span>
                  </td>
                  <td className="px-4 py-2.5 text-[#2B5797] font-bold">{param.value}</td>
                  <td className="px-4 py-2.5 text-[#8A8A85]">{param.unit || '-'}</td>
                  <td className="px-4 py-2.5">
                    <span className="px-2 py-0.5 bg-[#F9F8F5] text-[#141414] border border-[#E0DED7] text-[10px] uppercase font-bold">
                      {param.group}
                    </span>
                  </td>
                  <td className="px-4 py-2.5">
                    {param.isInstance ? (
                      <span className="text-[#141414] font-sans font-bold uppercase text-[9px] tracking-wider border border-[#E0DED7] px-1.5 py-0.5 bg-[#F9F8F5]">
                        Instance
                      </span>
                    ) : (
                      <span className="text-[#2B5797] font-sans font-bold uppercase text-[9px] tracking-wider border border-[#E0DED7] px-1.5 py-0.5 bg-white">
                        Type
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-2.5 text-right">
                    {param.isShared ? (
                      <span className="inline-flex items-center space-x-1 text-[#2B5797] text-[10px] font-bold uppercase tracking-wider">
                        <Check className="w-3 h-3" />
                        <span>Shared</span>
                      </span>
                    ) : (
                      <span className="text-[#8A8A85] text-[10px] uppercase">Family Param</span>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="text-center py-8 text-[#8A8A85] font-sans">
                  Không tìm thấy tham số nào khớp với tìm kiếm.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// Fallback helper to construct standard Revit Shared Parameter txt
function generateFallbackTxt(item: RevitItem): string {
  return `# This is a Revit shared parameter file created by BIMHub.
# Do not edit manually unless you understand the structure.
*META	VERSION	SETID
META	2.0	1
*GROUP	ID	NAME
GROUP	1	${item.category} Dimensions
GROUP	2	${item.category} Materials & Finishes
GROUP	3	Identity Data & IFC
*PARAM	GUID	NAME	DATATYPE	DATACATEGORY	GROUP	VISIBLE	DESCRIPTION	USERMODIFIABLE
PARAM	d90a8831-2856-4b3e-8fae-212d22b82101	BIMHub_Width	LENGTH		1	1	Width of ${item.title}	1
PARAM	e12b7742-1234-5c6d-9abc-334d55c91202	BIMHub_Height	LENGTH		1	1	Height of ${item.title}	1
PARAM	f34c6653-9876-1b2a-3def-445e66f02303	BIMHub_FireRating	TEXT		3	1	Fire Rating in Minutes	1
PARAM	a55d7764-4321-2c3b-4efa-556f77a13404	BIMHub_Manufacturer	TEXT		3	1	Manufacturer Name	1
`;
}
