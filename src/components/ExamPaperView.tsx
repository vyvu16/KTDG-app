import React, { useState } from 'react';
import { 
  ExamProject, 
  Part1Question, 
  Part2Question, 
  Part3Question,
  Part4Question
} from '../types';
import { MathRenderer } from './MathRenderer';
import { 
  Sparkles, 
  RefreshCw, 
  TrendingDown, 
  TrendingUp, 
  Edit3, 
  Check, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  CheckCircle2, 
  XCircle,
  Loader2,
  QrCode,
  Headphones,
  PenTool,
  BookOpen
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { COGNITIVE_LEVEL_LABELS } from '../data/curriculumData';

interface ExamPaperViewProps {
  exam: ExamProject;
  onEditQuestion: (type: 'Part1' | 'Part2' | 'Part3' | 'Part4', question: any) => void;
  onRegenerateQuestion: (
    type: 'Part1' | 'Part2' | 'Part3' | 'Part4',
    question: any,
    action: 'similar' | 'easier' | 'harder' | 'fix'
  ) => Promise<void>;
  loadingQuestionId: string | null;
  onOpenQR?: () => void;
}

export const ExamPaperView: React.FC<ExamPaperViewProps> = ({
  exam,
  onEditQuestion,
  onRegenerateQuestion,
  loadingQuestionId,
  onOpenQR,
}) => {
  const [showSolutionMap, setShowSolutionMap] = useState<Record<string, boolean>>({});
  const [showQRInHeader, setShowQRInHeader] = useState<boolean>(true);

  const toggleSolution = (id: string) => {
    setShowSolutionMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const currentUrl = typeof window !== 'undefined' ? window.location.href : 'https://edumatrix.edu.vn';

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-24">
      {/* Action Toolbar on top of Exam Paper */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3 p-3.5 bg-white border-2 border-black">
        <div className="flex items-center space-x-2">
          <span className="text-xs font-black uppercase tracking-wider text-black">
            Xem Trước Đề Kiểm Tra Môn Tiếng Anh {exam.grade}
          </span>
          <span className="text-[11px] px-2 py-0.5 border border-black bg-[#FFE500] font-black">
            Mã đề {exam.examCode}
          </span>
        </div>

        <div className="flex items-center space-x-2">
          <button
            type="button"
            onClick={() => setShowQRInHeader(!showQRInHeader)}
            className={`inline-flex items-center space-x-1 px-2.5 py-1 text-xs font-black uppercase border border-black transition-all ${
              showQRInHeader ? 'bg-[#FFE500] text-black' : 'bg-neutral-100 text-neutral-600'
            }`}
          >
            <QrCode className="w-3.5 h-3.5" />
            <span>{showQRInHeader ? '✓ Hiện QR trên đề' : 'Ẩn QR trên đề'}</span>
          </button>

          {onOpenQR && (
            <button
              type="button"
              onClick={onOpenQR}
              className="inline-flex items-center space-x-1.5 px-3 py-1 bg-black text-white text-xs font-black uppercase border-2 border-black hover:bg-neutral-800 transition-colors"
            >
              <QrCode className="w-3.5 h-3.5 text-[#FFE500]" />
              <span>Tùy Chỉnh Mã QR</span>
            </button>
          )}
        </div>
      </div>

      {/* Official Exam Paper Sheet */}
      <div className="bg-white border-2 border-black p-8 sm:p-10 font-sans print:p-0 print:border-none print:shadow-none">
        
        {/* Header Block - Official Vietnamese Educational Template */}
        <div className="border-b-2 border-black pb-5 mb-8">
          <div className="flex flex-col md:flex-row justify-between items-start gap-4">
            {/* Left Header */}
            <div className="text-center md:text-left">
              <div className="text-xs font-bold uppercase tracking-wider text-black">
                {exam.departmentName || 'PHÒNG GIÁO DỤC VÀ ĐÀO TẠO'}
              </div>
              <div className="text-xs font-black uppercase tracking-wider text-black mt-0.5">
                {exam.schoolName || 'TRƯỜNG THCS NGHIỆM THỰC HÀNH'}
              </div>
              <div className="text-[11px] font-normal italic text-neutral-600 mt-1">
                (Đề thi gồm 4 phần: Trắc nghiệm, Đúng/Sai, Trả lời ngắn & Tự luận)
              </div>
            </div>

            {/* Center / Right Header */}
            <div className="text-center md:text-right flex-1">
              <div className="text-sm font-black uppercase text-black">
                {exam.title || `BÀI KIỂM TRA ĐỊNH KỲ TIẾNG ANH ${exam.grade}`}
              </div>
              <div className="text-xs font-black uppercase text-black mt-0.5">
                {exam.subject || `MÔN: TIẾNG ANH ${exam.grade}`}
              </div>
              <div className="text-xs font-bold text-black mt-0.5">
                NĂM HỌC {exam.schoolYear || '2024 - 2025'}
              </div>
              <div className="text-xs text-black mt-1">
                Thời gian làm bài: <strong>{exam.durationMinutes || 60} phút</strong> (Không kể thời gian phát đề)
              </div>
              <div className="inline-block mt-1.5 px-3 py-0.5 border-2 border-black text-xs font-black bg-[#FFE500] text-black">
                MÃ ĐỀ THI: {exam.examCode || 'ENG601'}
              </div>
            </div>

            {/* Embedded QR Code Header Widget */}
            {showQRInHeader && (
              <div 
                onClick={onOpenQR}
                title="Nhấn để tùy biến mã QR (bài nghe listening, link đề, đáp án)"
                className="shrink-0 border-2 border-black p-2 text-center bg-[#FAFAFA] hover:bg-[#FFE500]/20 transition-all cursor-pointer group"
              >
                <div className="bg-white p-1 border border-black inline-block">
                  <QRCodeSVG
                    value={currentUrl}
                    size={72}
                    level="M"
                    fgColor="#000000"
                    bgColor="#FFFFFF"
                  />
                </div>
                <div className="text-[9px] font-black uppercase text-black mt-1 flex items-center justify-center space-x-0.5">
                  <Headphones className="w-2.5 h-2.5" />
                  <span>Quét Audio / QR</span>
                </div>
              </div>
            )}

          </div>

          {/* Student fill-in info */}
          <div className="mt-5 pt-3 border-t border-black grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-bold">
            <div>
              Họ và tên thí sinh: ............................................................................
            </div>
            <div>
              Số báo danh (SBD): ...........................................................................
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* PHẦN I: TRẮC NGHIỆM NHIỀU LỰA CHỌN (12 CÂU - 3.0 ĐIỂM - 30%) */}
        {/* ========================================================================= */}
        <div className="mb-10">
          <div className="bg-black text-white p-3.5 border-2 border-black mb-6">
            <h3 className="text-xs font-black uppercase tracking-widest text-[#FFE500]">
              PART I. MULTIPLE-CHOICE QUESTIONS (12 questions • 3.0 points • 30%)
            </h3>
            <p className="text-[11px] text-neutral-300 mt-0.5">
              Thí sinh trả lời từ câu 1 đến câu 12. Mỗi câu chọn 1 đáp án đúng nhất (A, B, C hoặc D). Mỗi câu đúng được <strong>0,25 điểm</strong>.
            </p>
          </div>

          <div className="space-y-6">
            {exam.part1Questions.map((q) => {
              const level = COGNITIVE_LEVEL_LABELS[q.cognitiveLevel] || COGNITIVE_LEVEL_LABELS.NB;
              const isSolutionOpen = showSolutionMap[q.id];
              const isLoading = loadingQuestionId === q.id;

              return (
                <div
                  key={q.id}
                  className="group relative p-5 border-2 border-black bg-white transition-all"
                >
                  {/* Floating Action Bar on hover */}
                  <div className="no-print absolute top-3 right-3 flex items-center space-x-1 opacity-90 sm:opacity-0 group-hover:opacity-100 transition-opacity bg-white p-1 border-2 border-black">
                    <button
                      onClick={() => onRegenerateQuestion('Part1', q, 'similar')}
                      disabled={isLoading}
                      title="AI: Đổi câu hỏi tương tự cùng dạng"
                      className="p-1 text-black hover:bg-black hover:text-white"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
                    </button>
                    <button
                      onClick={() => onRegenerateQuestion('Part1', q, 'easier')}
                      disabled={isLoading}
                      title="AI: Giảm độ khó / Dễ hơn"
                      className="p-1 text-black hover:bg-black hover:text-white"
                    >
                      <TrendingDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => onRegenerateQuestion('Part1', q, 'harder')}
                      disabled={isLoading}
                      title="AI: Tăng độ khó / Khó hơn"
                      className="p-1 text-black hover:bg-black hover:text-white"
                    >
                      <TrendingUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => onEditQuestion('Part1', q)}
                      title="Chỉnh sửa câu hỏi"
                      className="p-1 text-black hover:bg-black hover:text-white"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => toggleSolution(q.id)}
                      title="Xem lời giải"
                      className="p-1 text-black hover:bg-black hover:text-white"
                    >
                      <HelpCircle className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Question header badge */}
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="font-black text-black text-sm uppercase">
                      Câu {q.questionNumber}:
                    </span>
                    <span className="no-print px-1.5 py-0.2 text-[10px] font-black uppercase border border-black bg-[#F5F5F5]">
                      {level.code}
                    </span>
                    {q.topic && (
                      <span className="no-print text-[11px] text-neutral-500 font-bold truncate max-w-xs uppercase">
                        [{q.topic}]
                      </span>
                    )}
                  </div>

                  {/* Question Prompt */}
                  <div className="text-sm text-black leading-relaxed font-normal mb-3">
                    <MathRenderer content={q.prompt} />
                  </div>

                  {/* 4 Options Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2 text-xs">
                    {q.options.map((opt) => (
                      <div
                        key={opt.key}
                        className="flex items-baseline space-x-1.5 p-2.5 bg-[#F9F9F9] border border-black"
                      >
                        <span className="font-black text-black shrink-0">
                          {opt.key}.
                        </span>
                        <div className="text-black leading-normal">
                          <MathRenderer content={opt.text} />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Inline Solution Preview (Toggleable) */}
                  {isSolutionOpen && (
                    <div className="mt-3 p-4 bg-[#F5F5F5] border-2 border-black text-xs no-print">
                      <div className="flex items-center justify-between font-black text-black mb-1.5 uppercase">
                        <span>Đáp án đúng: {q.correctAnswer}</span>
                        <span className="text-[10px] font-mono">Điểm: {q.score || 0.25}đ</span>
                      </div>
                      <div className="text-black leading-relaxed">
                        <MathRenderer content={q.explanation || 'Chưa có lời giải chi tiết.'} />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* PHẦN II: TRẮC NGHIỆM ĐÚNG / SAI (2 CÂU × 4 Ý = 8 Ý - 2.0 ĐIỂM - 20%) */}
        {/* ========================================================================= */}
        <div className="mb-10">
          <div className="bg-black text-white p-3.5 border-2 border-black mb-6">
            <h3 className="text-xs font-black uppercase tracking-widest text-[#FFE500]">
              PART II. TRUE / FALSE QUESTIONS (2 questions × 4 statements • 2.0 points • 20%)
            </h3>
            <p className="text-[11px] text-neutral-300 mt-0.5">
              Thí sinh đọc đoạn văn và chọn <strong>Đúng (True)</strong> hoặc <strong>Sai (False)</strong> cho mỗi mệnh đề a), b), c), d). Mỗi ý đúng được <strong>0,25 điểm</strong> (1,0 điểm / câu).
            </p>
          </div>

          <div className="space-y-6">
            {exam.part2Questions.map((q) => {
              const isSolutionOpen = showSolutionMap[q.id];
              const isLoading = loadingQuestionId === q.id;

              return (
                <div
                  key={q.id}
                  className="group relative p-5 border-2 border-black bg-white transition-all"
                >
                  {/* Action Bar */}
                  <div className="no-print absolute top-3 right-3 flex items-center space-x-1 opacity-90 sm:opacity-0 group-hover:opacity-100 transition-opacity bg-white p-1 border-2 border-black">
                    <button
                      onClick={() => onRegenerateQuestion('Part2', q, 'similar')}
                      disabled={isLoading}
                      title="AI: Đổi câu hỏi tương tự"
                      className="p-1 text-black hover:bg-black hover:text-white"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
                    </button>
                    <button
                      onClick={() => onEditQuestion('Part2', q)}
                      title="Chỉnh sửa câu hỏi"
                      className="p-1 text-black hover:bg-black hover:text-white"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => toggleSolution(q.id)}
                      title="Xem lời giải"
                      className="p-1 text-black hover:bg-black hover:text-white"
                    >
                      <HelpCircle className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Header badge */}
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="font-black text-black text-sm uppercase">
                      Câu {q.questionNumber}:
                    </span>
                    {q.topic && (
                      <span className="no-print text-[11px] text-neutral-500 font-bold uppercase">
                        [{q.topic}]
                      </span>
                    )}
                  </div>

                  {/* Intro Prompt / Reading Passage */}
                  <div className="text-sm text-black leading-relaxed font-normal mb-3 p-3.5 bg-[#FAFAFA] border border-black font-serif">
                    <MathRenderer content={q.introPrompt} />
                  </div>

                  {/* Sub-items a, b, c, d Table */}
                  <div className="border-2 border-black overflow-hidden text-xs">
                    <table className="w-full">
                      <thead>
                        <tr className="bg-neutral-900 text-white border-b border-black font-black uppercase text-[10px] tracking-wider">
                          <th className="py-2.5 px-3 text-left w-10">Ý</th>
                          <th className="py-2.5 px-3 text-left">Mệnh đề khẳng định</th>
                          <th className="py-2.5 px-3 text-center w-20">Đúng</th>
                          <th className="py-2.5 px-3 text-center w-20">Sai</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-black">
                        {q.subItems.map((item) => {
                          const itemLevel = COGNITIVE_LEVEL_LABELS[item.cognitiveLevel || 'TH'];
                          return (
                            <tr key={item.id} className="hover:bg-[#FFF9CC]/30">
                              <td className="py-2.5 px-3 font-black text-black align-top border-r border-black">
                                {item.subLabel})
                              </td>
                              <td className="py-2.5 px-3 text-black leading-relaxed border-r border-black">
                                <div className="flex items-start justify-between">
                                  <MathRenderer content={item.content} />
                                  <span className="no-print ml-2 shrink-0 px-1.5 py-0.2 text-[9px] font-black uppercase border border-black bg-[#F5F5F5]">
                                    {itemLevel.code}
                                  </span>
                                </div>
                                {isSolutionOpen && (
                                  <div className="mt-1.5 text-[11px] text-black bg-[#EAEAEA] p-2 border border-black no-print">
                                    <strong>{item.isCorrect ? 'ĐÚNG' : 'SAI'}:</strong>{' '}
                                    <MathRenderer content={item.explanation} />
                                  </div>
                                )}
                              </td>
                              <td className="py-2.5 px-3 text-center align-middle border-r border-black">
                                <div className="w-5 h-5 mx-auto border-2 border-black flex items-center justify-center text-xs font-black">
                                  {isSolutionOpen && item.isCorrect && <Check className="w-4 h-4 text-black stroke-[3]" />}
                                </div>
                              </td>
                              <td className="py-2.5 px-3 text-center align-middle">
                                <div className="w-5 h-5 mx-auto border-2 border-black flex items-center justify-center text-xs font-black">
                                  {isSolutionOpen && !item.isCorrect && <Check className="w-4 h-4 text-black stroke-[3]" />}
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* PHẦN III: CÂU TRẢ LỜI NGẮN (5 CÂU - 2.0 ĐIỂM - 20%) */}
        {/* ========================================================================= */}
        <div className="mb-10">
          <div className="bg-black text-white p-3.5 border-2 border-black mb-6">
            <h3 className="text-xs font-black uppercase tracking-widest text-[#FFE500]">
              PART III. SHORT-ANSWER QUESTIONS (5 questions • 2.0 points • 20%)
            </h3>
            <p className="text-[11px] text-neutral-300 mt-0.5">
              Thí sinh trả lời từ câu 1 đến câu 5 (Điền từ vào chỗ trống, cho dạng đúng của từ, hoặc viết câu trả lời ngắn). Mỗi câu trả lời đúng được <strong>0,4 điểm</strong>.
            </p>
          </div>

          <div className="space-y-6">
            {exam.part3Questions.map((q) => {
              const level = COGNITIVE_LEVEL_LABELS[q.cognitiveLevel] || COGNITIVE_LEVEL_LABELS.TH;
              const isSolutionOpen = showSolutionMap[q.id];
              const isLoading = loadingQuestionId === q.id;

              return (
                <div
                  key={q.id}
                  className="group relative p-5 border-2 border-black bg-white transition-all"
                >
                  {/* Action Bar */}
                  <div className="no-print absolute top-3 right-3 flex items-center space-x-1 opacity-90 sm:opacity-0 group-hover:opacity-100 transition-opacity bg-white p-1 border-2 border-black">
                    <button
                      onClick={() => onRegenerateQuestion('Part3', q, 'similar')}
                      disabled={isLoading}
                      title="AI: Đổi câu hỏi tương tự"
                      className="p-1 text-black hover:bg-black hover:text-white"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
                    </button>
                    <button
                      onClick={() => onEditQuestion('Part3', q)}
                      title="Chỉnh sửa câu hỏi"
                      className="p-1 text-black hover:bg-black hover:text-white"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => toggleSolution(q.id)}
                      title="Xem lời giải"
                      className="p-1 text-black hover:bg-black hover:text-white"
                    >
                      <HelpCircle className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Header badge */}
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="font-black text-black text-sm uppercase">
                      Câu {q.questionNumber}:
                    </span>
                    <span className="no-print px-1.5 py-0.2 text-[10px] font-black uppercase border border-black bg-[#F5F5F5]">
                      {level.code}
                    </span>
                    {q.topic && (
                      <span className="no-print text-[11px] text-neutral-500 font-bold uppercase">
                        [{q.topic}]
                      </span>
                    )}
                  </div>

                  {/* Prompt */}
                  <div className="text-sm text-black leading-relaxed font-normal mb-3">
                    <MathRenderer content={q.prompt} />
                  </div>

                  {/* Answer field simulation */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 bg-[#F5F5F5] border-2 border-black text-xs">
                    <div className="flex items-center space-x-2 flex-1">
                      <span className="font-black uppercase text-black shrink-0">Đáp án:</span>
                      <span className="border-b-2 border-dotted border-black flex-1 min-w-[120px] inline-block"></span>
                      {q.formatGuide && (
                        <span className="text-[11px] text-neutral-600 font-mono italic">
                          ({q.formatGuide})
                        </span>
                      )}
                    </div>

                    {isSolutionOpen && (
                      <div className="font-black font-mono text-black bg-[#FFE500] px-3 py-1 border border-black no-print shrink-0">
                        Đáp án chuẩn: <MathRenderer content={q.shortAnswer} />
                      </div>
                    )}
                  </div>

                  {/* Inline Solution */}
                  {isSolutionOpen && (
                    <div className="mt-3 p-4 bg-[#F5F5F5] border-2 border-black text-xs no-print">
                      <div className="font-black uppercase text-black mb-1">
                        Hướng dẫn giải & giải thích ngữ pháp:
                      </div>
                      <div className="text-black leading-relaxed">
                        <MathRenderer content={q.explanation || 'Chưa có lời giải.'} />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* PHẦN IV: TỰ LUẬN / VIẾT (2-3 TASKS - 3.0 ĐIỂM - 30%) */}
        {/* ========================================================================= */}
        <div className="mb-8">
          <div className="bg-black text-white p-3.5 border-2 border-black mb-6">
            <h3 className="text-xs font-black uppercase tracking-widest text-[#FFE500]">
              PART IV. WRITTEN / ESSAY QUESTIONS (2–3 tasks • 3.0 points • 30%)
            </h3>
            <p className="text-[11px] text-neutral-300 mt-0.5">
              Thí sinh làm các bài tập viết: viết lại câu giữ nguyên nghĩa, sắp xếp từ xáo trộn thành câu hoàn chỉnh, hoặc viết đoạn văn ngắn 50–60 từ. (Tổng <strong>3,0 điểm</strong>).
            </p>
          </div>

          <div className="space-y-6">
            {(exam.part4Questions || []).map((q) => {
              const level = COGNITIVE_LEVEL_LABELS[q.cognitiveLevel] || COGNITIVE_LEVEL_LABELS.VD;
              const isSolutionOpen = showSolutionMap[q.id];
              const isLoading = loadingQuestionId === q.id;

              return (
                <div
                  key={q.id}
                  className="group relative p-5 border-2 border-black bg-white transition-all"
                >
                  {/* Action Bar */}
                  <div className="no-print absolute top-3 right-3 flex items-center space-x-1 opacity-90 sm:opacity-0 group-hover:opacity-100 transition-opacity bg-white p-1 border-2 border-black">
                    <button
                      onClick={() => onRegenerateQuestion('Part4', q, 'similar')}
                      disabled={isLoading}
                      title="AI: Đổi nhiệm vụ viết tương tự"
                      className="p-1 text-black hover:bg-black hover:text-white"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
                    </button>
                    <button
                      onClick={() => onEditQuestion('Part4', q)}
                      title="Chỉnh sửa nhiệm vụ viết"
                      className="p-1 text-black hover:bg-black hover:text-white"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => toggleSolution(q.id)}
                      title="Xem bài mẫu & Rubric"
                      className="p-1 text-black hover:bg-black hover:text-white"
                    >
                      <HelpCircle className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Header badge */}
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="font-black text-black text-sm uppercase">
                      Task {q.questionNumber}: {q.taskTitle || 'Writing'}
                    </span>
                    <span className="no-print px-1.5 py-0.2 text-[10px] font-black uppercase border border-black bg-[#FFE500]">
                      {q.score || 1.5}đ
                    </span>
                    <span className="no-print px-1.5 py-0.2 text-[10px] font-black uppercase border border-black bg-[#F5F5F5]">
                      {level.code}
                    </span>
                    {q.topic && (
                      <span className="no-print text-[11px] text-neutral-500 font-bold uppercase">
                        [{q.topic}]
                      </span>
                    )}
                  </div>

                  {/* Prompt */}
                  <div className="text-sm text-black leading-relaxed font-normal mb-3 font-sans">
                    <MathRenderer content={q.prompt} />
                  </div>

                  {/* Student Writing Lines Area */}
                  <div className="p-4 bg-[#FBFBFB] border border-black space-y-3">
                    <div className="text-[11px] font-bold text-neutral-500 uppercase tracking-wider">
                      Bài làm của thí sinh:
                    </div>
                    <div className="space-y-2.5">
                      <div className="border-b border-dotted border-neutral-400 h-4"></div>
                      <div className="border-b border-dotted border-neutral-400 h-4"></div>
                      <div className="border-b border-dotted border-neutral-400 h-4"></div>
                      <div className="border-b border-dotted border-neutral-400 h-4"></div>
                    </div>
                  </div>

                  {/* Inline Sample Answer & Rubric */}
                  {isSolutionOpen && (
                    <div className="mt-4 p-4 bg-[#F5F5F5] border-2 border-black text-xs no-print space-y-3">
                      <div>
                        <div className="font-black uppercase text-black mb-1 flex items-center space-x-1.5">
                          <PenTool className="w-3.5 h-3.5 text-black" />
                          <span>Gợi ý bài mẫu / Đáp án hoàn chỉnh:</span>
                        </div>
                        <div className="p-3 bg-white border border-black font-serif italic text-sm text-black leading-relaxed whitespace-pre-line">
                          <MathRenderer content={q.sampleAnswer || 'Chưa có bài mẫu.'} />
                        </div>
                      </div>

                      {q.rubric && q.rubric.length > 0 && (
                        <div className="pt-2 border-t border-neutral-300">
                          <div className="font-black uppercase text-black text-[11px] mb-1.5">
                            Tiêu chí chấm điểm chi tiết (Rubric):
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                            {q.rubric.map((r, rIdx) => (
                              <div key={rIdx} className="p-2 bg-white border border-black">
                                <div className="flex justify-between items-center font-black text-black">
                                  <span>{r.criteria}</span>
                                  <span className="font-mono bg-black text-white px-1">{r.points}đ</span>
                                </div>
                                {r.description && (
                                  <p className="text-[10px] text-neutral-600 mt-0.5">{r.description}</p>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* End of Exam Footer */}
        <div className="text-center pt-6 border-t-2 border-black text-xs font-black text-black uppercase tracking-widest">
          ----------------- HẾT -----------------
          <div className="text-[11px] font-normal italic text-neutral-600 mt-1 capitalize">
            Cán bộ coi thi không giải thích gì thêm. Thí sinh không được sử dụng từ điển hoặc tài liệu.
          </div>
        </div>
      </div>
    </div>
  );
};
