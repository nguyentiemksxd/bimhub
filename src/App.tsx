import React, { useState, useMemo } from 'react';
import { Navbar } from './components/Navbar';
import { FilterBar } from './components/FilterBar';
import { RevitCard } from './components/RevitCard';
import { BimViewerModal } from './components/BimViewerModal';
import { UploadModal } from './components/UploadModal';
import { AiAssistantModal } from './components/AiAssistantModal';
import { CollectionsDrawer } from './components/CollectionsDrawer';
import { SharedParamGeneratorModal } from './components/SharedParamGeneratorModal';
import { WalletModal } from './components/WalletModal';
import { UserAuthModal, ADMIN_EMAIL } from './components/UserAuthModal';
import { FeaturedShowcase } from './components/FeaturedShowcase';
import { RevitPluginBanner } from './components/RevitPluginBanner';
import { Footer } from './components/Footer';
import { UserDashboardModal } from './components/UserDashboardModal';
import { INITIAL_REVIT_ITEMS } from './data/mockRevitData';
import { RevitItem, FilterState, User } from './types';
import { Box, Sparkles, FileText, UploadCloud, ShieldCheck, Download, Bot, Layers, Search, CheckCircle, Check, Wallet, Lock, SlidersHorizontal, User as UserIcon } from 'lucide-react';

export default function App() {
  const [revitItems, setRevitItems] = useState<RevitItem[]>(INITIAL_REVIT_ITEMS);
  const [searchQuery, setSearchQuery] = useState('');
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(['revit-001', 'revit-004', 'revit-013']);
  const [purchasedItemIds, setPurchasedItemIds] = useState<string[]>(['revit-002']);
  const [walletBalance, setWalletBalance] = useState<number>(200000);
  const [purchaseNotification, setPurchaseNotification] = useState<string | null>(null);

  // User State & Roles
  const [currentUser, setCurrentUser] = useState<User>({
    email: 'ttthu1111@gmail.com',
    name: 'Nguyễn Tiềm KSXD',
    role: 'ADMIN',
    joinedDate: '2024-01-01',
  });
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);
  const [isAdvancedSearchOpen, setIsAdvancedSearchOpen] = useState(false);

  // Modals state
  const [selectedViewerItem, setSelectedViewerItem] = useState<RevitItem | null>(null);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [isAiAssistantOpen, setIsAiAssistantOpen] = useState(false);
  const [aiContextItem, setAiContextItem] = useState<RevitItem | undefined>(undefined);
  const [isBookmarksOpen, setIsBookmarksOpen] = useState(false);
  const [isSharedParamGenOpen, setIsSharedParamGenOpen] = useState(false);
  const [isWalletOpen, setIsWalletOpen] = useState(false);
  const [requiredWalletAmount, setRequiredWalletAmount] = useState<number | undefined>(undefined);

  // User Authentication Handlers
  const handleLogin = (email: string, name?: string) => {
    const cleanEmail = email.trim().toLowerCase();
    const isAdmin = cleanEmail === ADMIN_EMAIL.toLowerCase();

    const loggedUser: User = {
      email: cleanEmail,
      name: name || (isAdmin ? 'Nguyễn Tiềm KSXD' : 'Thành Viên BIMHub'),
      role: isAdmin ? 'ADMIN' : 'MEMBER',
      joinedDate: new Date().toISOString().split('T')[0],
    };

    setCurrentUser(loggedUser);
    if (isAdmin) {
      setPurchaseNotification(`Đã đăng nhập thành công Admin: ${cleanEmail}. Toàn quyền Quản trị & Đăng tải File!`);
    } else {
      setPurchaseNotification(`Đã đăng nhập thành công Thành viên: ${cleanEmail}. Quyền hạn: Mua & Tải tất cả bản vẽ!`);
    }
    setTimeout(() => setPurchaseNotification(null), 5000);
  };

  const handleLogout = () => {
    // Default fallback to member
    setCurrentUser({
      email: 'khachhang@gmail.com',
      name: 'Khách Hàng Thành Viên',
      role: 'MEMBER',
      joinedDate: new Date().toISOString().split('T')[0],
    });
    setPurchaseNotification('Đã đăng xuất tài khoản. Hiện bạn đang ở quyền Thành viên (Mua & Tải file).');
    setTimeout(() => setPurchaseNotification(null), 4000);
  };

  const handleTriggerUpload = () => {
    if (currentUser.role === 'ADMIN') {
      setIsUploadOpen(true);
    } else {
      setPurchaseNotification(`Tài khoản (${currentUser.email}) có quyền Mua & Tải File. Quyền Đăng Tải chỉ dành riêng cho Admin (${ADMIN_EMAIL}).`);
      setIsAuthOpen(true);
      setTimeout(() => setPurchaseNotification(null), 6000);
    }
  };

  // Filters State
  const [filters, setFilters] = useState<FilterState>({
    searchQuery: '',
    selectedCategory: 'ALL',
    selectedFileType: 'ALL',
    selectedVersion: 'ALL',
    selectedLod: 'ALL',
    sortBy: 'popular',
    licenseFilter: 'ALL',
  });

  // Filter & Sort Logic
  const filteredItems = useMemo(() => {
    return revitItems
      .filter((item) => {
        // Search query
        const query = searchQuery.toLowerCase().trim();
        const matchesSearch =
          !query ||
          item.title.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query) ||
          item.tags.some((t) => t.toLowerCase().includes(query)) ||
          item.authorName.toLowerCase().includes(query) ||
          item.categoryNameVi.toLowerCase().includes(query);

        // Category
        const matchesCategory =
          filters.selectedCategory === 'ALL' || item.category === filters.selectedCategory;

        // File Type (.RFA, .RVT, etc.)
        const matchesFileType =
          filters.selectedFileType === 'ALL' || item.fileType === filters.selectedFileType;

        // Revit Version
        const matchesVersion =
          filters.selectedVersion === 'ALL' || item.revitVersions.includes(filters.selectedVersion);

        // LOD
        const matchesLod = filters.selectedLod === 'ALL' || item.lod === filters.selectedLod;

        // Fee / License Filter (Free vs Paid)
        const matchesFee =
          filters.licenseFilter === 'ALL' ||
          (filters.licenseFilter === 'Free' && (!item.price || item.price === 0)) ||
          (filters.licenseFilter === 'Paid' && item.price && item.price > 0);

        // Brand Filter
        const matchesBrand =
          !filters.selectedBrand ||
          filters.selectedBrand === 'ALL' ||
          (item.brand && item.brand.toLowerCase() === filters.selectedBrand.toLowerCase()) ||
          item.title.toLowerCase().includes((filters.selectedBrand || '').toLowerCase());

        // Tier Filter
        const matchesTier =
          !filters.selectedTier ||
          filters.selectedTier === 'ALL' ||
          (filters.selectedTier === 'FREE' && (!item.price || item.price === 0)) ||
          (filters.selectedTier === 'PRO' && item.price && item.price > 0 && item.price < 100000) ||
          (filters.selectedTier === 'VIP' && item.price && item.price >= 100000) ||
          (filters.selectedTier === 'BUNDLE' && item.isFeatured);

        return matchesSearch && matchesCategory && matchesFileType && matchesVersion && matchesLod && matchesFee && matchesBrand && matchesTier;
      })
      .sort((a, b) => {
        if (filters.sortBy === 'popular') return b.viewCount - a.viewCount;
        if (filters.sortBy === 'downloads') return b.downloadCount - a.downloadCount;
        if (filters.sortBy === 'rating') return b.rating - a.rating;
        if (filters.sortBy === 'latest') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        return 0;
      });
  }, [revitItems, searchQuery, filters]);

  // Wallet & Purchase Handlers
  const handleDepositSuccess = (amount: number) => {
    setWalletBalance((prev) => prev + amount);
    setPurchaseNotification(`Đã nạp thành công +${amount.toLocaleString('vi-VN')}đ vào ví tài khoản!`);
    setTimeout(() => setPurchaseNotification(null), 4000);
  };

  const handleBuyItem = (item: RevitItem) => {
    if (!item.price || item.price === 0) return;

    if (purchasedItemIds.includes(item.id)) {
      // Already purchased
      return;
    }

    if (walletBalance >= item.price) {
      setWalletBalance((prev) => prev - item.price!);
      setPurchasedItemIds((prev) => [...prev, item.id]);
      setPurchaseNotification(`Thanh toán thành công bản vẽ "${item.title}" (-${item.price.toLocaleString('vi-VN')}đ). Hệ thống tự động mở khóa quyền tải!`);
      setTimeout(() => setPurchaseNotification(null), 4000);
    } else {
      // Open wallet modal requesting top-up
      setRequiredWalletAmount(item.price);
      setIsWalletOpen(true);
    }
  };

  // Bookmarks Helper
  const handleToggleBookmark = (id: string) => {
    setBookmarkedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const bookmarkedItemsList = useMemo(() => {
    return revitItems.filter((item) => bookmarkedIds.includes(item.id));
  }, [revitItems, bookmarkedIds]);

  const handleUploadSuccess = (newItem: RevitItem) => {
    setRevitItems((prev) => [newItem, ...prev]);
  };

  const handleOpenAiForSpecificItem = (item: RevitItem) => {
    setAiContextItem(item);
    setIsAiAssistantOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F9F8F5] text-[#141414] flex flex-col font-sans selection:bg-[#141414] selection:text-white">
      {/* Top Navigation */}
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenUpload={handleTriggerUpload}
        onOpenAiAssistant={() => {
          setAiContextItem(undefined);
          setIsAiAssistantOpen(true);
        }}
        onOpenBookmarks={() => setIsBookmarksOpen(true)}
        onOpenWallet={() => {
          setRequiredWalletAmount(undefined);
          setIsWalletOpen(true);
        }}
        onOpenDashboard={() => setIsDashboardOpen(true)}
        walletBalance={walletBalance}
        bookmarkCount={bookmarkedIds.length}
        totalItemsCount={revitItems.length}
        currentUser={currentUser}
        onOpenAuth={() => setIsAuthOpen(true)}
      />

      {/* Purchase / Deposit Toast Notification Banner */}
      {purchaseNotification && (
        <div className="bg-[#141414] text-white px-4 py-3 text-xs font-semibold flex items-center justify-between animate-fade-in z-30 sticky top-20 shadow-md">
          <div className="max-w-7xl mx-auto w-full flex items-center space-x-2">
            <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{purchaseNotification}</span>
          </div>
          <button onClick={() => setPurchaseNotification(null)} className="text-[#8A8A85] hover:text-white">
            ✕
          </button>
        </div>
      )}

      {/* Hero Editorial Banner Section */}
      <section className="border-b border-[#E0DED7] pt-8 pb-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Main Editorial Title Header */}
          <header className="flex flex-col md:flex-row justify-between md:items-baseline mb-6 pb-6 border-b border-[#E0DED7] gap-4">
            <div>
              <div className="text-[11px] uppercase tracking-[0.25em] font-bold text-[#2B5797] mb-2 flex items-center space-x-2">
                <span className="px-2 py-0.5 bg-[#2B5797] text-white font-mono text-[10px] shadow-sm">3 PHƯƠNG</span>
                <span>THƯ VIỆN CƠ SỞ DỮ LIỆU REVIT FAMILY HÀNG ĐẦU</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight tracking-tight text-[#141414] font-sans">
                Thư Viện Revit Family & Bản Vẽ BIM Chuyên Nghiệp
              </h1>
            </div>
            <div className="flex space-x-6 items-center shrink-0">
              <div className="text-left md:text-right">
                <div className="text-[10px] uppercase tracking-[0.2em] text-[#8A8A85] font-semibold">
                  Kho Thư Viện 3 PHƯƠNG
                </div>
                <div className="text-sm font-bold text-[#141414] font-mono">
                  {revitItems.length} File Revit & DWG Chi Tiết
                </div>
              </div>
              <button
                onClick={() => setIsSharedParamGenOpen(true)}
                className="px-4 py-2.5 bg-[#2B5797] text-white text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-[#1f4070] transition flex items-center space-x-2 shadow-sm"
              >
                <FileText className="w-3.5 h-3.5 text-amber-300" />
                <span>Shared Parameters</span>
              </button>
            </div>
          </header>

          {/* Stats Bar (Point 2 - 15.820 Family, 186.000 Download, 420 Tác giả) */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 bg-[#F9F8F5] border border-[#E0DED7] p-4 text-center divide-x divide-[#E0DED7]">
            <div className="p-2">
              <div className="font-mono text-2xl md:text-3xl font-extrabold text-[#2B5797]">15.820+</div>
              <div className="text-[10px] uppercase tracking-wider text-[#5A5A55] font-bold mt-0.5">Family & Bản Vẽ Revit</div>
            </div>
            <div className="p-2">
              <div className="font-mono text-2xl md:text-3xl font-extrabold text-[#141414]">186.000+</div>
              <div className="text-[10px] uppercase tracking-wider text-[#5A5A55] font-bold mt-0.5">Lượt Tải Xuống</div>
            </div>
            <div className="p-2">
              <div className="font-mono text-2xl md:text-3xl font-extrabold text-[#2B5797]">420+</div>
              <div className="text-[10px] uppercase tracking-wider text-[#5A5A55] font-bold mt-0.5">Tác Giả & KTS Xác Thực</div>
            </div>
            <div className="p-2">
              <div className="font-mono text-2xl md:text-3xl font-extrabold text-emerald-600">100%</div>
              <div className="text-[10px] uppercase tracking-wider text-[#5A5A55] font-bold mt-0.5">Kiểm Định Cấu Trúc</div>
            </div>
          </div>

          {/* Single Main Search Bar in Hero (Point 3: ⌕ Tìm nâng cao) */}
          <div className="mb-8 max-w-4xl mx-auto">
            <div className="relative flex items-center">
              <Search className="w-5 h-5 absolute left-4 text-[#2B5797] pointer-events-none" />
              <input
                id="hero-search-input"
                type="text"
                placeholder="Tìm kiếm Family Revit, Bơm PCCC, Điều hòa Daikin, Cửa đi, RVT Project, Shared Parameters..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#F9F8F5] border-2 border-[#2B5797] focus:border-[#141414] pl-12 pr-[230px] py-3.5 text-sm text-[#141414] font-medium placeholder-[#8A8A85] focus:outline-none transition shadow-md"
              />
              <div className="absolute right-2 flex items-center space-x-1.5">
                <button
                  onClick={() => setIsAdvancedSearchOpen(!isAdvancedSearchOpen)}
                  className={`px-3 py-2 text-xs font-bold uppercase tracking-wider transition flex items-center space-x-1 border ${
                    isAdvancedSearchOpen
                      ? 'bg-[#141414] text-white border-[#141414]'
                      : 'bg-white text-[#2B5797] border-[#2B5797] hover:bg-[#2B5797]/10'
                  }`}
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>⌕ Tìm Nâng Cao</span>
                </button>
                <button
                  onClick={() => setSearchQuery(searchQuery)}
                  className="px-4 py-2 bg-[#2B5797] hover:bg-[#1f4070] text-white text-xs font-bold uppercase tracking-wider transition shadow-sm"
                >
                  TÌM KIẾM
                </button>
              </div>
            </div>

            {/* Advanced Search Drawer Panel (Point 3) */}
            {isAdvancedSearchOpen && (
              <div className="mt-2 p-4 bg-white border-2 border-[#2B5797] shadow-xl grid grid-cols-2 md:grid-cols-4 gap-3 animate-fade-in font-sans text-xs">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-[#8A8A85] mb-1">Chuyên Ngành (Category)</label>
                  <select
                    value={filters.selectedCategory}
                    onChange={(e) => setFilters({ ...filters, selectedCategory: e.target.value })}
                    className="w-full bg-[#F9F8F5] border border-[#E0DED7] p-2 font-bold text-[#141414] focus:outline-none"
                  >
                    <option value="ALL">Tất cả Chuyên Ngành</option>
                    <option value="MEP_HVAC">MEP - Điều Hòa VRV/FCU</option>
                    <option value="MEP_Plumbing">MEP - Bơm & Cấp Thát Nước</option>
                    <option value="MEP_Electrical">MEP - Tủ Điện & Đèn</option>
                    <option value="Architecture">Kiến Trúc & Cửa Đi</option>
                    <option value="Structure">Kết Cấu Cột Dầm Thép</option>
                    <option value="DrawingSheet">Bản Vẽ Dàn Trang</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-[#8A8A85] mb-1">Phiên Bản Revit (Version)</label>
                  <select
                    value={filters.selectedVersion}
                    onChange={(e) => setFilters({ ...filters, selectedVersion: e.target.value })}
                    className="w-full bg-[#F9F8F5] border border-[#E0DED7] p-2 font-bold text-[#141414] focus:outline-none font-mono"
                  >
                    <option value="ALL">Tất cả phiên bản</option>
                    <option value="2022">Revit 2022</option>
                    <option value="2023">Revit 2023</option>
                    <option value="2024">Revit 2024</option>
                    <option value="2025">Revit 2025+</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-[#8A8A85] mb-1">Mức Độ Chi Tiết (LOD)</label>
                  <select
                    value={filters.selectedLod}
                    onChange={(e) => setFilters({ ...filters, selectedLod: e.target.value })}
                    className="w-full bg-[#F9F8F5] border border-[#E0DED7] p-2 font-bold text-[#141414] focus:outline-none font-mono"
                  >
                    <option value="ALL">Tất cả LOD</option>
                    <option value="LOD 200">LOD 200 (Sơ phác)</option>
                    <option value="LOD 300">LOD 300 (Thiết kế)</option>
                    <option value="LOD 350">LOD 350 (Thi công)</option>
                    <option value="LOD 400">LOD 400 (Chế tạo MEP)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-[#8A8A85] mb-1">Hãng Sản Xuất (Brand)</label>
                  <select
                    value={filters.selectedBrand || 'ALL'}
                    onChange={(e) => setFilters({ ...filters, selectedBrand: e.target.value })}
                    className="w-full bg-[#F9F8F5] border border-[#E0DED7] p-2 font-bold text-[#141414] focus:outline-none"
                  >
                    <option value="ALL">Tất cả hãng</option>
                    <option value="Daikin">Daikin</option>
                    <option value="Panasonic">Panasonic</option>
                    <option value="Mitsubishi">Mitsubishi</option>
                    <option value="Schneider">Schneider</option>
                    <option value="ABB">ABB</option>
                    <option value="Ebara">Ebara</option>
                    <option value="Wilo">Wilo</option>
                    <option value="Grundfos">Grundfos</option>
                  </select>
                </div>
              </div>
            )}

            {/* Quick Tag Pills Suggestion below Search */}
            <div className="flex flex-wrap items-center gap-2 mt-3 text-xs text-[#5A5A55]">
              <span className="text-[10px] uppercase tracking-wider font-bold text-[#8A8A85]">Gợi ý tìm kiếm:</span>
              {['Daikin', 'Ebara', 'PCCC', 'Cửa đi', 'Bơm nước', 'LOD 400', 'Shared Parameters'].map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSearchQuery(tag)}
                  className="px-2.5 py-1 bg-white hover:bg-[#2B5797] hover:text-white border border-[#E0DED7] text-[11px] font-semibold transition"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Hero Feature Editorial Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Big Highlight Box */}
            <div className="lg:col-span-8 bg-[#F9F8F5] border border-[#E0DED7] p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden min-h-[320px]">
              <div className="z-10 max-w-xl">
                <div className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#2B5797] mb-3">
                  Nổi bật hàng tuần
                </div>
                <h2 className="text-2xl sm:text-4xl leading-[1.15] mb-4 font-extrabold tracking-tight text-[#141414] font-sans">
                  Hệ thống MEP đồng bộ cho cao ốc & công trình hiện đại
                </h2>
                <p className="text-xs sm:text-sm text-[#5A5A55] max-w-md leading-relaxed mb-6">
                  Kho Family bơm PCCC, FCU Daikin, Tủ điện MSB và Bản vẽ dàn trang tiêu chuẩn ISO 19650 cho kỹ sư chuyên nghiệp.
                </p>
                <div className="flex items-center space-x-6">
                  <button
                    onClick={() => {
                      if (revitItems[0]) setSelectedViewerItem(revitItems[0]);
                    }}
                    className="text-xs font-bold uppercase tracking-wider border-b-2 border-[#2B5797] text-[#2B5797] pb-1 hover:text-[#141414] hover:border-[#141414] transition"
                  >
                    Khám phá Family →
                  </button>
                  <span className="text-[10px] uppercase tracking-widest text-[#8A8A85] font-mono font-bold">
                    REVIT 2024 / .RVT / LOD 400
                  </span>
                </div>
              </div>

              {/* Render Image Preview Badge */}
              <div className="absolute right-4 bottom-4 w-60 h-44 border-2 border-[#2B5797] hidden sm:block overflow-hidden shadow-lg group cursor-pointer" onClick={() => revitItems[0] && setSelectedViewerItem(revitItems[0])}>
                <img
                  src="https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&q=80"
                  alt="Render preview"
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
                <div className="absolute top-2 left-2 px-1.5 py-0.5 bg-[#2B5797] text-white font-mono text-[9px] font-bold">
                  3D RENDER PREVIEW
                </div>
              </div>
            </div>

            {/* Right Side Editorial Numbers (01, 02) */}
            <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
              <div
                onClick={() => {
                  if (revitItems[1]) setSelectedViewerItem(revitItems[1]);
                }}
                className="border-b border-[#E0DED7] pb-6 cursor-pointer group"
              >
                <span className="text-4xl sm:text-5xl font-mono leading-none text-[#2B5797]/40 group-hover:text-[#2B5797] transition font-extrabold">
                  01
                </span>
                <div className="mt-2 uppercase text-[11px] tracking-[0.2em] font-bold text-[#141414] group-hover:text-[#2B5797] transition">
                  Cụm Bơm PCCC Ebara Tích Hợp Tủ Điện
                </div>
                <p className="text-xs text-[#8A8A85] mt-1">
                  Full Connector MEP • Parametric LOD400
                </p>
              </div>

              <div
                onClick={() => {
                  if (revitItems[2]) setSelectedViewerItem(revitItems[2]);
                }}
                className="border-b border-[#E0DED7] pb-6 cursor-pointer group"
              >
                <span className="text-4xl sm:text-5xl font-mono leading-none text-[#2B5797]/40 group-hover:text-[#2B5797] transition font-extrabold">
                  02
                </span>
                <div className="mt-2 uppercase text-[11px] tracking-[0.2em] font-bold text-[#141414] group-hover:text-[#2B5797] transition">
                  Điều hòa Daikin VRV FCU Cassette
                </div>
                <p className="text-xs text-[#8A8A85] mt-1">
                  Cassette 4 Hướng Thổi • 3D Detail
                </p>
              </div>

              <div className="flex items-center space-x-3 text-xs text-[#5A5A55] bg-[#F9F8F5] p-3 border border-[#E0DED7]">
                <ShieldCheck className="w-4 h-4 text-[#2B5797] shrink-0" />
                <span>Tất cả file được kiểm định cấu trúc Family Parameter.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Weekly Showcase Block */}
      <FeaturedShowcase
        items={revitItems}
        onOpenItem={(selected) => setSelectedViewerItem(selected)}
        bookmarkedIds={bookmarkedIds}
        onToggleBookmark={handleToggleBookmark}
        purchasedItemIds={purchasedItemIds}
      />

      {/* Filter Bar */}
      <FilterBar
        filters={filters}
        onFilterChange={setFilters}
        totalResultsCount={filteredItems.length}
      />

      {/* Main Grid Section */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredItems.map((item) => (
              <RevitCard
                key={item.id}
                item={item}
                onOpenItem={(selected) => setSelectedViewerItem(selected)}
                isBookmarked={bookmarkedIds.includes(item.id)}
                onToggleBookmark={handleToggleBookmark}
                isPurchased={purchasedItemIds.includes(item.id)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white border border-[#E0DED7] max-w-md mx-auto p-8 space-y-4">
            <div className="w-16 h-16 bg-[#F9F8F5] flex items-center justify-center text-[#8A8A85] mx-auto border border-[#E0DED7]">
              <Search className="w-8 h-8" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-[#141414] font-sans">Không tìm thấy thư viện phù hợp</h3>
              <p className="text-xs text-[#8A8A85] mt-1">
                Thử thay đổi từ khóa tìm kiếm hoặc bỏ chọn các bộ lọc phân loại Revit / LOD.
              </p>
            </div>
            <button
              onClick={() => {
                setSearchQuery('');
                setFilters({
                  searchQuery: '',
                  selectedCategory: 'ALL',
                  selectedFileType: 'ALL',
                  selectedVersion: 'ALL',
                  selectedLod: 'ALL',
                  sortBy: 'popular',
                  licenseFilter: 'ALL',
                });
              }}
              className="px-4 py-2 bg-[#141414] text-white text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-[#2b2b2b] transition"
            >
              Xóa tất cả bộ lọc
            </button>
          </div>
        )}
      </main>

      {/* Revit Plugin Direct Insert Banner (Point 13) */}
      <div id="plugin-section">
        <RevitPluginBanner />
      </div>

      {/* Editorial Rich Footer (Point 14 & 15) */}
      <Footer
        onOpenSharedParamModal={() => setIsSharedParamGenOpen(true)}
        onOpenUploadModal={handleTriggerUpload}
        onSelectCategory={(cat) => setFilters({ ...filters, selectedCategory: cat })}
      />

      {/* Modals & Drawers */}
      <BimViewerModal
        item={selectedViewerItem}
        isOpen={!!selectedViewerItem}
        onClose={() => setSelectedViewerItem(null)}
        isBookmarked={selectedViewerItem ? bookmarkedIds.includes(selectedViewerItem.id) : false}
        onToggleBookmark={handleToggleBookmark}
        onOpenAiAssistant={handleOpenAiForSpecificItem}
        isPurchased={selectedViewerItem ? purchasedItemIds.includes(selectedViewerItem.id) : false}
        walletBalance={walletBalance}
        onBuyItem={handleBuyItem}
        onOpenWallet={(requiredAmt) => {
          setRequiredWalletAmount(requiredAmt);
          setIsWalletOpen(true);
        }}
      />

      <UserDashboardModal
        isOpen={isDashboardOpen}
        onClose={() => setIsDashboardOpen(false)}
        currentUser={currentUser}
        allRevitItems={revitItems}
        bookmarkedIds={bookmarkedIds}
        purchasedItemIds={purchasedItemIds}
        walletBalance={walletBalance}
        onOpenUpload={handleTriggerUpload}
        onOpenItem={(item) => setSelectedViewerItem(item)}
        onOpenWallet={() => {
          setIsDashboardOpen(false);
          setIsWalletOpen(true);
        }}
      />

      <WalletModal
        isOpen={isWalletOpen}
        onClose={() => {
          setIsWalletOpen(false);
          setRequiredWalletAmount(undefined);
        }}
        walletBalance={walletBalance}
        onDepositSuccess={handleDepositSuccess}
        requiredAmount={requiredWalletAmount}
      />

      <UploadModal
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        onUploadSuccess={handleUploadSuccess}
      />

      <AiAssistantModal
        isOpen={isAiAssistantOpen}
        onClose={() => setIsAiAssistantOpen(false)}
        currentItem={aiContextItem}
      />

      <CollectionsDrawer
        isOpen={isBookmarksOpen}
        onClose={() => setIsBookmarksOpen(false)}
        bookmarkedItems={bookmarkedItemsList}
        onRemoveBookmark={handleToggleBookmark}
        onOpenItem={(item) => {
          setIsBookmarksOpen(false);
          setSelectedViewerItem(item);
        }}
      />

      <SharedParamGeneratorModal
        isOpen={isSharedParamGenOpen}
        onClose={() => setIsSharedParamGenOpen(false)}
      />

      <UserAuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        currentUser={currentUser}
        onLogin={handleLogin}
        onLogout={handleLogout}
      />
    </div>
  );
}
