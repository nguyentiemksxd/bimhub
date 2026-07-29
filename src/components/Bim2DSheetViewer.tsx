import React, { useState } from 'react';
import { ZoomIn, ZoomOut, RotateCcw, Download, Layers, Ruler } from 'lucide-react';
import { RevitItem } from '../types';

interface Bim2DSheetViewerProps {
  item: RevitItem;
}

export const Bim2DSheetViewer: React.FC<Bim2DSheetViewerProps> = ({ item }) => {
  const [zoom, setZoom] = useState(1);
  const [viewMode, setViewMode] = useState<'plan' | 'elevation' | 'section'>('plan');
  const [showDimensions, setShowDimensions] = useState(true);
  const [showGrid, setShowGrid] = useState(true);

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 0.25, 2.5));
  const handleZoomOut = () => setZoom((prev) => Math.max(prev - 0.25, 0.5));
  const handleReset = () => setZoom(1);

  return (
    <div className="flex flex-col bg-white overflow-hidden border border-[#E0DED7] text-[#141414] font-sans">
      {/* 2D Toolbar */}
      <div className="flex flex-wrap items-center justify-between px-4 py-3 bg-[#F9F8F5] border-b border-[#E0DED7] text-xs gap-2">
        <div className="flex items-center space-x-2">
          <div className="flex bg-white p-0.5 border border-[#E0DED7]">
            <button
              onClick={() => setViewMode('plan')}
              className={`px-3 py-1.5 font-bold uppercase tracking-[0.15em] text-[10px] transition ${
                viewMode === 'plan' ? 'bg-[#141414] text-white' : 'text-[#5A5A55] hover:text-[#141414]'
              }`}
            >
              Mặt Bằng (Plan)
            </button>
            <button
              onClick={() => setViewMode('elevation')}
              className={`px-3 py-1.5 font-bold uppercase tracking-[0.15em] text-[10px] transition ${
                viewMode === 'elevation' ? 'bg-[#141414] text-white' : 'text-[#5A5A55] hover:text-[#141414]'
              }`}
            >
              Mặt Đứng (Elevation)
            </button>
            <button
              onClick={() => setViewMode('section')}
              className={`px-3 py-1.5 font-bold uppercase tracking-[0.15em] text-[10px] transition ${
                viewMode === 'section' ? 'bg-[#141414] text-white' : 'text-[#5A5A55] hover:text-[#141414]'
              }`}
            >
              Mặt Cắt (Section)
            </button>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {/* Toggle Dimensions */}
          <button
            onClick={() => setShowDimensions(!showDimensions)}
            className={`px-2.5 py-1.5 border font-semibold text-[10px] uppercase tracking-[0.15em] flex items-center space-x-1 transition ${
              showDimensions ? 'bg-[#141414] text-white border-[#141414]' : 'bg-white text-[#5A5A55] border-[#E0DED7]'
            }`}
          >
            <Ruler className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Thước Đo</span>
          </button>

          {/* Toggle Grid */}
          <button
            onClick={() => setShowGrid(!showGrid)}
            className={`px-2.5 py-1.5 border font-semibold text-[10px] uppercase tracking-[0.15em] flex items-center space-x-1 transition ${
              showGrid ? 'bg-[#141414] text-white border-[#141414]' : 'bg-white text-[#5A5A55] border-[#E0DED7]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Trục Grid</span>
          </button>

          {/* Zoom Controls */}
          <div className="flex items-center space-x-1 bg-white p-1 border border-[#E0DED7]">
            <button onClick={handleZoomOut} className="p-1 text-[#5A5A55] hover:text-[#141414]" title="Thu nhỏ">
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="text-[10px] font-mono font-bold px-1.5">{Math.round(zoom * 100)}%</span>
            <button onClick={handleZoomIn} className="p-1 text-[#5A5A55] hover:text-[#141414]" title="Phóng to">
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button onClick={handleReset} className="p-1 text-[#5A5A55] hover:text-[#141414]" title="Reset Zoom">
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* 2D Vector Blueprint Canvas */}
      <div className="relative w-full h-[400px] md:h-[480px] bg-[#F9F8F5] flex items-center justify-center overflow-auto p-6">
        <div
          style={{ transform: `scale(${zoom})`, transformOrigin: 'center' }}
          className="transition-transform duration-200 ease-out bg-white border-2 border-[#141414] shadow-xl p-8 relative w-[680px] h-[440px] flex flex-col justify-between text-[#141414]"
        >
          {/* Blueprint Background Grid Pattern */}
          {showGrid && (
            <div className="absolute inset-0 bg-[radial-gradient(#E0DED7_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
          )}

          {/* Title Block Frame Header (Bảng Tiêu Đề Bản Vẽ Revit) */}
          <div className="flex justify-between items-start text-[#141414] text-[10px] font-mono border-b-2 border-[#141414] pb-2 mb-2 relative z-10">
            <div>
              <div className="font-serif italic font-bold text-sm text-[#141414] uppercase">{item.title}</div>
              <div className="text-[#5A5A55]">Hạng mục: {item.categoryNameVi} • {item.fileType} • {item.lod}</div>
            </div>
            <div className="text-right font-bold">
              <div>REVIT SHEET: A-102</div>
              <div className="text-[#5A5A55]">SCALE: 1:50 @ A3</div>
            </div>
          </div>

          {/* SVG Vector Drawing Area */}
          <div className="flex-1 relative flex items-center justify-center my-2">
            <svg viewBox="0 0 500 300" className="w-full h-full max-h-[280px]">
              {/* Grid Lines */}
              {showGrid && (
                <g stroke="#E0DED7" strokeWidth="1" strokeDasharray="4 2">
                  {/* Grid A & B */}
                  <line x1="50" y1="20" x2="50" y2="280" />
                  <line x1="450" y1="20" x2="450" y2="280" />
                  {/* Grid 1 & 2 */}
                  <line x1="20" y1="60" x2="480" y2="60" />
                  <line x1="20" y1="240" x2="480" y2="240" />

                  {/* Grid Bubbles */}
                  <circle cx="50" cy="15" r="10" fill="#F9F8F5" stroke="#141414" />
                  <text x="50" y="18" fill="#141414" fontSize="10" textAnchor="middle" fontWeight="bold">A</text>

                  <circle cx="450" cy="15" r="10" fill="#F9F8F5" stroke="#141414" />
                  <text x="450" y="18" fill="#141414" fontSize="10" textAnchor="middle" fontWeight="bold">B</text>

                  <circle cx="15" cy="60" r="10" fill="#F9F8F5" stroke="#141414" />
                  <text x="15" y="63" fill="#141414" fontSize="10" textAnchor="middle" fontWeight="bold">1</text>

                  <circle cx="15" cy="240" r="10" fill="#F9F8F5" stroke="#141414" />
                  <text x="15" y="243" fill="#141414" fontSize="10" textAnchor="middle" fontWeight="bold">2</text>
                </g>
              )}

              {/* 2D Vector Drawing Representation depending on view mode */}
              {viewMode === 'plan' && (
                <g stroke="#141414" strokeWidth="2" fill="none">
                  {/* Wall Cut & Outer Boundary */}
                  <rect x="100" y="80" width="300" height="140" fill="#F9F8F5" stroke="#141414" strokeWidth="2.5" />

                  {/* Inner Cut-out details based on item */}
                  <path d="M 120 100 L 380 100 M 120 200 L 380 200" stroke="#141414" strokeWidth="1.5" strokeDasharray="3 3" />

                  {/* Swing Door arc or component symbol */}
                  <circle cx="150" cy="200" r="45" stroke="#2B5797" strokeWidth="1.5" strokeDasharray="4 2" fill="none" />
                  <line x1="150" y1="200" x2="195" y2="200" stroke="#2B5797" strokeWidth="2" />
                  <line x1="150" y1="200" x2="150" y2="155" stroke="#2B5797" strokeWidth="2" />

                  {/* Symbol Callout Tag */}
                  <rect x="230" y="130" width="80" height="30" fill="#white" stroke="#141414" strokeWidth="1" />
                  <text x="270" y="149" fill="#141414" fontSize="10" textAnchor="middle" fontWeight="bold">
                    {item.fileType} TAG
                  </text>
                </g>
              )}

              {viewMode === 'elevation' && (
                <g stroke="#141414" strokeWidth="2" fill="none">
                  {/* Ground Level Line */}
                  <line x1="40" y1="240" x2="460" y2="240" stroke="#141414" strokeWidth="2" />

                  {/* Object Elevation Shape */}
                  <rect x="140" y="90" width="220" height="150" fill="#F9F8F5" stroke="#141414" strokeWidth="2" />

                  {/* Level Markers */}
                  <g fill="#141414" fontSize="9" fontWeight="bold">
                    <line x1="360" y1="90" x2="420" y2="90" stroke="#141414" strokeWidth="1" strokeDasharray="2 2" />
                    <text x="425" y="93">+ 3.200 (Level 2)</text>

                    <line x1="360" y1="240" x2="420" y2="240" stroke="#141414" strokeWidth="1" strokeDasharray="2 2" />
                    <text x="425" y="243">± 0.000 (FFL)</text>
                  </g>
                </g>
              )}

              {viewMode === 'section' && (
                <g stroke="#141414" strokeWidth="2" fill="none">
                  {/* Hatching / Section Cut Fill */}
                  <rect x="120" y="70" width="260" height="170" fill="#F9F8F5" stroke="#141414" strokeWidth="2.5" />
                  <line x1="120" y1="70" x2="380" y2="240" stroke="#141414" strokeWidth="0.75" opacity="0.3" />
                  <line x1="380" y1="70" x2="120" y2="240" stroke="#141414" strokeWidth="0.75" opacity="0.3" />

                  {/* Callout Tag */}
                  <circle cx="250" cy="155" r="24" fill="white" stroke="#141414" strokeWidth="1.5" />
                  <text x="250" y="159" fill="#141414" fontSize="10" textAnchor="middle" fontWeight="bold">SECTION 1-1</text>
                </g>
              )}

              {/* Dimension Annotations (Ruler Lines) */}
              {showDimensions && (
                <g stroke="#2B5797" strokeWidth="1" fill="#2B5797" fontSize="9" fontWeight="bold">
                  {/* Horizontal Width Dimension Line */}
                  <line x1="100" y1="260" x2="400" y2="260" />
                  <line x1="100" y1="253" x2="100" y2="267" strokeWidth="1.5" />
                  <line x1="400" y1="253" x2="400" y2="267" strokeWidth="1.5" />
                  <text x="250" y="275" textAnchor="middle">{item.dimensionsSummary.split('x')[0] || '1600 mm'}</text>

                  {/* Vertical Height Dimension Line */}
                  <line x1="80" y1="80" x2="80" y2="220" />
                  <line x1="73" y1="80" x2="87" y2="80" strokeWidth="1.5" />
                  <line x1="73" y1="220" x2="87" y2="220" strokeWidth="1.5" />
                  <text x="68" y="155" textAnchor="middle" transform="rotate(-90 68 155)">{item.dimensionsSummary.split('x')[1] || '2400 mm'}</text>
                </g>
              )}
            </svg>
          </div>

          {/* Title Block Footer Stamp (Khung Tên Chuẩn Revit Sheet) */}
          <div className="border-t-2 border-[#141414] pt-2 grid grid-cols-4 gap-2 text-[9px] font-mono text-[#141414] bg-[#F9F8F5] p-2 border border-[#E0DED7]">
            <div>
              <div className="text-[#8A8A85]">DESIGNER:</div>
              <div className="font-bold text-[#141414]">{item.authorName}</div>
            </div>
            <div>
              <div className="text-[#8A8A85]">CHECKED BY:</div>
              <div className="font-bold text-[#141414]">BIM MANAGER</div>
            </div>
            <div>
              <div className="text-[#8A8A85]">REVIT VERSION:</div>
              <div className="font-bold text-[#2B5797]">Revit {item.revitVersions[item.revitVersions.length - 1]}</div>
            </div>
            <div className="text-right">
              <div className="text-[#8A8A85]">STATUS:</div>
              <div className="font-bold text-[#141414]">APPROVED FOR CONST</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
