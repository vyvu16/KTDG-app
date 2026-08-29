import React, { useState, useRef, useEffect } from 'react';
import { 
  X, 
  Send, 
  Bot, 
  Sparkles, 
  User, 
  Loader2, 
  HelpCircle, 
  CheckCircle2, 
  BookOpen, 
  RotateCcw 
} from 'lucide-react';
import { ExamProject } from '../types';
import { MathRenderer } from './MathRenderer';

interface AiAssistantDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  exam: ExamProject;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export const AiAssistantDrawer: React.FC<AiAssistantDrawerProps> = ({
  isOpen,
  onClose,
  exam,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'assistant',
      content: `Kính chào Thầy/Cô! Em là **Trợ lý Thiết Kế Đề Thi Tiếng Anh THCS (GDPT 2018)**.
Em có thể hỗ trợ Thầy/Cô:
- 📊 **Tư vấn Ma trận & Bản đặc tả:** Phân bổ các kỹ năng Phonetics, Vocabulary, Grammar, Reading, Writing theo chuẩn 4 phần (Part I-IV) và thang điểm 10.0.
- 💡 **Gợi ý & Tinh chỉnh câu hỏi:** Tạo câu trắc nghiệm, bài đọc True/False, tự luận ngắn điền từ và các chủ đề viết đoạn văn / sắp xếp câu.
- 📝 **Kiểm định sư phạm:** Rà soát tính chính xác của đáp án, ngữ pháp và phân bố tỷ lệ điểm chuẩn (30% - 20% - 20% - 30%).

Thầy/Cô cần em hỗ trợ nội dung gì ạ?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  if (!isOpen) return null;

  const handleSend = async (textToSend?: string) => {
    const text = textToSend || input;
    if (!text.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: 'msg-' + Date.now(),
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/gemini/chat-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          examContext: {
            grade: exam.grade,
            title: exam.title,
            matrixSummary: exam.matrix?.length || 0,
            questionCounts: {
              p1: exam.part1Questions?.length || 0,
              p2: exam.part2Questions?.length || 0,
              p3: exam.part3Questions?.length || 0,
              p4: exam.part4Questions?.length || 0,
            },
          },
          chatHistory: messages.slice(-8),
        }),
      });

      const data = await response.json();

      if (data.success && data.reply) {
        const botMsg: ChatMessage = {
          id: 'bot-' + Date.now(),
          role: 'assistant',
          content: data.reply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        setMessages((prev) => [...prev, botMsg]);
      } else {
        throw new Error(data.error || 'Lỗi xử lý phản hồi');
      }
    } catch (err: any) {
      const errorMsg: ChatMessage = {
        id: 'err-' + Date.now(),
        role: 'assistant',
        content: `Rất tiếc đã xảy ra lỗi kết nối với máy chủ AI. Thầy/Cô vui lòng thử lại nhé!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const quickPrompts = [
    'Gợi ý bài đọc hiểu Reading Comprehension Unit 1-6',
    'Tư vấn đề bài viết đoạn văn Part IV (Writing tasks)',
    'Cách phân bổ câu hỏi Phonetics & Grammar trong ma trận',
    'Rà soát thang điểm 10.0 môn Tiếng Anh 6 chuẩn GDPT 2018',
  ];

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full sm:w-[480px] bg-white border-l-4 border-black flex flex-col no-print font-sans shadow-2xl">
      {/* Drawer Header */}
      <div className="px-6 py-5 bg-black text-white flex items-center justify-between border-b-2 border-black">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 border-2 border-white bg-[#FFE500] text-black flex items-center justify-center font-black">
            <Bot className="w-5 h-5 text-black" />
          </div>
          <div>
            <h3 className="text-sm font-black uppercase tracking-wider text-white">Trợ Lý Sư Phạm Tiếng Anh</h3>
            <p className="text-[11px] text-[#FFE500] font-mono">Khảo thí & Thiết kế đề thi GDPT 2018</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 border border-transparent hover:border-white text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Messages List */}
      <div className="flex-1 p-5 overflow-y-auto space-y-4 bg-[#F5F5F5] text-xs">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start space-x-2.5 ${
              msg.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''
            }`}
          >
            <div
              className={`w-8 h-8 border-2 border-black flex items-center justify-center shrink-0 ${
                msg.role === 'user'
                  ? 'bg-black text-white'
                  : 'bg-[#FFE500] text-black font-black'
              }`}
            >
              {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            <div
              className={`max-w-[85%] p-4 border-2 border-black leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-black text-white'
                  : 'bg-white text-black'
              }`}
            >
              <MathRenderer content={msg.content} />
              <div
                className={`text-[10px] mt-2 font-mono ${
                  msg.role === 'user' ? 'text-neutral-400 text-right' : 'text-neutral-500'
                }`}
              >
                {msg.timestamp}
              </div>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex items-center space-x-2 text-black p-3 bg-white border-2 border-black">
            <Loader2 className="w-4 h-4 animate-spin text-black" />
            <span className="text-xs font-bold uppercase tracking-wider text-black">AI đang phân tích và giải đáp...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Prompts */}
      <div className="p-3 bg-white border-t-2 border-black flex items-center space-x-2 overflow-x-auto text-[11px]">
        {quickPrompts.map((prompt, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(prompt)}
            disabled={loading}
            className="px-3 py-1.5 border border-black bg-[#F5F5F5] hover:bg-black hover:text-white text-black font-bold uppercase text-[10px] whitespace-nowrap transition-colors"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Input Form */}
      <div className="p-4 bg-white border-t-2 border-black">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center space-x-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Hỏi về ma trận, đặc tả, hoặc câu hỏi Tiếng Anh..."
            className="flex-1 text-xs font-bold border-2 border-black px-3.5 py-3 bg-[#F5F5F5] focus:bg-white focus:outline-hidden"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="p-3 border-2 border-black bg-black hover:bg-neutral-800 text-white transition-colors disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
