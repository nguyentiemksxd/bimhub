import React, { useState } from 'react';
import { User, ShieldCheck, UserCheck, Lock, LogOut, CheckCircle2, UserPlus, LogIn, KeyRound, AlertTriangle, Download, ShoppingBag } from 'lucide-react';
import { User as UserType } from '../types';

interface UserAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: UserType;
  onLogin: (email: string, name?: string) => void;
  onLogout: () => void;
}

export const ADMIN_EMAIL = 'ttthu1111@gmail.com';

export const UserAuthModal: React.FC<UserAuthModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onLogin,
  onLogout,
}) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'login' | 'register'>('profile');
  const [emailInput, setEmailInput] = useState('');
  const [nameInput, setNameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    if (!emailInput.trim()) {
      setErrorMessage('Vui lòng nhập địa chỉ Email!');
      return;
    }

    const email = emailInput.trim().toLowerCase();
    onLogin(email, nameInput.trim() || undefined);
    setEmailInput('');
    setNameInput('');
    setPasswordInput('');
    setActiveTab('profile');
  };

  const handleQuickSwitchToAdmin = () => {
    onLogin(ADMIN_EMAIL, 'Nguyễn Tiềm KSXD');
    setActiveTab('profile');
  };

  const handleQuickSwitchToMember = () => {
    onLogin('thanhvien.meptk@gmail.com', 'KTS. Thành Viên');
    setActiveTab('profile');
  };

  const isAdmin = currentUser.email.toLowerCase() === ADMIN_EMAIL.toLowerCase();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in font-sans">
      <div className="bg-white border border-[#E0DED7] w-full max-w-md shadow-2xl overflow-hidden text-[#141414]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#F9F8F5] border-b border-[#E0DED7]">
          <div className="flex items-center space-x-3">
            <div className={`w-9 h-9 flex items-center justify-center text-white font-bold ${isAdmin ? 'bg-[#2B5797]' : 'bg-[#141414]'}`}>
              {isAdmin ? <ShieldCheck className="w-5 h-5 text-amber-300" /> : <UserCheck className="w-5 h-5 text-emerald-400" />}
            </div>
            <div>
              <h3 className="font-bold text-base text-[#141414] font-sans">Quản Lý Tài Khoản</h3>
              <p className="text-[11px] text-[#5A5A55]">Phân quyền truy cập hệ thống BIMHub</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#8A8A85] hover:text-[#141414] hover:bg-[#E0DED7]/40 transition"
          >
            ✕
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-[#E0DED7] bg-[#F9F8F5] text-xs font-bold uppercase tracking-wider">
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex-1 py-3 text-center transition ${
              activeTab === 'profile'
                ? 'bg-white text-[#2B5797] border-b-2 border-[#2B5797]'
                : 'text-[#5A5A55] hover:text-[#141414]'
            }`}
          >
            Tài Khoản Hiện Tại
          </button>
          <button
            onClick={() => setActiveTab('login')}
            className={`flex-1 py-3 text-center transition ${
              activeTab === 'login'
                ? 'bg-white text-[#2B5797] border-b-2 border-[#2B5797]'
                : 'text-[#5A5A55] hover:text-[#141414]'
            }`}
          >
            Đăng Nhập
          </button>
          <button
            onClick={() => setActiveTab('register')}
            className={`flex-1 py-3 text-center transition ${
              activeTab === 'register'
                ? 'bg-white text-[#2B5797] border-b-2 border-[#2B5797]'
                : 'text-[#5A5A55] hover:text-[#141414]'
            }`}
          >
            Đăng Ký Mới
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 space-y-5 text-xs">
          {activeTab === 'profile' && (
            <div className="space-y-4">
              {/* Profile Card */}
              <div className="p-4 bg-[#F9F8F5] border border-[#E0DED7] space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-[#2B5797] text-white flex items-center justify-center font-bold text-lg font-mono">
                    {currentUser.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div className="font-bold text-sm text-[#141414]">{currentUser.name}</div>
                    <div className="text-xs text-[#5A5A55] font-mono">{currentUser.email}</div>
                  </div>
                </div>

                {/* Role Badge */}
                <div className="pt-3 border-t border-[#E0DED7] flex items-center justify-between">
                  <span className="text-[10px] uppercase font-bold text-[#8A8A85]">Quyền Hạn Hệ Thống:</span>
                  {isAdmin ? (
                    <span className="px-2.5 py-1 bg-[#2B5797] text-white font-mono font-extrabold text-[10px] uppercase tracking-wider flex items-center space-x-1 shadow-sm">
                      <ShieldCheck className="w-3 h-3 text-amber-300" />
                      <span>ADMIN DUY NHẤT</span>
                    </span>
                  ) : (
                    <span className="px-2.5 py-1 bg-emerald-600 text-white font-mono font-extrabold text-[10px] uppercase tracking-wider flex items-center space-x-1">
                      <UserCheck className="w-3 h-3" />
                      <span>THÀNH VIÊN (MUA & TẢI FILE)</span>
                    </span>
                  )}
                </div>
              </div>

              {/* Rights Matrix */}
              <div className="p-4 bg-white border border-[#E0DED7] space-y-2 text-xs">
                <div className="font-bold text-[#141414] uppercase text-[10px] tracking-wider mb-1">
                  Quyền lợi tài khoản ({currentUser.email}):
                </div>
                <div className="flex items-center space-x-2 text-emerald-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span><strong>Mua & Tải xuống</strong> tất cả bản vẽ Revit Family, DWG, Project</span>
                </div>
                <div className="flex items-center space-x-2 text-emerald-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span><strong>Nạp tiền & Thanh toán</strong> qua ví tài khoản MoMo / Ngân Hàng</span>
                </div>

                {isAdmin ? (
                  <div className="flex items-center space-x-2 text-[#2B5797] font-bold pt-1 border-t border-dashed border-[#E0DED7]">
                    <ShieldCheck className="w-4 h-4 text-[#2B5797] shrink-0" />
                    <span><strong>Quyền Admin:</strong> Đăng tải file, quản lý thư viện, tạo Shared Params</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-2 text-amber-800 bg-amber-50 p-2 border border-amber-200 mt-2">
                    <Lock className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>Quyền <strong>Đăng Tải File (Upload)</strong> được giới hạn riêng cho Administrator (<strong>ttthu1111@gmail.com</strong>).</span>
                  </div>
                )}
              </div>

              {/* Quick Switch Helper */}
              <div className="p-3 bg-gray-50 border border-gray-200 space-y-2">
                <div className="text-[10px] uppercase font-bold text-gray-500">Chuyển đổi tài khoản nhanh để thử nghiệm:</div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={handleQuickSwitchToAdmin}
                    className="p-2 bg-[#2B5797] text-white hover:bg-[#1f4070] text-[10px] font-bold uppercase transition flex items-center justify-center space-x-1"
                  >
                    <ShieldCheck className="w-3 h-3 text-amber-300" />
                    <span>Vào làm Admin (ttthu1111)</span>
                  </button>
                  <button
                    onClick={handleQuickSwitchToMember}
                    className="p-2 bg-[#141414] text-white hover:bg-[#2b2b2b] text-[10px] font-bold uppercase transition flex items-center justify-center space-x-1"
                  >
                    <UserCheck className="w-3 h-3 text-emerald-400" />
                    <span>Vào làm Thành Viên</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {(activeTab === 'login' || activeTab === 'register') && (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              {errorMessage && (
                <div className="p-2.5 bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center space-x-2">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {activeTab === 'register' && (
                <div>
                  <label className="block font-bold text-[#8A8A85] uppercase tracking-wider text-[10px] mb-1">
                    Họ và Tên / Tên KTS
                  </label>
                  <input
                    type="text"
                    placeholder="VD: KTS. Phạm Văn Minh"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    className="w-full bg-[#F9F8F5] border border-[#E0DED7] p-2.5 text-[#141414] focus:outline-none focus:border-[#2B5797]"
                  />
                </div>
              )}

              <div>
                <label className="block font-bold text-[#8A8A85] uppercase tracking-wider text-[10px] mb-1">
                  Địa Chỉ Email *
                </label>
                <input
                  type="email"
                  required
                  placeholder="nhap.email@gmail.com"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="w-full bg-[#F9F8F5] border border-[#E0DED7] p-2.5 text-[#141414] focus:outline-none focus:border-[#2B5797]"
                />
                <span className="text-[10px] text-[#8A8A85] block mt-1">
                  Mẹo: Nhập email <strong>ttthu1111@gmail.com</strong> để được cấp quyền <strong>Admin</strong>. Tất cả email khác sẽ tự động gán quyền <strong>Thành viên (Mua & Tải file)</strong>.
                </span>
              </div>

              <div>
                <label className="block font-bold text-[#8A8A85] uppercase tracking-wider text-[10px] mb-1">
                  Mật Khẩu
                </label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className="w-full bg-[#F9F8F5] border border-[#E0DED7] p-2.5 text-[#141414] focus:outline-none focus:border-[#2B5797]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#2B5797] hover:bg-[#1f4070] text-white font-bold text-xs uppercase tracking-wider transition shadow-sm flex items-center justify-center space-x-2"
              >
                {activeTab === 'login' ? <LogIn className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
                <span>{activeTab === 'login' ? 'Đăng Nhập Ngay' : 'Tạo Tài Khoản Thành Viên'}</span>
              </button>
            </form>
          )}

          <div className="pt-3 border-t border-[#E0DED7] text-center">
            <button
              onClick={onClose}
              className="text-xs text-[#5A5A55] hover:text-[#141414] underline font-medium"
            >
              Đóng cửa sổ
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
