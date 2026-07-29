import React, { useState } from 'react';
import { Bot, Send, Sparkles, X, Code, RefreshCw, CheckCircle2, Copy } from 'lucide-react';
import { RevitItem } from '../types';

interface AiAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentItem?: RevitItem;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  time: string;
}

export const AiAssistantModal: React.FC<AiAssistantModalProps> = ({ isOpen, onClose, currentItem }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      sender: 'ai',
      text: `Xin chào! Tôi là **Trợ lý BIM & Revit AI** được đào tạo chuyên sâu về:
• Tạo Revit Family (.rfa), công thức Parametric & Shared Parameters.
• Tiêu chuẩn ISO 19650, TCVN, OmniClass & mã hóa BIM.
• Giải quyết xung đột (Clash Detection) Kiến trúc, Kết cấu & Cơ Điện MEP.

${currentItem ? `Tôi thấy bạn đang xem **${currentItem.title}**. Bạn cần tôi giải thích công thức hay tạo bảng tham số cho item này?` : 'Bạn có câu hỏi gì về bản vẽ hoặc thư viện Revit hôm nay?'}` ,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const [inputPrompt, setInputPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSendMessage = async (customText?: string) => {
    const promptToSend = customText || inputPrompt;
    if (!promptToSend.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: promptToSend,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!customText) setInputPrompt('');
    setLoading(true);

    try {
      const res = await fetch('/api/gemini/revit-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: promptToSend,
          context: currentItem
            ? {
                title: currentItem.title,
                category: currentItem.categoryNameVi,
                lod: currentItem.lod,
                dimensions: currentItem.dimensionsSummary,
                types: currentItem.familyTypes.map((t) => t.typeName),
              }
            : undefined,
        }),
      });

      const data = await res.json();
      const aiReplyText = data.answer || 'Không thể nhận phản hồi từ AI.';

      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: aiReplyText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'ai',
          text: 'Rất tiếc, đã có lỗi kết nối với máy chủ AI. Vui lòng thử lại sau giây lát.',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const samplePrompts = [
    'Tạo danh sách Shared Parameters (.txt) cho Cửa chống cháy',
    'Viết công thức Revit Parametric kiểm tra chiều dài > 2000mm',
    'Làm thế nào để xuất file IFC4 đạt chuẩn ISO 19650?',
    'Cách khắc phục xung đột va chạm ống MEP & Dầm bê tông',
  ];

  const handleCopyText = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in font-sans">
      <div className="bg-white border border-[#E0DED7] w-full max-w-2xl h-[620px] flex flex-col shadow-2xl overflow-hidden text-[#141414]">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-5 py-4 bg-[#F9F8F5] border-b border-[#E0DED7]">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 bg-[#141414] text-white flex items-center justify-center font-serif italic text-lg font-bold">
              AI
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-serif italic font-medium text-base text-[#141414]">Trợ Lý Revit & BIM AI</span>
                <span className="px-2 py-0.5 bg-[#141414] text-white text-[9px] font-mono font-bold uppercase tracking-widest">
                  Gemini 3.6 Flash
                </span>
              </div>
              <p className="text-[11px] text-[#5A5A55]">Tư vấn kỹ thuật Family, Shared Parameters & Tiêu chuẩn BIM</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-[#8A8A85] hover:text-[#141414] hover:bg-[#E0DED7]/40 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Suggestion Chips */}
        <div className="px-4 py-2 bg-[#F9F8F5] border-b border-[#E0DED7] flex items-center gap-2 overflow-x-auto text-[11px] no-scrollbar">
          <span className="text-[#8A8A85] shrink-0 font-bold uppercase tracking-wider text-[10px] flex items-center space-x-1">
            <Sparkles className="w-3 h-3 text-[#141414]" />
            <span>Gợi ý:</span>
          </span>
          {samplePrompts.map((sp, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(sp)}
              className="px-2.5 py-1 bg-white text-[#141414] hover:bg-[#141414] hover:text-white border border-[#E0DED7] whitespace-nowrap transition font-medium"
            >
              {sp}
            </button>
          ))}
        </div>

        {/* Messages Scroll Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs bg-[#F9F8F5]">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] px-4 py-3 border shadow-sm relative group ${
                  m.sender === 'user'
                    ? 'bg-[#141414] text-white border-[#141414]'
                    : 'bg-white text-[#141414] border-[#E0DED7]'
                }`}
              >
                {/* Text Content */}
                <div className="whitespace-pre-wrap leading-relaxed space-y-1 font-sans">
                  {m.text}
                </div>

                <div className="flex items-center justify-between mt-2 pt-1 border-t border-[#E0DED7]/50 text-[10px] text-[#8A8A85]">
                  <span>{m.time}</span>
                  {m.sender === 'ai' && (
                    <button
                      onClick={() => handleCopyText(m.id, m.text)}
                      className="text-[#8A8A85] hover:text-[#141414] flex items-center space-x-1 transition"
                      title="Sao chép câu trả lời"
                    >
                      {copiedId === m.id ? (
                        <CheckCircle2 className="w-3 h-3 text-[#2B5797]" />
                      ) : (
                        <Copy className="w-3 h-3" />
                      )}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="bg-white border border-[#E0DED7] text-[#141414] px-4 py-3 flex items-center space-x-2 text-xs">
                <RefreshCw className="w-4 h-4 text-[#2B5797] animate-spin" />
                <span>Trợ lý AI đang phân tích dữ liệu BIM Revit...</span>
              </div>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <div className="p-3 bg-white border-t border-[#E0DED7] flex items-center space-x-2">
          <input
            type="text"
            placeholder="Hỏi AI về công thức Revit Family, Shared Parameters, TCVN..."
            value={inputPrompt}
            onChange={(e) => setInputPrompt(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            className="flex-1 bg-[#F9F8F5] border border-[#E0DED7] px-4 py-2.5 text-xs text-[#141414] placeholder-[#8A8A85] focus:outline-none focus:border-[#141414]"
          />
          <button
            onClick={() => handleSendMessage()}
            disabled={loading || !inputPrompt.trim()}
            className="p-2.5 bg-[#141414] hover:bg-[#2b2b2b] disabled:opacity-50 text-white font-medium transition"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
