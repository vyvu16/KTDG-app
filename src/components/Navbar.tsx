import React from 'react';
import { 
  Sparkles, 
  FileSpreadsheet, 
  FileText, 
  CheckCircle2, 
  Download, 
  Printer, 
  Bot, 
  BookOpen, 
  ShieldCheck,
  GraduationCap,
  Layers,
  ChevronDown,
  QrCode
} from 'lucide-react';
import { GradeLevel } from '../types';

interface NavbarProps {
  currentGrade: GradeLevel;
  onSelectGrade: (grade: GradeLevel) => void;
  activeTab: 'matrix' | 'spec' | 'exam' | 'answers' | 'audit';
  onSelectTab: (tab: 'matrix' | 'spec' | 'exam' | 'answers' | 'audit') => void;
  onOpenWizard: () => void;
  onOpenTemplates: () => void;
  onOpenExport: () => void;
  onOpenQR: () => void;
  onOpenPrint: () => void;
  onToggleAiChat: () => void;
  isAiChatOpen: boolean;
  examTitle: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentGrade,
  onSelectGrade,
  activeTab,
  onSelectTab,
  onOpenWizard,
  onOpenTemplates,
  onOpenExport,
  onOpenQR,
  onOpenPrint,
  onToggleAiChat,
  isAiChatOpen,
  examTitle,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white border-b-2 border-black no-print">
      {/* Top tier brand and primary actions */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand title */}
          <div className="flex items-center space-x-3.5">
            <div className="w-10 h-10 bg-black flex items-center justify-center text-white font-black text-xl tracking-tighter shrink-0 border border-black shadow-xs">
              ENG
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xl sm:text-2xl font-black tracking-tighter uppercase text-black">
                  EDUMATRIX <span className="text-[#666]">TIẾNG ANH {currentGrade}</span>
                </span>
                <span className="hidden lg:inline-flex items-center px-2 py-0.5 border border-black bg-[#FFE500] text-black text-[10px] font-black uppercase tracking-wider">
                  THCS GDPT 2018
                </span>
              </div>
              <p className="text-[11px] font-bold text-neutral-500 truncate max-w-md hidden sm:block uppercase tracking-wider">
                {examTitle || `Thiết kế Ma trận, Bản đặc tả & Đề kiểm tra định kỳ môn Tiếng Anh ${currentGrade}`}
              </p>
            </div>
          </div>

          {/* Center Grade Switcher */}
          <div className="flex items-center bg-[#F5F5F5] p-1 border-2 border-black">
            {([6, 7, 8, 9] as GradeLevel[]).map((g) => (
              <button
                key={g}
                id={`btn-grade-${g}`}
                onClick={() => onSelectGrade(g)}
                className={`px-3 py-1 text-xs font-black uppercase tracking-wider transition-all ${
                  currentGrade === g
                    ? 'bg-black text-white'
                    : 'text-black hover:bg-black/10'
                }`}
              >
                Lớp {g}
              </button>
            ))}
          </div>

          {/* Right Action buttons */}
          <div className="flex items-center space-x-2">
            <button
              id="btn-open-templates"
              onClick={onOpenTemplates}
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 border-2 border-black bg-white text-black text-xs font-black uppercase tracking-wider hover:bg-black hover:text-white transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Mẫu đề</span>
            </button>

            <button
              id="btn-open-wizard"
              onClick={onOpenWizard}
              className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 border-2 border-black bg-[#FFE500] text-black text-xs font-black uppercase tracking-wider hover:bg-black hover:text-[#FFE500] transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Tạo đề AI</span>
            </button>

            <div className="h-6 w-0.5 bg-black/20 mx-1 hidden sm:block" />

            <button
              id="btn-open-qr"
              onClick={onOpenQR}
              title="Tạo mã QR quét cho bài nghe, đề thi & đáp án"
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 border-2 border-black bg-white text-black text-xs font-black uppercase tracking-wider hover:bg-black hover:text-white transition-colors"
            >
              <QrCode className="w-3.5 h-3.5" />
              <span>Mã QR</span>
            </button>

            <button
              id="btn-export-file"
              onClick={onOpenExport}
              title="Xuất file Word, LaTeX, PDF"
              className="inline-flex items-center space-x-1 px-2.5 py-1.5 border border-black bg-white text-black text-xs font-black uppercase tracking-wider hover:bg-black hover:text-white transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">Xuất file</span>
            </button>

            <button
              id="btn-print-exam"
              onClick={onOpenPrint}
              title="In ấn / Xuất PDF"
              className="p-1.5 border border-black bg-white text-black hover:bg-black hover:text-white transition-colors"
            >
              <Printer className="w-4 h-4" />
            </button>

            <button
              id="btn-toggle-ai-chat"
              onClick={onToggleAiChat}
              className={`inline-flex items-center space-x-1.5 px-3 py-1.5 text-xs font-black uppercase tracking-wider border-2 border-black transition-colors ${
                isAiChatOpen
                  ? 'bg-black text-[#FFE500]'
                  : 'bg-white text-black hover:bg-black hover:text-white'
              }`}
            >
              <Bot className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Trợ lý AI</span>
            </button>
          </div>
        </div>

        {/* Bottom tab bar for the 5 key perspectives */}
        <div className="flex items-center space-x-2 border-t-2 border-black py-2 overflow-x-auto">
          <button
            id="tab-matrix"
            onClick={() => onSelectTab('matrix')}
            className={`flex items-center space-x-1.5 px-3.5 py-1.5 text-xs font-black uppercase tracking-wider transition-all whitespace-nowrap border-2 ${
              activeTab === 'matrix'
                ? 'bg-black text-white border-black'
                : 'bg-transparent text-neutral-600 border-transparent hover:text-black hover:border-black/30'
            }`}
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>1. Ma trận đề</span>
          </button>

          <button
            id="tab-spec"
            onClick={() => onSelectTab('spec')}
            className={`flex items-center space-x-1.5 px-3.5 py-1.5 text-xs font-black uppercase tracking-wider transition-all whitespace-nowrap border-2 ${
              activeTab === 'spec'
                ? 'bg-black text-white border-black'
                : 'bg-transparent text-neutral-600 border-transparent hover:text-black hover:border-black/30'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>2. Bảng đặc tả</span>
          </button>

          <button
            id="tab-exam"
            onClick={() => onSelectTab('exam')}
            className={`flex items-center space-x-1.5 px-3.5 py-1.5 text-xs font-black uppercase tracking-wider transition-all whitespace-nowrap border-2 ${
              activeTab === 'exam'
                ? 'bg-black text-white border-black'
                : 'bg-transparent text-neutral-600 border-transparent hover:text-black hover:border-black/30'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>3. Đề kiểm tra (3 Phần)</span>
          </button>

          <button
            id="tab-answers"
            onClick={() => onSelectTab('answers')}
            className={`flex items-center space-x-1.5 px-3.5 py-1.5 text-xs font-black uppercase tracking-wider transition-all whitespace-nowrap border-2 ${
              activeTab === 'answers'
                ? 'bg-black text-white border-black'
                : 'bg-transparent text-neutral-600 border-transparent hover:text-black hover:border-black/30'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>4. Đáp án & Hướng dẫn</span>
          </button>

          <button
            id="tab-audit"
            onClick={() => onSelectTab('audit')}
            className={`flex items-center space-x-1.5 px-3.5 py-1.5 text-xs font-black uppercase tracking-wider transition-all whitespace-nowrap border-2 ${
              activeTab === 'audit'
                ? 'bg-black text-white border-black'
                : 'bg-transparent text-neutral-600 border-transparent hover:text-black hover:border-black/30'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>5. Thẩm định sư phạm</span>
          </button>
        </div>
      </div>
    </header>
  );
};
