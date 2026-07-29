import React, { useState } from 'react';
import { X, Wallet, QrCode, CreditCard, CheckCircle2, ArrowRight, ShieldCheck, Copy, Check } from 'lucide-react';

interface WalletModalProps {
  isOpen: boolean;
  onClose: () => void;
  walletBalance: number;
  onDepositSuccess: (amount: number) => void;
  requiredAmount?: number;
}

export const WalletModal: React.FC<WalletModalProps> = ({
  isOpen,
  onClose,
  walletBalance,
  onDepositSuccess,
  requiredAmount,
}) => {
  const [selectedAmount, setSelectedAmount] = useState<number>(requiredAmount && requiredAmount > 0 ? requiredAmount : 100000);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<'momo' | 'bank'>('momo');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  if (!isOpen) return null;

  const currentDepositAmount = customAmount ? parseInt(customAmount) || 0 : selectedAmount;

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleConfirmDeposit = () => {
    if (currentDepositAmount <= 0) return;
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      onDepositSuccess(currentDepositAmount);

      setTimeout(() => {
        setIsSuccess(false);
        onClose();
      }, 1500);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in font-sans">
      <div className="bg-white border border-[#E0DED7] w-full max-w-lg flex flex-col shadow-2xl overflow-hidden text-[#141414]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#F9F8F5] border-b border-[#E0DED7]">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-[#141414] text-white flex items-center justify-center">
              <Wallet className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif italic font-medium text-lg text-[#141414]">Ví Tài Khoản Thành Viên</h3>
              <p className="text-xs text-[#5A5A55]">Nạp tiền tự động qua MoMo hoặc Chuyển khoản ngân hàng</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 text-[#8A8A85] hover:text-[#141414] hover:bg-[#E0DED7]/40 transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5 bg-[#F9F8F5] text-xs">
          {/* Current Balance Banner */}
          <div className="p-4 bg-white border border-[#E0DED7] flex items-center justify-between">
            <div>
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#8A8A85]">Số Dư Hiện Tại</span>
              <div className="text-2xl font-mono font-bold text-[#141414] mt-0.5">
                {walletBalance.toLocaleString('vi-VN')} <span className="text-sm font-sans font-medium text-[#5A5A55]">VNĐ</span>
              </div>
            </div>
            {requiredAmount && requiredAmount > walletBalance && (
              <div className="text-right">
                <span className="text-[10px] uppercase tracking-wider font-bold text-rose-600">Cần bổ sung thêm:</span>
                <div className="text-sm font-mono font-bold text-rose-600">
                  +{(requiredAmount - walletBalance).toLocaleString('vi-VN')}đ
                </div>
              </div>
            )}
          </div>

          {/* Amount Selection */}
          <div>
            <label className="block font-bold text-[#8A8A85] uppercase tracking-wider text-[10px] mb-2">
              1. Chọn Hoặc Nhập Số Tiền Nạp (VNĐ)
            </label>
            <div className="grid grid-cols-3 gap-2 mb-2.5">
              {[50000, 100000, 200000, 500000, 1000000].map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => {
                    setSelectedAmount(amt);
                    setCustomAmount('');
                  }}
                  className={`py-2 text-center font-mono font-bold text-xs border transition ${
                    selectedAmount === amt && !customAmount
                      ? 'bg-[#141414] text-white border-[#141414]'
                      : 'bg-white text-[#141414] border-[#E0DED7] hover:border-[#141414]'
                  }`}
                >
                  {amt.toLocaleString('vi-VN')}đ
                </button>
              ))}
            </div>

            <input
              type="number"
              placeholder="Hoặc nhập số tiền tùy chọn..."
              value={customAmount}
              onChange={(e) => setCustomAmount(e.target.value)}
              className="w-full bg-white border border-[#E0DED7] p-2.5 text-xs text-[#141414] focus:outline-none focus:border-[#141414]"
            />
          </div>

          {/* Payment Method Selection */}
          <div>
            <label className="block font-bold text-[#8A8A85] uppercase tracking-wider text-[10px] mb-2">
              2. Phương Thức Thanh Toán
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setPaymentMethod('momo')}
                className={`p-3 border flex items-center space-x-2.5 transition text-left ${
                  paymentMethod === 'momo'
                    ? 'bg-white border-[#141414] shadow-sm'
                    : 'bg-white/60 border-[#E0DED7] hover:border-[#141414]'
                }`}
              >
                <div className="w-8 h-8 rounded bg-pink-600 text-white font-bold flex items-center justify-center shrink-0 text-xs">
                  MoMo
                </div>
                <div>
                  <div className="font-bold text-[#141414] text-xs">Ví Điện Tử MoMo</div>
                  <div className="text-[10px] text-[#8A8A85]">Quét QR / Chuyển Ví</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('bank')}
                className={`p-3 border flex items-center space-x-2.5 transition text-left ${
                  paymentMethod === 'bank'
                    ? 'bg-white border-[#141414] shadow-sm'
                    : 'bg-white/60 border-[#E0DED7] hover:border-[#141414]'
                }`}
              >
                <div className="w-8 h-8 rounded bg-[#2B5797] text-white font-bold flex items-center justify-center shrink-0 text-xs">
                  Bank
                </div>
                <div>
                  <div className="font-bold text-[#141414] text-xs">Chuyển Khoản Ngân Hàng</div>
                  <div className="text-[10px] text-[#8A8A85]">VietQR / MBBank / VCB</div>
                </div>
              </button>
            </div>
          </div>

          {/* Payment Detail Info & QR Code */}
          <div className="bg-white border border-[#E0DED7] p-4 space-y-3">
            <div className="flex items-center justify-between border-b border-[#E0DED7] pb-2">
              <span className="font-serif italic text-sm font-medium text-[#141414]">
                {paymentMethod === 'momo' ? 'Thông Tin Chuyển Tiền MoMo' : 'Thông Tin Chuyển Khoản Ngân Hàng'}
              </span>
              <span className="text-[10px] bg-[#2B5797]/10 text-[#2B5797] font-bold px-2 py-0.5 uppercase tracking-wider">
                Tự Động Duyệt 24/7
              </span>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              {/* QR Code Graphic */}
              <div className="p-2 bg-white border border-[#E0DED7] shrink-0 text-center">
                <div className="w-28 h-28 bg-[#F9F8F5] border border-dashed border-[#141414]/20 flex flex-col items-center justify-center p-2 relative">
                  <QrCode className="w-14 h-14 text-[#141414]" />
                  <span className="text-[9px] font-mono font-bold text-[#2B5797] mt-1">
                    {currentDepositAmount.toLocaleString('vi-VN')}đ
                  </span>
                </div>
                <span className="text-[9px] text-[#8A8A85] block mt-1 uppercase tracking-wider">Quét QR App</span>
              </div>

              {/* Bank/MoMo Text Details */}
              <div className="flex-1 space-y-2 w-full text-xs">
                {paymentMethod === 'momo' ? (
                  <>
                    <div className="flex justify-between items-center">
                      <span className="text-[#8A8A85]">Số MoMo:</span>
                      <button
                        onClick={() => handleCopy('0988123456', 'momo')}
                        className="font-mono font-bold text-[#141414] flex items-center space-x-1 hover:underline"
                      >
                        <span>0988 123 456</span>
                        {copiedField === 'momo' ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3 text-[#8A8A85]" />}
                      </button>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[#8A8A85]">Tên người nhận:</span>
                      <strong className="text-[#141414]">BIMHUB - REVIT SHARE</strong>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[#8A8A85]">Nội dung chuyển:</span>
                      <button
                        onClick={() => handleCopy('BIMHUB NAPTIEN', 'memo')}
                        className="font-mono font-bold text-[#2B5797] bg-[#2B5797]/10 px-1.5 py-0.5 flex items-center space-x-1"
                      >
                        <span>BIMHUB NAPTIEN</span>
                        {copiedField === 'memo' ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3 text-[#2B5797]" />}
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex justify-between items-center">
                      <span className="text-[#8A8A85]">Ngân hàng:</span>
                      <strong className="text-[#141414]">MBBank / Vietcombank</strong>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[#8A8A85]">Số tài khoản:</span>
                      <button
                        onClick={() => handleCopy('99998888666', 'stk')}
                        className="font-mono font-bold text-[#141414] flex items-center space-x-1 hover:underline"
                      >
                        <span>9999 8888 666</span>
                        {copiedField === 'stk' ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3 text-[#8A8A85]" />}
                      </button>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[#8A8A85]">Chủ tài khoản:</span>
                      <strong className="text-[#141414]">CÔNG TY BIMHUB COMMUNITY</strong>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[#8A8A85]">Nội dung CK:</span>
                      <button
                        onClick={() => handleCopy('BIMHUB CK', 'memo_bank')}
                        className="font-mono font-bold text-[#2B5797] bg-[#2B5797]/10 px-1.5 py-0.5 flex items-center space-x-1"
                      >
                        <span>BIMHUB CK</span>
                        {copiedField === 'memo_bank' ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3 text-[#2B5797]" />}
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-white border-t border-[#E0DED7] flex items-center justify-between">
          <div className="text-[10px] text-[#8A8A85] flex items-center space-x-1">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Hệ thống tự động cộng tiền tức thì sau khi chuyển</span>
          </div>

          <button
            onClick={handleConfirmDeposit}
            disabled={isProcessing || isSuccess || currentDepositAmount <= 0}
            className="px-6 py-2.5 bg-[#141414] hover:bg-[#2b2b2b] text-white font-bold text-xs uppercase tracking-[0.2em] transition flex items-center space-x-2 disabled:opacity-50"
          >
            {isSuccess ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Đã Cộng Tiền Thành Công!</span>
              </>
            ) : isProcessing ? (
              <span>Đang Duyệt Tiền...</span>
            ) : (
              <>
                <span>Xác Nhận Nạp +{currentDepositAmount.toLocaleString('vi-VN')}đ</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
