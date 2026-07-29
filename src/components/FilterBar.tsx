import React from 'react';
import { Filter, Layers, Check, SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import { FilterState, RevitFileType, BimCategory, LodLevel } from '../types';

interface FilterBarProps {
  filters: FilterState;
  onFilterChange: (newFilters: FilterState) => void;
  totalResultsCount: number;
}

export const FilterBar: React.FC<FilterBarProps> = ({ filters, onFilterChange, totalResultsCount }) => {
  const categories: Array<{ id: string; label: string; icon: string }> = [
    { id: 'ALL', label: 'Tất Cả Thư Viện', icon: '🏢' },
    { id: 'Architecture', label: 'Kiến Trúc', icon: '🏛️' },
    { id: 'Structure', label: 'Kết Cấu BTCT', icon: '🏗️' },
    { id: 'MEP_Plumbing', label: 'MEP - Cấp Nước PCCC', icon: '🚰' },
    { id: 'MEP_HVAC', label: 'MEP - Điều Hòa HVAC', icon: '❄️' },
    { id: 'MEP_Electrical', label: 'MEP - Tủ Điện & Đèn', icon: '⚡' },
    { id: 'Furniture', label: 'Nội Thất', icon: '🛋️' },
    { id: 'DrawingSheet', label: 'Bản Vẽ Dàn Trang', icon: '📐' },
    { id: 'ConstructionMethod', label: 'Biện Pháp Thi Công', icon: '🚧' },
  ];

  const fileTypes: Array<{ id: string; label: string }> = [
    { id: 'ALL', label: 'Tất cả' },
    { id: 'RFA', label: '.RFA' },
    { id: 'RVT', label: '.RVT' },
    { id: 'DWG', label: '.DWG' },
    { id: 'IFC', label: '.IFC' },
    { id: 'PDF', label: '.PDF' },
  ];

  const revitVersions = ['ALL', '2021', '2022', '2023', '2024', '2025'];
  const lodLevels = ['ALL', 'LOD 200', 'LOD 300', 'LOD 350', 'LOD 400'];

  return (
    <div className="bg-white border-b border-[#E0DED7] text-[#141414] py-3.5 px-4 sm:px-6 lg:px-8 space-y-3 font-sans">
      {/* Category Tabs Scroll Bar */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-1 no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onFilterChange({ ...filters, selectedCategory: cat.id })}
            className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] whitespace-nowrap transition flex items-center space-x-1.5 border ${
              filters.selectedCategory === cat.id
                ? 'bg-[#141414] text-white border-[#141414]'
                : 'bg-[#F9F8F5] text-[#5A5A55] hover:text-[#141414] hover:bg-white border-[#E0DED7]'
            }`}
          >
            <span>{cat.icon}</span>
            <span>{cat.label}</span>
          </button>
        ))}
      </div>

      {/* Detailed Filters & Options Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E0DED7] text-xs">
        {/* Left Filter Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* File Extension Filter Pills */}
          <div className="flex bg-[#F9F8F5] p-0.5 border border-[#E0DED7]">
            {fileTypes.map((ft) => (
              <button
                key={ft.id}
                onClick={() => onFilterChange({ ...filters, selectedFileType: ft.id })}
                className={`px-3 py-1 font-mono text-[11px] font-bold tracking-wider transition ${
                  filters.selectedFileType === ft.id
                    ? 'bg-[#141414] text-white'
                    : 'text-[#8A8A85] hover:text-[#141414]'
                }`}
              >
                {ft.label}
              </button>
            ))}
          </div>

          {/* Revit Version Selector */}
          <div className="flex items-center space-x-1.5 bg-[#F9F8F5] border border-[#E0DED7] px-3 py-1">
            <span className="text-[#8A8A85] uppercase tracking-wider text-[10px] font-bold">Revit:</span>
            <select
              value={filters.selectedVersion}
              onChange={(e) => onFilterChange({ ...filters, selectedVersion: e.target.value })}
              className="bg-transparent text-[#141414] font-mono font-bold text-[11px] focus:outline-none cursor-pointer"
            >
              <option value="ALL">Tất cả (2020-2025)</option>
              {revitVersions.filter((v) => v !== 'ALL').map((v) => (
                <option key={v} value={v}>
                  Revit {v}
                </option>
              ))}
            </select>
          </div>

          {/* LOD Level Selector */}
          <div className="flex items-center space-x-1.5 bg-[#F9F8F5] border border-[#E0DED7] px-3 py-1">
            <span className="text-[#8A8A85] uppercase tracking-wider text-[10px] font-bold">LOD:</span>
            <select
              value={filters.selectedLod}
              onChange={(e) => onFilterChange({ ...filters, selectedLod: e.target.value })}
              className="bg-transparent text-[#2B5797] font-mono font-bold text-[11px] focus:outline-none cursor-pointer"
            >
              <option value="ALL">Tất cả LOD</option>
              {lodLevels.filter((l) => l !== 'ALL').map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>
          </div>

          {/* Manufacturer / Brand Filter (Point 9: Daikin, Panasonic, Mitsubishi, Schneider, ABB, Ebara, Wilo, Grundfos) */}
          <div className="flex items-center space-x-1.5 bg-[#F9F8F5] border border-[#E0DED7] px-3 py-1">
            <span className="text-[#8A8A85] uppercase tracking-wider text-[10px] font-bold">Hãng:</span>
            <select
              value={filters.selectedBrand || 'ALL'}
              onChange={(e) => onFilterChange({ ...filters, selectedBrand: e.target.value })}
              className="bg-transparent text-[#141414] font-bold text-[11px] focus:outline-none cursor-pointer"
            >
              <option value="ALL">Tất cả hãng</option>
              <option value="Daikin">Daikin (VRV/FCU)</option>
              <option value="Panasonic">Panasonic (Quạt/Điều Hòa)</option>
              <option value="Mitsubishi">Mitsubishi (Thang máy/AC)</option>
              <option value="Schneider">Schneider (Tủ Điện/Aptomat)</option>
              <option value="ABB">ABB (Biến tần/Tủ điện)</option>
              <option value="Ebara">Ebara (Bơm PCCC)</option>
              <option value="Wilo">Wilo (Bơm nước)</option>
              <option value="Grundfos">Grundfos (Bơm áp)</option>
              <option value="Toto">Toto (Thiết bị VS)</option>
              <option value="Hafele">Hafele (Phụ kiện cửa)</option>
            </select>
          </div>

          {/* Tier / Package Filter (Point 11: Free, Pro, VIP, Bundle) */}
          <div className="flex items-center space-x-1.5 bg-[#F9F8F5] border border-[#E0DED7] p-0.5">
            <span className="text-[#8A8A85] uppercase tracking-wider text-[10px] font-bold px-2">GÓI:</span>
            {[
              { id: 'ALL', label: 'Tất cả' },
              { id: 'FREE', label: 'FREE' },
              { id: 'PRO', label: 'PRO' },
              { id: 'VIP', label: 'VIP' },
              { id: 'BUNDLE', label: 'BUNDLE' },
            ].map((p) => (
              <button
                key={p.id}
                onClick={() => onFilterChange({ ...filters, selectedTier: p.id })}
                className={`px-2 py-1 text-[10px] font-mono font-bold uppercase transition ${
                  (filters.selectedTier || 'ALL') === p.id
                    ? 'bg-[#2B5797] text-white'
                    : 'text-[#5A5A55] hover:text-[#141414]'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Right Sort & Results Count */}
        <div className="flex items-center space-x-4 ml-auto">
          <span className="text-[#8A8A85] text-[11px] uppercase tracking-widest font-medium">
            <strong className="text-[#141414] font-mono font-bold">{totalResultsCount}</strong> thư viện
          </span>

          <div className="flex items-center space-x-1.5 bg-[#F9F8F5] border border-[#E0DED7] px-3 py-1">
            <ArrowUpDown className="w-3 h-3 text-[#8A8A85]" />
            <select
              value={filters.sortBy}
              onChange={(e) => onFilterChange({ ...filters, sortBy: e.target.value as any })}
              className="bg-transparent text-[#141414] text-[11px] font-semibold focus:outline-none cursor-pointer"
            >
              <option value="popular">Phổ biến nhất</option>
              <option value="latest">Mới đăng nhất</option>
              <option value="rating">Đánh giá cao nhất</option>
              <option value="downloads">Tải nhiều nhất</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};
